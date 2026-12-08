import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { v2 as cloudinary } from 'cloudinary';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOAD_DIR = path.resolve(__dirname, '../../uploads');

export const useCloudinary = () =>
  Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);

function configureCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
  });
}

/** Saves one multer file. Returns { url, publicId }. */
export async function saveFile(file, kind) {
  if (useCloudinary()) {
    configureCloudinary();
    const options =
      kind === 'video'
        ? { folder: 'ghardekho', resource_type: 'video' }
        : {
            folder: 'ghardekho',
            resource_type: 'image',
            transformation: [{ width: 1600, crop: 'limit', quality: 'auto', fetch_format: 'auto' }]
          };
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(options, (err, res) => (err ? reject(err) : resolve(res))).end(file.buffer);
    });
    return { url: result.secure_url, publicId: result.public_id };
  }

  // Local fallback (development only: Render/Heroku disks are not permanent)
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const ext = path.extname(file.originalname).toLowerCase().replace(/[^.a-z0-9]/g, '') || '';
  const name = `${crypto.randomBytes(12).toString('hex')}${ext}`;
  await fs.writeFile(path.join(UPLOAD_DIR, name), file.buffer);
  return { url: `/uploads/${name}`, publicId: `local:${name}` };
}

/** Best-effort delete. Never throws. */
export async function deleteFile(media, kind) {
  try {
    if (media.publicId.startsWith('local:')) {
      await fs.unlink(path.join(UPLOAD_DIR, path.basename(media.publicId.slice(6))));
    } else if (useCloudinary()) {
      configureCloudinary();
      await cloudinary.uploader.destroy(media.publicId, { resource_type: kind === 'video' ? 'video' : 'image' });
    }
  } catch (err) {
    console.warn('Could not delete file', media.publicId, err.message);
  }
}
