import React, { useState, useEffect, useRef } from 'react';
import './MusicPlayer.css';

const MusicPlayer = ({ 
  currentTrack, 
  isPlaying, 
  onPlayPause, 
  onNext, 
  onPrevious, 
  onTrackEnd,
  onClose 
}) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isLooping, setIsLooping] = useState(false);
  const [sleepTimer, setSleepTimer] = useState(null);
  const [sleepTime, setSleepTime] = useState(30); // minutes
  const [showSleepTimer, setShowSleepTimer] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const audioRef = useRef(null);
  const progressRef = useRef(null);
  const sleepTimerRef = useRef(null);

  // Format time in MM:SS
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Handle play/pause
  const handlePlayPause = () => {
    if (audioRef.current && !isLoading) {
      if (isPlaying) {
        audioRef.current.pause();
        onPlayPause();
      } else {
        // Check if audio is ready to play
        if (audioRef.current.readyState >= 2) { // HAVE_CURRENT_DATA
          audioRef.current.play().catch(error => {
            console.log('Playback failed:', error);
            // If play fails, don't update the playing state
          });
          onPlayPause();
        } else {
          // If not ready, wait for canplay event
          onPlayPause();
        }
      }
    }
  };

  // Handle progress bar click
  const handleProgressClick = (e) => {
    if (audioRef.current && progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const newTime = (clickX / width) * duration;
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  // Handle volume change
  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  // Toggle loop mode
  const toggleLoop = () => {
    setIsLooping(!isLooping);
    if (audioRef.current) {
      audioRef.current.loop = !isLooping;
    }
  };

  // Toggle shuffle
  const toggleShuffle = () => {
    setIsShuffled(!isShuffled);
  };

  // Sleep timer functions
  const startSleepTimer = () => {
    if (sleepTimerRef.current) {
      clearTimeout(sleepTimerRef.current);
    }
    
    const timer = setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.pause();
        onPlayPause();
      }
      setSleepTimer(null);
    }, sleepTime * 60 * 1000);

    setSleepTimer(timer);
    sleepTimerRef.current = timer;
  };

  const stopSleepTimer = () => {
    if (sleepTimerRef.current) {
      clearTimeout(sleepTimerRef.current);
      sleepTimerRef.current = null;
    }
    setSleepTimer(null);
  };

  const cancelSleepTimer = () => {
    stopSleepTimer();
    setShowSleepTimer(false);
  };

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);
    const handleEnded = () => {
      if (!isLooping) {
        onTrackEnd();
      }
    };
    const handleCanPlay = () => {
      setIsLoading(false);
      // Only auto-play if isPlaying is true and no other play is in progress
      if (isPlaying && audio.paused) {
        audio.play().catch(error => {
          console.log('Playback failed:', error);
          // If play fails, update the playing state
          onPlayPause();
        });
      }
    };
    const handleLoadStart = () => {
      setIsLoading(true);
      // Pause current playback when loading new track
      if (!audio.paused) {
        audio.pause();
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('loadstart', handleLoadStart);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('loadstart', handleLoadStart);
    };
  }, [isLooping, onTrackEnd, isPlaying, onPlayPause]);

  // Update audio when track changes
  useEffect(() => {
    if (audioRef.current && currentTrack) {
      // Load the new track
      audioRef.current.load();
    }
  }, [currentTrack]);

  // Set volume on mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  if (!currentTrack) return null;

  return (
    <div className="music-player">
      <div className="player-header">
        <div className="track-info">
          <h3>{currentTrack.name || 'Unknown Track'}</h3>
          <p>{currentTrack.artist || 'Unknown Artist'}</p>
        </div>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>

      <div className="player-main">
        <div className="progress-container">
          <div 
            className="progress-bar" 
            ref={progressRef}
            onClick={handleProgressClick}
          >
            <div 
              className="progress-fill"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            ></div>
          </div>
          <div className="time-display">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="controls">
          <button 
            className={`control-btn shuffle ${isShuffled ? 'active' : ''}`}
            onClick={toggleShuffle}
            title="Shuffle"
          >
            🔀
          </button>
          
          <button 
            className="control-btn prev"
            onClick={onPrevious}
            title="Previous"
          >
            ⏮️
          </button>
          
          <button 
            className="control-btn play-pause"
            onClick={handlePlayPause}
            disabled={isLoading}
          >
            {isLoading ? '⏳' : (isPlaying ? '⏸️' : '▶️')}
          </button>
          
          <button 
            className="control-btn next"
            onClick={onNext}
            title="Next"
          >
            ⏭️
          </button>
          
          <button 
            className={`control-btn loop ${isLooping ? 'active' : ''}`}
            onClick={toggleLoop}
            title="Loop"
          >
            🔁
          </button>
        </div>

        <div className="volume-container">
          <span>🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="volume-slider"
          />
        </div>
      </div>

      <div className="player-footer">
        <button 
          className="sleep-timer-btn"
          onClick={() => setShowSleepTimer(!showSleepTimer)}
        >
          ⏰ Sleep Timer
        </button>
        
        {sleepTimer && (
          <span className="sleep-timer-active">
            Timer: {sleepTime}min
          </span>
        )}
      </div>

      {showSleepTimer && (
        <div className="sleep-timer-modal">
          <div className="sleep-timer-content">
            <h4>Set Sleep Timer</h4>
            <div className="timer-options">
              {[5, 10, 15, 30, 45, 60].map(minutes => (
                <button
                  key={minutes}
                  className={`timer-option ${sleepTime === minutes ? 'selected' : ''}`}
                  onClick={() => setSleepTime(minutes)}
                >
                  {minutes} min
                </button>
              ))}
            </div>
            <div className="timer-actions">
              <button 
                className="timer-btn start"
                onClick={startSleepTimer}
              >
                Start Timer
              </button>
              <button 
                className="timer-btn stop"
                onClick={stopSleepTimer}
                disabled={!sleepTimer}
              >
                Stop Timer
              </button>
              <button 
                className="timer-btn cancel"
                onClick={cancelSleepTimer}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <audio
        ref={audioRef}
        src={currentTrack.url}
        preload="metadata"
      />
    </div>
  );
};

export default MusicPlayer;
