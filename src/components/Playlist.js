import React from 'react';
import './Playlist.css';

const Playlist = ({ 
  tracks, 
  currentTrackIndex, 
  onTrackSelect, 
  onRemoveTrack,
  onClose 
}) => {
  return (
    <div className="playlist-overlay">
      <div className="playlist-container">
        <div className="playlist-header">
          <h3>Playlist ({tracks.length} tracks)</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="playlist-content">
          {tracks.length === 0 ? (
            <div className="empty-playlist">
              <p>No tracks in playlist</p>
            </div>
          ) : (
            <div className="tracks-list">
              {tracks.map((track, index) => (
                <div 
                  key={index}
                  className={`track-item ${index === currentTrackIndex ? 'active' : ''}`}
                  onClick={() => onTrackSelect(index)}
                >
                  <div className="track-number">
                    {index === currentTrackIndex ? '▶️' : index + 1}
                  </div>
                  
                  <div className="track-info">
                    <div className="track-name">
                      {track.name || 'Unknown Track'}
                    </div>
                    <div className="track-artist">
                      {track.artist || 'Unknown Artist'}
                    </div>
                  </div>
                  
                  <div className="track-duration">
                    {track.duration ? formatDuration(track.duration) : '--:--'}
                  </div>
                  
                  <button 
                    className="remove-track-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveTrack(index);
                    }}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Helper function to format duration
const formatDuration = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export default Playlist;
