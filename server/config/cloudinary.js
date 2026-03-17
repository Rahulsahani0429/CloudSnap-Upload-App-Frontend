// config/cloudinary.js
// This file sets up and configures the Cloudinary SDK
// Cloudinary is the cloud storage service where our images will be uploaded

import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary with our credentials from the .env file
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,   // Your Cloudinary cloud name
  api_key: process.env.CLOUDINARY_API_KEY,          // Your Cloudinary API key
  api_secret: process.env.CLOUDINARY_API_SECRET,    // Your Cloudinary API secret
});

// Export the configured cloudinary instance so other files can use it
export default cloudinary;
