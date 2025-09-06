import React, { useState, useRef } from 'react';
import './FileUpload.css';

const FileUpload = ({ onBack, onUploadComplete }) => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const acceptedFormats = ['.mp3', '.wav', '.flac', '.m4a', '.aac'];

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => {
      const extension = '.' + file.name.split('.').pop().toLowerCase();
      return acceptedFormats.includes(extension);
    });

    if (validFiles.length !== files.length) {
      alert('Some files were skipped. Only MP3, WAV, FLAC, M4A, and AAC files are supported.');
    }

    setUploadedFiles(prev => [...prev, ...validFiles]);
  };

  const removeFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const simulateUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          onUploadComplete(uploadedFiles);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="file-upload-container">
      <div className="file-upload-card">
        <div className="upload-header">
          <button className="back-btn" onClick={onBack}>
            ← Back
          </button>
          <h2>Upload Your Music</h2>
          <p>Select music files from your device to add to your library</p>
        </div>

        <div className="upload-area">
          <div 
            className="drop-zone"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const files = Array.from(e.dataTransfer.files);
              const validFiles = files.filter(file => {
                const extension = '.' + file.name.split('.').pop().toLowerCase();
                return acceptedFormats.includes(extension);
              });
              setUploadedFiles(prev => [...prev, ...validFiles]);
            }}
          >
            <div className="drop-zone-content">
              <span className="upload-icon">📁</span>
              <h3>Drop files here or click to browse</h3>
              <p>Supported formats: MP3, WAV, FLAC, M4A, AAC</p>
              <button className="browse-btn">Choose Files</button>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".mp3,.wav,.flac,.m4a,.aac"
            onChange={handleFileSelect}
            style={{ display: 'none' }}
          />
        </div>

        {uploadedFiles.length > 0 && (
          <div className="file-list">
            <h3>Selected Files ({uploadedFiles.length})</h3>
            <div className="files-container">
              {uploadedFiles.map((file, index) => (
                <div key={index} className="file-item">
                  <div className="file-info">
                    <span className="file-icon">🎵</span>
                    <div className="file-details">
                      <span className="file-name">{file.name}</span>
                      <span className="file-size">{formatFileSize(file.size)}</span>
                    </div>
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => removeFile(index)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {isUploading && (
          <div className="upload-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p>Uploading... {uploadProgress}%</p>
          </div>
        )}

        <div className="upload-actions">
          {uploadedFiles.length > 0 && !isUploading && (
            <button 
              className="upload-btn"
              onClick={simulateUpload}
            >
              Upload {uploadedFiles.length} file{uploadedFiles.length > 1 ? 's' : ''}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
