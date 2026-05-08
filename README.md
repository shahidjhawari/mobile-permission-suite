# Remote Device Control - Full Stack Application

Complete full-stack remote device control application with React Native mobile app, React.js admin panel, Node.js/Express backend, and MongoDB database.

## 📋 Project Overview

A comprehensive system for remote device monitoring and control through an Android mobile app and web-based admin panel. Features include gallery access, camera capture, audio recording, and real-time communication.

**IMPORTANT:** This application is designed for educational and personal testing purposes only on your own devices. It complies with Android security and privacy policies.

## 🔒 Security & Privacy

- ✅ All features require explicit user permissions
- ✅ Camera and microphone activities are always visible
- ✅ No stealth or spyware behavior
- ✅ Data encryption in transit (SSL/TLS)
- ✅ Secure token storage
- ✅ JWT authentication
- ✅ Rate limiting on API endpoints

## 🏗️ Project Structure

```
d:\appp/
├── mobile/                 # React Native Android App
│   ├── src/
│   │   ├── screens/       # Screen components
│   │   ├── components/    # Reusable components
│   │   ├── redux/         # State management
│   │   ├── services/      # API and Socket services
│   │   ├── utils/         # Utilities (storage, permissions)
│   │   ├── constants/     # Constants
│   │   └── hooks/         # Custom hooks
│   ├── App.js
│   └── package.json
│
├── backend/               # Node.js + Express API
│   ├── src/
│   │   ├── config/        # Database config
│   │   ├── models/        # MongoDB models
│   │   ├── controllers/   # Route controllers
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   ├── services/      # Business logic
│   │   └── utils/         # Utilities
│   ├── server.js
│   ├── package.json
│   └── uploads/           # Media storage
│
├── admin-panel/           # React.js Web Dashboard
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── services/      # API and Socket services
│   │   ├── redux/         # State management
│   │   └── styles/        # CSS styles
│   ├── App.js
│   ├── index.js
│   └── package.json
│
└── docs/                  # Documentation
    ├── API.md
    ├── SETUP.md
    └── DEPLOYMENT.md
```

## ⚙️ Tech Stack

### Mobile (React Native)
- React Native 0.72
- React Navigation
- Redux + Redux Thunk
- React Native Vision Camera
- Socket.IO Client
- Axios

### Backend (Node.js)
- Express.js 4.18
- MongoDB + Mongoose
- JWT Authentication
- Socket.IO
- Multer (File Upload)
- Express Rate Limiting

### Admin Panel (React.js)
- React 18
- React Router v6
- Redux
- Socket.IO Client
- Axios
- React Icons

### Database
- MongoDB (or Firebase)
- Collections: Users, Devices, Media, CommandLogs

## 🚀 Quick Start

### Prerequisites
- Node.js v16+
- MongoDB running locally or remote connection
- Android Studio (for mobile development)
- npm or yarn

### 1. Backend Setup

```bash
cd d:\appp\backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your settings
# MONGODB_URI=mongodb://localhost:27017/remote-device
# JWT_SECRET=your_super_secret_key_min_32_chars
# NODE_ENV=development

# Start server
npm run dev
```

Server will run on `http://localhost:5000`

### 2. Admin Panel Setup

```bash
cd d:\appp\admin-panel

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start dev server
npm start
```

Admin panel will open at `http://localhost:3000`

### 3. Mobile App Setup

```bash
cd d:\appp\mobile

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with backend server IP
# REACT_APP_API_URL=http://YOUR_MACHINE_IP:5000/api

# Start React Native
npx react-native start

# In another terminal
npx react-native run-android
```

## 📱 Mobile App Features

### Screens

1. **Authentication**
   - Login screen
   - Registration screen
   - Token persistence

2. **Dashboard**
   - Device status overview
   - Quick action buttons
   - Connection status
   - Permission indicators

3. **Gallery**
   - View photos from device
   - Upload all photos
   - Photo preview modal
   - Filter by media type

4. **Camera**
   - Front/back camera toggle
   - Photo capture with flash
   - Real-time capture
   - Auto upload to server
   - Recording indicator

5. **Recording**
   - Audio recording control
   - Duration timer
   - Recording notifications
   - Auto upload

6. **Settings**
   - Permission management
   - User account info
   - App version
   - Logout

### Permissions Flow

1. Request permission when first accessing feature
2. User grants or denies
3. App remembers state
4. Show clear indication when active

## 🌐 Backend API

### Authentication

```
POST /api/auth/register
POST /api/auth/login
GET /api/auth/me (Protected)
```

### Devices

```
POST /api/devices/register
GET /api/devices (Protected)
GET /api/devices/:deviceId (Protected)
PATCH /api/devices/:deviceId/permissions (Protected)
PATCH /api/devices/:deviceId/status (Protected)
```

