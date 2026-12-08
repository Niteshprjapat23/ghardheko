import { Router } from 'express';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import Listing, { PROPERTY_TYPES, FURNISHING } from '../models/Listing.js';
import { listingUpload, MAX_PHOTO_MB } from '../middleware/upload.js';
import { saveFile, deleteFile } from '../utils/storage.js';

const router = Router();

const createLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many listings from this network. Please try again later.' }
});
const deleteLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many attempts. Please try again in a few minutes.' }
});

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const num = (v, d = 0) => (v === undefined || v === '' ? d : Number(v));

function validate(body, files) {
  const errors = [];
  const title = String(body.title || '').trim();
  const locality = String(body.locality || '').trim();
  const ownerName = String(body.ownerName || '').trim();
  const ownerPhone = String(body.ownerPhone || '').replace(/\s/g, '');
  const pin = String(body.pin || '');

  if (title.length < 8) errors.push('Title must be at least 8 characters');
  if (!PROPERTY_TYPES.includes(body.type)) errors.push('Choose a valid property type');
  if (!FURNISHING.includes(body.furnishing)) errors.push('Choose a valid furnishing option');
  if (!locality) errors.push('Locality is required');
  if (!(num(body.rent) > 0)) errors.push('Monthly rent must be greater than 0');
  if (ownerName.length < 2) errors.push('Owner name is required');
  if (!/^[6-9]\d{9}$/.test(ownerPhone)) errors.push('Enter a valid 10-digit Indian mobile number');
  if (!/^\d{4}$/.test(pin)) errors.push('Removal PIN must be exactly 4 digits');
  if (body.ownerEmail && !/^\S+@\S+\.\S+$/.test(body.ownerEmail)) errors.push('Email address is not valid');
  if ((files.photos || []).length < 3) errors.push('Upload at least 3 photos');
  for (const f of files.photos || []) {
    if (f.size > MAX_PHOTO_MB * 1024 * 1024) errors.push(`${f.originalname} is larger than ${MAX_PHOTO_MB} MB`);
  }

  return {
    errors,
    pin,
    data: {
      title,
      type: body.type,
      furnishing: body.furnishing,
      locality,
      rent: num(body.rent),
      deposit: num(body.deposit),
      bedrooms: num(body.bedrooms),
      bathrooms: num(body.bathrooms, 1),
      area: num(body.area),
      description: String(body.description || '').trim().slice(0, 2000),
      ownerName,
      ownerPhone,
      ownerEmail: String(body.ownerEmail || '').trim()
    }
  };
}

// GET /api/listings?type=Flat&locality=Mansarovar&minRent=10000&maxRent=25000
router.get('/', async (req, res, next) => {
  try {
    const { type, locality, minRent, maxRent } = req.query;
    const query = {};
    if (type && PROPERTY_TYPES.includes(type)) query.type = type;
    if (locality) query.locality = new RegExp(`^${escapeRegex(String(locality))}$`, 'i');
    const rent = {};
    if (minRent && !Number.isNaN(Number(minRent))) rent.$gte = Number(minRent);
    if (maxRent && !Number.isNaN(Number(maxRent))) rent.$lt = Number(maxRent);
    if (Object.keys(rent).length) query.rent = rent;

    const listings = await Listing.find(query).sort({ createdAt: -1 }).limit(100);
    res.json({ listings });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Listing not found' });
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    res.json({ listing });
  } catch (err) {
    next(err);
  }
});

// POST /api/listings  (multipart/form-data: fields + photos[] + videos[])
router.post('/', createLimiter, listingUpload, async (req, res, next) => {
  const uploaded = { photos: [], videos: [] };
  try {
    const files = req.files || {};
    const { errors, data, pin } = validate(req.body, files);
    if (errors.length) return res.status(400).json({ message: errors[0], errors });

    uploaded.photos = await Promise.all((files.photos || []).map((f) => saveFile(f, 'image')));
    uploaded.videos = await Promise.all((files.videos || []).map((f) => saveFile(f, 'video')));

    const pinHash = await bcrypt.hash(pin, 10);
    const listing = await Listing.create({ ...data, photos: uploaded.photos, videos: uploaded.videos, pinHash });
    res.status(201).json({ listing });
  } catch (err) {
    await Promise.all([
      ...uploaded.photos.map((m) => deleteFile(m, 'image')),
      ...uploaded.videos.map((m) => deleteFile(m, 'video'))
    ]);
    next(err);
  }
});

// DELETE /api/listings/:id   body: { "pin": "1234" }  (owner only)
router.delete('/:id', deleteLimiter, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ message: 'Listing not found' });
    const listing = await Listing.findById(id).select('+pinHash');
    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    const pin = String(req.body?.pin || '');
    const ok = /^\d{4}$/.test(pin) && (await bcrypt.compare(pin, listing.pinHash));
    if (!ok) return res.status(403).json({ message: 'Incorrect PIN' });

    await Promise.all([
      ...listing.photos.map((m) => deleteFile(m, 'image')),
      ...listing.videos.map((m) => deleteFile(m, 'video'))
    ]);
    await listing.deleteOne();
    res.json({ message: 'Listing removed' });
  } catch (err) {
    next(err);
  }
});

export default router;
