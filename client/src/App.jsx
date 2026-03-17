// src/App.jsx
// CloudSnap Upload App - Extended with Gallery, Filters, Title & Category
// Changes from v1:
//   - Added 'images' array to store multiple uploaded images
//   - Added 'title' and 'category' inputs before upload
//   - Added filter buttons (All, Nature, City, Animals, Others)
//   - Added gallery grid to display all uploaded images
//   - Added delete button on each gallery card

import { useState } from 'react';
import axios from 'axios';
import './App.css';

// ---- Available categories (also used for filter buttons) ----
const CATEGORIES = ['Nature','Car','Animal','Bike', 'City',
  'Boy', 'Girl', 'Animals', 'Others'];

function App() {
  // ---- State Variables ----
  const [selectedImage, setSelectedImage] = useState(null);    // The file to upload
  const [preview, setPreview] = useState(null);                // Local preview URL
  const [loading, setLoading] = useState(false);               // Uploading in progress?
  const [error, setError] = useState(null);                    // Error message
  const [success, setSuccess] = useState(false);               // Upload success?

  // NEW: title & category for each upload
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Nature');

  // NEW: array of all uploaded images { url, title, category }
  const [images, setImages] = useState([]);

  // NEW: currently selected filter ('All' or a category name)
  const [activeFilter, setActiveFilter] = useState('All');

  // ---- Handle Image Selection ----
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedImage(file);
    setPreview(URL.createObjectURL(file)); // Show local preview instantly
    setError(null);
    setSuccess(false);
  };

  // ---- Handle Upload ----
  const handleUpload = async () => {
    if (!selectedImage) {
      setError('⚠️ Please select an image first!');
      return;
    }

    setError(null);
    setLoading(true);
    setSuccess(false);

    const formData = new FormData();
    formData.append('image', selectedImage);

    try {
      const response = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      // NEW: Add uploaded image to the images array with title + category
      const newImage = {
        url: response.data.url,
        title: title.trim() || 'Untitled',  // fallback if user left it blank
        category: category,
      };
      setImages((prev) => [newImage, ...prev]); // Add to top of gallery

      setSuccess(true);
      handleReset(); // Clear the form after each successful upload

    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Upload failed. Please try again.';
      setError('❌ ' + errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // ---- Reset upload form (so user can upload again) ----
  const handleReset = () => {
    setSelectedImage(null);
    setPreview(null);
    setTitle('');
    setCategory('Nature');
    setError(null);
    // Note: we do NOT reset 'success' here immediately — we keep it visible briefly
  };

  // ---- Delete an image from the gallery ----
  // NEW: removes image at the given index from the array
  const handleDelete = (indexToRemove) => {
    setImages((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  // ---- Filtered Images for Gallery ----
  // NEW: if filter is 'All', show everything; otherwise filter by category
  const filteredImages =
    activeFilter === 'All'
      ? images
      : images.filter((img) => img.category === activeFilter);

  // ---- Render ----
  return (
    <div className="app-container">

      {/* App Header */}
      <div className="header">
        <div className="header-icon">☁️</div>
        <h1 className="header-title">CloudSnap Upload</h1>
        <p className="header-subtitle">Upload images to the cloud instantly</p>
      </div>

      {/* ===== UPLOAD CARD ===== */}
      <div className="card">

        {/* ---- SECTION 1: Title & Category Inputs (NEW) ---- */}
        <div className="section">
          <h2 className="section-title">✏️ Image Details</h2>

          <div className="input-group">
            <label className="input-label" htmlFor="titleInput">Title</label>
            <input
              id="titleInput"
              type="text"
              placeholder="e.g. Sunset at the lake"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-input"
            />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="categorySelect">Category</label>
            <select
              id="categorySelect"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="select-input"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* ---- SECTION 2: Select Image ---- */}
        <div className="section">
          <h2 className="section-title">📁 Select Image</h2>

          <label className="file-label" htmlFor="imageInput">
            <span className="file-label-icon">🖼️</span>
            <span>{selectedImage ? selectedImage.name : 'Click to choose an image'}</span>
            <span className="file-label-hint">PNG, JPG, GIF up to 5MB</span>
          </label>

          <input
            id="imageInput"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="file-input"
          />
        </div>

        {/* ---- SECTION 3: Preview ---- */}
        {preview && (
          <div className="section">
            <h2 className="section-title">👀 Preview</h2>
            <div className="preview-container">
              <img src={preview} alt="Preview" className="preview-image" />
              <p className="preview-filename">{selectedImage?.name}</p>
            </div>
          </div>
        )}

        {/* Error & Success Messages */}
        {error && <div className="alert alert-error">{error}</div>}
        {success && (
          <div className="alert alert-success">✅ Image uploaded and added to gallery!</div>
        )}

        {/* ---- Upload Button ---- */}
        <button
          onClick={handleUpload}
          disabled={loading || !selectedImage}
          className={`upload-button ${loading ? 'loading' : ''}`}
        >
          {loading ? (
            <><span className="spinner"></span>Uploading...</>
          ) : (
            '🚀 Upload Image'
          )}
        </button>

      </div>

      {/* ===== GALLERY SECTION (NEW) ===== */}
      {images.length > 0 && (
        <div className="gallery-section">
          <h2 className="gallery-heading">🖼️ Image Gallery</h2>
          <p className="gallery-subheading">{images.length} image{images.length !== 1 ? 's' : ''} uploaded</p>

          {/* ---- Filter Buttons (NEW) ---- */}
          <div className="filter-bar">
            {/* "All" button */}
            <button
              className={`filter-btn ${activeFilter === 'All' ? 'active' : ''}`}
              onClick={() => setActiveFilter('All')}
            >
              All ({images.length})
            </button>

            {/* One button per category — only show if there's at least 1 image in it */}
            {CATEGORIES.map((cat) => {
              const count = images.filter((img) => img.category === cat).length;
              if (count === 0) return null; // hide empty categories
              return (
                <button
                  key={cat}
                  className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* ---- Gallery Grid (NEW) ---- */}
          {filteredImages.length === 0 ? (
            <p className="gallery-empty">No images in this category yet.</p>
          ) : (
            <div className="gallery-grid">
              {filteredImages.map((img, index) => (
                <div key={index} className="gallery-card">
                  {/* Delete button */}
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(images.indexOf(img))}
                    title="Remove from gallery"
                  >
                    ✕
                  </button>

                  {/* Image */}
                  <a href={img.url} target="_blank" rel="noopener noreferrer">
                    <img src={img.url} alt={img.title} className="gallery-img" />
                  </a>

                  {/* Caption */}
                  <div className="gallery-caption">
                    <p className="gallery-title">{img.title}</p>
                    <span className="gallery-tag">{img.category}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <p className="footer-text">Built with React + Node.js + Cloudinary ☁️</p>
    </div>
  );
}

export default App;