### Media

```
POST /api/media/upload (Protected)
GET /api/media/device/:deviceId (Protected)
DELETE /api/media/:mediaId (Protected)
GET /api/media/stats/:deviceId (Protected)
```

### Commands

```
POST /api/commands (Protected)
GET /api/commands/:deviceId (Protected)
PATCH /api/commands/:commandId (Protected)
```

## 🔌 Real-Time Events (Socket.IO)

### Client to Server

- `device:register` - Register device
- `command:executed` - Report command execution
- `media:uploaded` - Notify new media
- `recording:started` - Recording started
- `recording:stopped` - Recording stopped

### Server to Client

- `device:status` - Device online/offline
- `command:received` - New command from admin
- `camera:capture` - Camera capture request
- `recording:begin` - Start recording
- `recording:finish` - Stop recording

## 📊 Database Models

### User
```javascript
{
  username: String,
  email: String,
  password: String (hashed),
  createdAt: Date
}
```

### Device
```javascript
{
  userId: ObjectId,
  deviceId: UUID,
  deviceName: String,
  model: String,
  osVersion: String,
  isOnline: Boolean,
  permissions: {
    camera: Boolean,
    microphone: Boolean,
    gallery: Boolean
  },
  lastSeen: Date,
  createdAt: Date
}
```

### Media
```javascript
{
  userId: ObjectId,
  deviceId: String,
  type: 'image' | 'video' | 'audio',
  mediaType: 'gallery' | 'camera' | 'recording',
  filename: String,
  filepath: String,
  size: Number,
  uploadedAt: Date
}
```

### CommandLog
```javascript
{
  userId: ObjectId,
  deviceId: String,
  command: String,
  status: 'pending' | 'executed' | 'failed',
  result: String,
  createdAt: Date
}
```

## 🔐 Authentication Flow

1. User registers/logs in
2. Backend generates JWT token
3. Token stored in AsyncStorage (mobile) or LocalStorage (web)
4. Token sent with every API request
5. Server validates token
6. Token expires after 7 days (configurable)

## 📥 File Upload

- Max file size: 50MB (configurable)
- Supported formats: JPEG, PNG, GIF, MP3, WAV, MP4
- Files stored in `backend/uploads/`
- Accessible via `/uploads/:filename`

## 🧪 Testing Workflow

### Mobile App Testing
1. Install APK on your Android device
2. Login with credentials
3. Grant permissions when prompted
4. Test gallery upload
5. Test camera capture
6. Test audio recording
7. Check admin panel for updates

### Admin Panel Testing
1. Login with same credentials
2. View connected devices
3. View uploaded media
4. Control camera/recording
5. Download media
6. Monitor device status

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify network access if using MongoDB Atlas

### API Connection Error (Mobile)
- Update `REACT_APP_API_URL` in `.env`
- Use machine IP instead of localhost
- Ensure backend is running
- Check firewall settings

### Permission Issues
- Verify permissions in AndroidManifest.xml
- Test on device with Android 6.0+
- Grant permissions when prompted
- Check app permissions in Settings

### Socket.IO Connection Failing
- Verify Socket.IO server running
- Check CORS configuration
- Ensure token is valid
- Check network connectivity

## 🚀 Building for Production

### Mobile APK Build
```bash
cd d:\appp\mobile

# Build release APK
npm run build

# APK located at: android/app/build/outputs/apk/release/
```

### Backend Deployment
```bash
# Using PM2
npm install -g pm2

# Start server
pm2 start server.js --name "remote-device-api"

# Logs
pm2 logs remote-device-api
```

### Admin Panel Build
```bash
cd d:\appp\admin-panel

# Production build
npm run build

# Deploy 'build' folder to hosting (Vercel, Netlify, etc.)
```

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/remote-device
JWT_SECRET=your_secret_key_32_chars_minimum
JWT_EXPIRE=7d
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
MAX_FILE_SIZE=52428800
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100
```

### Mobile (.env)
```
REACT_APP_API_URL=http://YOUR_IP:5000/api
REACT_APP_SOCKET_URL=http://YOUR_IP:5000
REACT_APP_ENV=development
```

### Admin Panel (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

## 📄 License

This project is for educational and personal use only.

## ⚠️ Legal Notice

- Use only on your own devices
- Comply with local laws and regulations
- Respect user privacy
- Do not use for unauthorized access
- Educational purposes only

## 🤝 Contributing

For improvements and bug fixes, follow the existing code structure and patterns.

## 📞 Support

For issues or questions:
1. Check troubleshooting section
2. Review API documentation
3. Check Socket.IO events
4. Verify environment configuration

---

**Created for educational and personal testing purposes only.**
