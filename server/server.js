// server.js - Main entry point for the CloudSnap backend server

// ⚠️ IMPORTANT: This MUST be the first import!
// With ES modules, all imports are hoisted. Using 'dotenv/config' as a
// side-effect import ensures .env is loaded BEFORE any other module
// (like cloudinary.js) tries to read process.env variables.
import 'dotenv/config';

import express from 'express';
import cors from 'cors';

// Import our upload routes
import uploadRoutes from './routes/upload.routes.js';

// Create Express app
const app = express();

// ----- Middleware -----
// Enable CORS so React frontend (on port 3000/5173) can talk to this server
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// ----- Routes -----
// All upload-related routes will be at /api/upload
app.use('/api', uploadRoutes);

// Simple root route to confirm server is running
app.get('/', (req, res) => {
  res.json({ message: 'CloudSnap Server is running! 🚀' });
});

// ----- Start Server -----
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
