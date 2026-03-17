// controllers/upload.controller.js
// This is where the actual upload logic lives
// It receives the file from the request, streams it to Cloudinary, and sends back the result

import cloudinary from '../config/cloudinary.js';

// uploadImage - handles POST /api/upload
export const uploadImage = async (req, res) => {
  try {
    // Step 1: Check if a file was actually provided
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded. Please select an image first.',
      });
    }

    // Step 2: Upload the file to Cloudinary using upload_stream
    // Since we use memoryStorage, the file is available as req.file.buffer (a Buffer)
    // We wrap upload_stream in a Promise so we can use async/await
    const uploadResult = await new Promise((resolve, reject) => {
      // Create a Cloudinary upload stream
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: 'cloudsnap', // Images will be stored in a folder called "cloudsnap" on Cloudinary
          resource_type: 'image',
        },
        (error, result) => {
          // This callback is called when upload finishes (success or failure)
          if (error) {
            reject(error); // Upload failed — pass error to the catch block
          } else {
            resolve(result); // Upload succeeded — pass result to uploadResult
          }
        }
      );

      // Pipe the file buffer into the Cloudinary stream
      // This is how we send the in-memory file to Cloudinary
      stream.end(req.file.buffer);
    });

    // Step 3: Send back a success response with the Cloudinary image URL
    res.status(200).json({
      success: true,
      message: 'Upload success',
      url: uploadResult.secure_url, // The public HTTPS URL of the uploaded image
    });
  } catch (error) {
    // Handle any errors (Cloudinary errors, network errors, etc.)
    console.error('❌ Upload error message:', error.message);
    console.error('❌ Full error:', JSON.stringify(error, null, 2));
    res.status(500).json({
      success: false,
      message: 'Upload failed. Please try again.',
      error: error.message,
    });
  }
};
