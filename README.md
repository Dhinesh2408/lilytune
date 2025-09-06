# Music Hub - React.js Music Platform

A comprehensive React.js website that combines user authentication with music management, offering both Spotify integration and local file upload capabilities.

## Features

- 🔐 **User Authentication** - Complete login/signup system with local storage
- 🎵 **Spotify Integration** - One-click OAuth connection to Spotify
- 📁 **File Upload** - Upload music files from your device (MP3, WAV, FLAC, M4A, AAC)
- 🎶 **Music Player** - Full-featured music player with play/pause, next/previous controls
- 🔁 **Loop Mode** - Toggle loop mode for continuous playback
- ⏰ **Sleep Timer** - Set automatic sleep timer (5, 10, 15, 30, 45, 60 minutes)
- 📋 **Playlist Management** - View, manage, and reorder your music queue
- 🎨 **Modern UI** - Beautiful gradient design with glassmorphism effects
- 📱 **Responsive design** - Works on desktop and mobile devices
- 👤 **User Dashboard** - Personalized dashboard showing connected services
- 🔗 **Direct Spotify access** - Opens Spotify in a new tab after connection
- 🎶 **Music Library** - Manage both Spotify and uploaded music in one place

## Prerequisites

Before running this application, you'll need:

- Node.js (version 14 or higher)
- A Spotify Developer account
- A Spotify App registered in the Spotify Developer Dashboard

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Create a Spotify App

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account
3. Click "Create an App"
4. Fill in the app details:
   - **App name**: Spotify Connect App (or any name you prefer)
   - **App description**: A React app for Spotify integration
   - **Website**: `http://localhost:3000`
   - **Redirect URI**: `http://localhost:3000`
5. Click "Save"
6. Copy your **Client ID** from the app settings

### 3. Configure the App

1. Open `src/App.js`
2. Find the line: `const CLIENT_ID = 'YOUR_SPOTIFY_CLIENT_ID';`
3. Replace `'YOUR_SPOTIFY_CLIENT_ID'` with your actual Client ID from step 2

### 4. Run the Application

```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## How It Works

### User Flow
1. **Authentication**: Users start with a login/signup page
2. **Post-Signup Options**: After signup, users choose between:
   - **Spotify Connection**: Connect to Spotify account for music streaming
   - **File Upload**: Upload music files from their device
3. **Dashboard**: Users see their personalized dashboard with:
   - Connected Spotify account (if connected)
   - Uploaded music library (if files uploaded)
   - Options to add more music sources

### Spotify Integration
1. **OAuth Flow**: Clicking "Connect Spotify" redirects to Spotify's authorization page
2. **Authorization**: Users log in to Spotify and grant permissions
3. **Return**: Users are redirected back to the app with an access token
4. **Profile Display**: The app fetches and displays the user's Spotify profile information
5. **Spotify Access**: Users can click "Open Spotify" to access their Spotify account

### File Upload
1. **File Selection**: Users can drag & drop or click to select music files
2. **Format Validation**: Only supported formats (MP3, WAV, FLAC, M4A, AAC) are accepted
3. **Upload Simulation**: Files are processed and added to the user's library
4. **Library Management**: Users can view, manage, and add more files

### Music Player Features
1. **Playback Controls**: Play, pause, next, previous, and shuffle controls
2. **Progress Bar**: Clickable progress bar with time display
3. **Volume Control**: Adjustable volume slider
4. **Loop Mode**: Toggle continuous playback of current track
5. **Sleep Timer**: Set automatic stop timer with multiple duration options
6. **Playlist View**: Modal showing all tracks with current track highlighting
7. **Track Management**: Remove tracks from playlist and reorder queue

## Project Structure

```
music-hub/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Login.js              # Login component
│   │   ├── Signup.js             # Signup component
│   │   ├── Auth.css              # Authentication styles
│   │   ├── PostSignupOptions.js  # Post-signup choice component
│   │   ├── PostSignupOptions.css # Post-signup styles
│   │   ├── FileUpload.js         # File upload component
│   │   ├── FileUpload.css        # File upload styles
│   │   ├── MusicPlayer.js        # Music player component
│   │   ├── MusicPlayer.css       # Music player styles
│   │   ├── Playlist.js           # Playlist management component
│   │   └── Playlist.css          # Playlist styles
│   ├── App.js                    # Main component with routing
│   ├── App.css                   # Main application styles
│   ├── index.js                  # React entry point
│   └── index.css                 # Global styles
├── package.json                  # Dependencies and scripts
└── README.md                    # This file
```

## Features Explained

### Spotify OAuth Integration
- Uses Spotify's Implicit Grant flow for client-side authentication
- Stores access token in localStorage for persistence
- Handles OAuth callback automatically

### Modern UI Design
- Gradient background with Spotify's brand colors
- Glassmorphism effects for modern look
- Responsive design that works on all devices
- Smooth animations and hover effects

### User Experience
- One-click connection process
- Clear visual feedback for connection status
- User profile display with avatar and stats
- Easy disconnection option

## Customization

### Changing Colors
Edit the CSS variables in `src/App.css` to match your brand:
- Primary color: `#1db954` (Spotify green)
- Background gradient: Modify the `background` property in `body`

### Adding More Features
The app is designed to be easily extensible. You can add:
- Playlist display
- Currently playing track
- Top artists/tracks
- Music recommendations

### API Scopes
Current scopes: `user-read-private user-read-email user-top-read`
Add more scopes in `src/App.js` as needed for additional features.

## Troubleshooting

### Common Issues

1. **"Invalid client" error**: Make sure your Client ID is correct
2. **Redirect URI mismatch**: Ensure the redirect URI in Spotify Dashboard matches exactly
3. **CORS errors**: Make sure you're running on `http://localhost:3000`

### Getting Help

- Check the [Spotify Web API documentation](https://developer.spotify.com/documentation/web-api/)
- Verify your app settings in the Spotify Developer Dashboard
- Make sure all redirect URIs are properly configured

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues and enhancement requests!
