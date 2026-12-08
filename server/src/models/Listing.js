import mongoose from 'mongoose';

export const PROPERTY_TYPES = ['Flat', 'House', 'Room', 'PG', 'Villa', 'Commercial'];
export const FURNISHING = ['Unfurnished', 'Semi-furnished', 'Fully furnished'];

const mediaSchema = new mongoose.Schema(
  { url: { type: String, required: true }, publicId: { type: String, required: true } },
  { _id: false }
);

const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 8, maxlength: 120 },
    type: { type: String, enum: PROPERTY_TYPES, required: true },
    furnishing: { type: String, enum: FURNISHING, default: 'Semi-furnished' },
    locality: { type: String, required: true, trim: true, maxlength: 80 },
    city: { type: String, default: 'Jaipur', trim: true },
    rent: { type: Number, required: true, min: 1, max: 100000000 },
    deposit: { type: Number, default: 0, min: 0 },
    bedrooms: { type: Number, default: 0, min: 0, max: 20 },
    bathrooms: { type: Number, default: 1, min: 0, max: 20 },
    area: { type: Number, default: 0, min: 0 },
    description: { type: String, default: '', trim: true, maxlength: 2000 },
    ownerName: { type: String, required: true, trim: true, maxlength: 80 },
    ownerPhone: { type: String, required: true, match: /^[6-9]\d{9}$/ },
    ownerEmail: { type: String, default: '', trim: true, lowercase: true },
    photos: { type: [mediaSchema], default: [] },
    videos: { type: [mediaSchema], default: [] },
    // bcrypt hash of the owner's 4-digit removal PIN (never returned by the API)
    pinHash: { type: String, required: true, select: false }
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.pinHash;
        delete ret.ownerEmail; // private
        delete ret.__v;
        ret.photos = (ret.photos || []).map((m) => ({ url: m.url }));
        ret.videos = (ret.videos || []).map((m) => ({ url: m.url }));
        return ret;
      }
    }
  }
);

listingSchema.index({ createdAt: -1 });
listingSchema.index({ type: 1, rent: 1 });

export default mongoose.model('Listing', listingSchema);
