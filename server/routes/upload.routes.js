// routes/upload.routes.js
// This file defines the API routes for our upload feature
// Routes connect URL paths to controller functions

import express from 'express';
const router = express.Router();

// Import our multer middleware (handles file parsing)
import upload from '../middleware/multer.js';

// Import our upload controller (handles upload logic)
import { uploadImage } from '../controllers/upload.controller.js';

// POST /api/upload
// Flow: request → upload.single('image') middleware → uploadImage controller
// upload.single('image') tells Multer to look for a file field named "image" in the form
router.post('/upload', upload.single('image'), uploadImage);

export default router;
