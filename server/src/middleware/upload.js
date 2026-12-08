import multer from 'multer';

export const MAX_PHOTOS = 10;
export const MAX_VIDEOS = 2;
export const MAX_PHOTO_MB = 5;
export const MAX_VIDEO_MB = 50;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_VIDEO_MB * 1024 * 1024, files: MAX_PHOTOS + MAX_VIDEOS, fields: 30 },
  fileFilter(_req, file, cb) {
    const ok =
      (file.fieldname === 'photos' && file.mimetype.startsWith('image/')) ||
      (file.fieldname === 'videos' && file.mimetype.startsWith('video/'));
    cb(ok ? null : new Error(`Unsupported file: ${file.originalname}`), ok);
  }
});

export const listingUpload = upload.fields([
  { name: 'photos', maxCount: MAX_PHOTOS },
  { name: 'videos', maxCount: MAX_VIDEOS }
]);
