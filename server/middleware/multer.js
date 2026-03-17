// middleware/multer.js
// Multer is a middleware for handling file uploads (multipart/form-data)
// We use memoryStorage so the file is stored in memory as a Buffer
// instead of being saved to disk — this lets us stream it directly to Cloudinary

import multer from 'multer';

// Use memory storage - file goes into RAM as a buffer, not saved to disk
const storage = multer.memoryStorage();

// Create the multer upload instance
// We accept a single file with the field name "image"
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // Max 5MB per file
  },
  fileFilter: (req, file, cb) => {
    // Only allow image file types
    if (file.mimetype.startsWith('image/')) {
      cb(null, true); // Accept the file
    } else {
      cb(new Error('Only image files are allowed!'), false); // Reject the file
    }
  },
});

// Export the upload middleware — upload.single('image') accepts one file named "image"
export default upload;
