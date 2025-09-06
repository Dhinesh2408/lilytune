import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './components/Login';
import Signup from './components/Signup';
import PostSignupOptions from './components/PostSignupOptions';
import FileUpload from './components/FileUpload';
import MusicPlayer from './components/MusicPlayer';
import Playlist from './components/Playlist';

function App() {
  const [currentView, setCurrentView] = useState('login'); // 'login', 'signup', 'postSignup', 'fileUpload', 'main'
  const [currentUser, setCurrentUser] = useState(null);
  const [isSpotifyConnected, setIsSpotifyConnected] = useState(false);
  const [spotifyUserInfo, setSpotifyUserInfo] = useState(null);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  
  // Music player states
  const [playlist, setPlaylist] = useState([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);

  // Spotify OAuth configuration
  const CLIENT_ID = 'YOUR_SPOTIFY_CLIENT_ID'; // Replace with your actual client ID
  const REDIRECT_URI = 'http://localhost:3000';
  const SCOPES = 'user-read-private user-read-email user-top-read';
  
  const SPOTIFY_AUTH_URL = `https://accounts.spotify.com/authorize?client_id=${CLIENT_ID}&response_type=token&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(SCOPES)}`;

  useEffect(() => {
    // Check if user is already logged in
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (user) {
      setCurrentUser(user);
      setCurrentView('main');
    }

    // Check if Spotify is already connected
    const token = localStorage.getItem('spotify_token');
    if (token) {
      setIsSpotifyConnected(true);
      fetchSpotifyUserInfo(token);
    }
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentView('main');
  };

  const handleSignup = (user) => {
    setCurrentUser(user);
    setCurrentView('postSignup');
  };

  const handleSpotifyConnect = () => {
    window.location.href = SPOTIFY_AUTH_URL;
  };

  const handleUploadFromDevice = () => {
    setCurrentView('fileUpload');
  };

  const handleFileUploadComplete = (files) => {
    setUploadedFiles(files);
    
    // Create playlist from uploaded files
    const newPlaylist = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name.replace(/\.[^/.]+$/, ""), // Remove file extension
      artist: 'Unknown Artist',
      url: URL.createObjectURL(file),
      duration: 0, // Will be updated when audio loads
      source: 'uploaded'
    }));
    
    setPlaylist(newPlaylist);
    setCurrentView('main');
  };

  // Music player functions
  const handlePlayTrack = (trackIndex) => {
    setCurrentTrackIndex(trackIndex);
    setIsPlaying(true);
    setShowPlayer(true);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    if (playlist.length > 0) {
      const nextIndex = (currentTrackIndex + 1) % playlist.length;
      setCurrentTrackIndex(nextIndex);
      setShowPlayer(true);
    }
  };

  const handlePrevious = () => {
    if (playlist.length > 0) {
      const prevIndex = currentTrackIndex === 0 ? playlist.length - 1 : currentTrackIndex - 1;
      setCurrentTrackIndex(prevIndex);
      setShowPlayer(true);
    }
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  const handleTrackSelect = (index) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
    setShowPlayer(true);
    setShowPlaylist(false);
  };

  const handleRemoveTrack = (index) => {
    // Clean up the object URL for the removed track
    const trackToRemove = playlist[index];
    if (trackToRemove && trackToRemove.url && trackToRemove.url.startsWith('blob:')) {
      URL.revokeObjectURL(trackToRemove.url);
    }
    
    const newPlaylist = playlist.filter((_, i) => i !== index);
    setPlaylist(newPlaylist);
    
    if (index === currentTrackIndex) {
      if (newPlaylist.length > 0) {
        setCurrentTrackIndex(Math.min(currentTrackIndex, newPlaylist.length - 1));
      } else {
        setShowPlayer(false);
        setIsPlaying(false);
        setCurrentTrackIndex(0);
      }
    } else if (index < currentTrackIndex) {
      setCurrentTrackIndex(currentTrackIndex - 1);
    }
  };

  const handleClosePlayer = () => {
    setShowPlayer(false);
    setIsPlaying(false);
  };

  const handleClosePlaylist = () => {
    setShowPlaylist(false);
  };

  const fetchSpotifyUserInfo = async (token) => {
    try {
      const response = await fetch('https://api.spotify.com/v1/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const userData = await response.json();
        setSpotifyUserInfo(userData);
        setIsSpotifyConnected(true);
      }
    } catch (error) {
      console.error('Error fetching user info:', error);
    }
  };

  const handleSpotifyDisconnect = () => {
    localStorage.removeItem('spotify_token');
    setIsSpotifyConnected(false);
    setSpotifyUserInfo(null);
  };

  const handleLogout = () => {
    // Clean up object URLs to prevent memory leaks
    playlist.forEach(track => {
      if (track.url && track.url.startsWith('blob:')) {
        URL.revokeObjectURL(track.url);
      }
    });
    
    localStorage.removeItem('currentUser');
    localStorage.removeItem('spotify_token');
    setCurrentUser(null);
    setIsSpotifyConnected(false);
    setSpotifyUserInfo(null);
    setUploadedFiles([]);
    setPlaylist([]);
    setCurrentTrackIndex(0);
    setIsPlaying(false);
    setShowPlayer(false);
    setCurrentView('login');
  };

  // Handle OAuth callback
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const params = new URLSearchParams(hash.substring(1));
      const token = params.get('access_token');
      
      if (token) {
        localStorage.setItem('spotify_token', token);
        fetchSpotifyUserInfo(token);
        setCurrentView('main');
        // Clean up URL
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }
  }, []);

  // Render different views based on current state
  if (currentView === 'login') {
    return <Login onLogin={handleLogin} onSwitchToSignup={() => setCurrentView('signup')} />;
  }

  if (currentView === 'signup') {
    return <Signup onSignup={handleSignup} onSwitchToLogin={() => setCurrentView('login')} />;
  }

  if (currentView === 'postSignup') {
    return (
      <PostSignupOptions 
        user={currentUser}
        onSpotifyConnect={handleSpotifyConnect}
        onUploadFromDevice={handleUploadFromDevice}
      />
    );
  }

  if (currentView === 'fileUpload') {
    return (
      <FileUpload 
        onBack={() => setCurrentView('postSignup')}
        onUploadComplete={handleFileUploadComplete}
      />
    );
  }

  // Main dashboard view
  return (
    <div className="App">
      <header className="App-header">
        <div className="container">
          <div className="header-top">
            <h1 className="title">
              <span className="spotify-icon">♪</span>
              Music Hub
            </h1>
            <div className="user-menu">
              <span className="welcome-text">Welcome, {currentUser?.name}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
          
          <div className="dashboard">
            {!isSpotifyConnected && uploadedFiles.length === 0 ? (
              <div className="empty-state">
                <h2>Get Started with Music</h2>
                <p>Connect to Spotify or upload your own music files to begin</p>
                <div className="action-buttons">
                  <button 
                    className="spotify-btn"
                    onClick={handleSpotifyConnect}
                  >
                    <span className="btn-icon">♪</span>
                    Connect Spotify
                  </button>
                  <button 
                    className="upload-btn"
                    onClick={handleUploadFromDevice}
                  >
                    <span className="btn-icon">📁</span>
                    Upload Music
                  </button>
                </div>
              </div>
            ) : (
              <div className="content-sections">
                {isSpotifyConnected && (
                  <div className="spotify-section">
                    <h3>Spotify Connected</h3>
                    <div className="spotify-info">
                      {spotifyUserInfo && (
                        <div className="user-info">
                          {spotifyUserInfo.images && spotifyUserInfo.images[0] && (
                            <img 
                              src={spotifyUserInfo.images[0].url} 
                              alt="Profile" 
                              className="profile-image"
                            />
                          )}
                          <div className="user-details">
                            <h4>{spotifyUserInfo.display_name}</h4>
                            <p>{spotifyUserInfo.email}</p>
                            <p className="followers">{spotifyUserInfo.followers?.total} followers</p>
                          </div>
                        </div>
                      )}
                      <div className="spotify-actions">
                        <button 
                          className="spotify-btn secondary"
                          onClick={() => window.open('https://open.spotify.com', '_blank')}
                        >
                          Open Spotify
                        </button>
                        <button 
                          className="disconnect-btn"
                          onClick={handleSpotifyDisconnect}
                        >
                          Disconnect
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {uploadedFiles.length > 0 && (
                  <div className="uploaded-section">
                    <div className="section-header">
                      <h3>Your Music Library</h3>
                      <div className="section-actions">
                        <button 
                          className="playlist-btn"
                          onClick={() => setShowPlaylist(true)}
                        >
                          📋 Playlist
                        </button>
                        <button 
                          className="play-all-btn"
                          onClick={() => handlePlayTrack(0)}
                        >
                          ▶️ Play All
                        </button>
                      </div>
                    </div>
                    <div className="files-list">
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="file-item">
                          <span className="file-icon">🎵</span>
                          <div className="file-details">
                            <span className="file-name">{file.name}</span>
                            <span className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                          </div>
                          <div className="file-actions">
                            <button 
                              className="play-track-btn"
                              onClick={() => handlePlayTrack(index)}
                              title="Play track"
                            >
                              ▶️
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button 
                      className="upload-btn"
                      onClick={handleUploadFromDevice}
                    >
                      Add More Music
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Music Player */}
      {showPlayer && playlist.length > 0 && (
        <MusicPlayer
          currentTrack={playlist[currentTrackIndex]}
          isPlaying={isPlaying}
          onPlayPause={handlePlayPause}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onTrackEnd={handleTrackEnd}
          onClose={handleClosePlayer}
        />
      )}

      {/* Playlist Modal */}
      {showPlaylist && (
        <Playlist
          tracks={playlist}
          currentTrackIndex={currentTrackIndex}
          onTrackSelect={handleTrackSelect}
          onRemoveTrack={handleRemoveTrack}
          onClose={handleClosePlaylist}
        />
      )}
    </div>
  );
}

export default App;
