import React from 'react';
import './PostSignupOptions.css';

const PostSignupOptions = ({ user, onSpotifyConnect, onUploadFromDevice }) => {
  return (
    <div className="post-signup-container">
      <div className="post-signup-card">
        <div className="welcome-header">
          <h2>Welcome, {user.name}! 🎉</h2>
          <p>Choose how you'd like to add music to your library</p>
        </div>
        
        <div className="options-grid">
          <div className="option-card spotify-option" onClick={onSpotifyConnect}>
            <div className="option-icon">
              <span className="spotify-icon">♪</span>
            </div>
            <h3>Connect with Spotify</h3>
            <p>Import your playlists, favorite tracks, and discover new music from your Spotify account</p>
            <div className="option-features">
              <span className="feature">• Access to your playlists</span>
              <span className="feature">• Discover new music</span>
              <span className="feature">• Sync across devices</span>
            </div>
            <button className="option-btn spotify-btn">
              Connect Spotify
            </button>
          </div>
          
          <div className="option-card upload-option" onClick={onUploadFromDevice}>
            <div className="option-icon">
              <span className="upload-icon">📁</span>
            </div>
            <h3>Upload from Device</h3>
            <p>Upload your own music files from your computer and create your personal music library</p>
            <div className="option-features">
              <span className="feature">• Upload MP3, WAV, FLAC</span>
              <span className="feature">• Personal music library</span>
              <span className="feature">• Offline access</span>
            </div>
            <button className="option-btn upload-btn">
              Upload Music
            </button>
          </div>
        </div>
        
        <div className="skip-section">
          <p>Not sure yet? You can always add music later</p>
          <button className="skip-btn" onClick={() => window.location.reload()}>
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostSignupOptions;
