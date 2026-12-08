import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import Subscriber from '../models/Subscriber.js';

const router = Router();
const limiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false });

router.post('/', limiter, async (req, res, next) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 120) {
      return res.status(400).json({ message: 'Enter a valid email address' });
    }
    await Subscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
    res.status(201).json({ message: 'Subscribed' });
  } catch (err) {
    next(err);
  }
});

export default router;
