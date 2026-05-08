# Quick Reference Guide

## Installation & Running

### 1. Backend (Port 5000)
```bash
cd d:\appp\backend
npm install
cp .env.example .env
# Edit .env - set MONGODB_URI and JWT_SECRET
npm run dev
```

### 2. Admin Panel (Port 3000)
```bash
cd d:\appp\admin-panel
npm install
cp .env.example .env
npm start
```

### 3. Mobile App (Android Device/Emulator)
```bash
cd d:\appp\mobile
npm install
cp .env.example .env
# Edit .env - set REACT_APP_API_URL to your machine IP
npx react-native start      # Terminal 1
npx react-native run-android # Terminal 2
```

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/remote-device
JWT_SECRET=your_32_char_random_string_here
JWT_EXPIRE=7d
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
MAX_FILE_SIZE=52428800
```

### Mobile (.env)
```
REACT_APP_API_URL=http://192.168.x.x:5000/api
REACT_APP_SOCKET_URL=http://192.168.x.x:5000
```

### Admin Panel (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

## Common Commands

### Backend
```bash
npm run dev          # Development with auto-reload
npm start            # Production
npm test             # Run tests
```

### Admin Panel
```bash
npm start            # Development server
npm run build        # Production build
npm test             # Run tests
```

### Mobile
```bash
npx react-native start              # Metro bundler
npx react-native run-android        # Run on Android
npx react-native run-android --release # Release build
npm run build                       # Build APK
```

## API Quick Test

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"pass123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"pass123"}'
```

### Get Devices (with token)
```bash
curl -X GET http://localhost:5000/api/devices \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Troubleshooting Quick Fix

| Issue | Fix |
|-------|-----|
| MongoDB connection error | `mongod` or check MONGODB_URI in .env |
| Port 5000 in use | Change PORT in .env |
| Port 3000 in use | `set PORT=3001 && npm start` |
| Metro bundler fails | `npx react-native start --reset-cache` |
| API connection fail | Check REACT_APP_API_URL uses correct IP |
| Permission denied | Enable in phone Settings > Apps > Permissions |
| JWT error | Check JWT_SECRET is 32+ chars |
| CORS error | Verify backend CORS_ORIGIN setting |

## Project URLs

- Backend: `http://localhost:5000/api`
- Admin Panel: `http://localhost:3000`
- Health Check: `http://localhost:5000/api/health`
- API Docs: See [docs/API.md](./API.md)

## File Locations

| What | Where |
|------|-------|
| Backend server entry | `backend/server.js` |
| Admin Panel entry | `admin-panel/src/index.js` |
| Mobile app entry | `mobile/App.js` |
| Database models | `backend/src/models/` |
| API routes | `backend/src/routes/` |
| Mobile screens | `mobile/src/screens/` |
| Admin pages | `admin-panel/src/pages/` |
| Uploaded files | `backend/uploads/` |

## Key Files to Modify

### To Change API URL
- Mobile: `mobile/.env` > `REACT_APP_API_URL`
- Admin: `admin-panel/.env` > `REACT_APP_API_URL`

### To Change JWT Secret
- Backend: `backend/.env` > `JWT_SECRET`

### To Change MongoDB
- Backend: `backend/.env` > `MONGODB_URI`

### To Add New API Endpoint
1. Create controller in `backend/src/controllers/`
2. Create route in `backend/src/routes/`
3. Import route in `backend/server.js`

### To Add New Mobile Screen
1. Create in `mobile/src/screens/`
2. Import in `mobile/src/navigation/AppNavigator.js`
3. Add to navigation

## Authentication Flow (Visual)

```
User Input
    ↓
Login/Register Screen
    ↓
POST /auth/login (or register)
    ↓
Backend validates & hashes password
    ↓
Generate JWT Token
    ↓
Return token to client
    ↓
Store in AsyncStorage (mobile) / LocalStorage (web)
    ↓
Include in all API requests:
Authorization: Bearer <token>
    ↓
Backend verifies token
    ↓
✓ Valid: Access granted
✗ Invalid: Return 401
```

## Real-Time Communication Flow

```
Mobile App
    ↓
Socket.IO Connect with token
    ↓
Backend receives connection
    ↓
Emit device:register event
    ↓
Backend stores device connection
    ↓
Admin Panel connected to Socket.IO
    ↓
Admin sends command
    ↓
Backend emits command:received to device
    ↓
Mobile executes command
    ↓
Mobile emits command:executed
    ↓
Backend updates status
    ↓
Admin Panel receives update
```

## Database Connection Check

### Via MongoDB Shell
```bash
mongo
> show databases
> use remote-device
> db.users.find()
```

### Via Mongoose (in Node)
```javascript
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/remote-device')
  .then(() => console.log('Connected!'))
  .catch(err => console.log('Error:', err));
```

## Permission Checks

### Mobile App Permission States
- ✅ Granted: Permission allowed, feature works
- ❌ Denied: Permission blocked by user
- ⏳ Checking: App checking permission status
- 🔄 Requesting: Showing permission prompt

### Always Required
1. Ask permission before using feature
2. Show notification when active
3. Allow user to revoke anytime
4. Handle denial gracefully

## Performance Tips

### Backend
- Use indexes on frequently queried fields
- Implement pagination for large results
- Cache frequently accessed data
- Compress responses with gzip

### Admin Panel
- Use React.lazy for code splitting
- Memoize expensive computations
- Virtualize long lists
- Lazy load images

### Mobile
- Compress images before upload
- Batch multiple API calls
- Use FlatList for long lists
- Minimize re-renders

## Common Errors & Solutions

### 401 Unauthorized
- Token expired: Re-login
- Invalid token: Check JWT_SECRET
- Token missing: Check Authorization header

### 400 Bad Request
- Missing fields: Check request body
- Invalid email: Use valid format
- Validation failed: See error message

### 404 Not Found
- Wrong endpoint: Check URL spelling
- Device not found: Check deviceId
- Media not found: Check mediaId

### 500 Server Error
- Check backend logs: `pm2 logs`
- Database connection: Check MongoDB
- Permission error: Check file access

## Security Checklist

Before production deployment:
- [ ] JWT_SECRET changed to strong random string
- [ ] MongoDB credentials configured
- [ ] CORS_ORIGIN set to production domain
- [ ] HTTPS enabled
- [ ] Rate limiting configured
- [ ] Error messages don't leak sensitive info
- [ ] Input validation enabled
- [ ] Database backups created
- [ ] Logging configured
- [ ] Monitoring setup

## Testing Workflow

### Manual Testing
1. Register account
2. Login on all platforms
3. Grant permissions on mobile
4. Upload media from gallery
5. Capture photo with camera
6. Record audio
7. Check admin panel for updates
8. Control device from admin
9. Verify file storage
10. Test logout

### Automated Testing
```bash
# Backend
npm test

# Admin Panel
npm test

# Mobile
npm test
```

## Docker Quick Start

```bash
# Build and run all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild
docker-compose up -d --build
```

## Deployment Quick Reference

### Vercel (Admin Panel)
```bash
npm install -g vercel
cd admin-panel
vercel
```

### Heroku (Backend)
```bash
heroku create app-name
git push heroku main
```

### PM2 (Backend)
```bash
npm install -g pm2
pm2 start backend/server.js --name "api"
pm2 startup
pm2 save
```

## Useful Debugging Tools

### Backend
- Postman: API testing
- MongoDB Compass: Database visualization
- VSCode Debugger: Step through code

### Admin Panel
- Browser DevTools (F12): Inspect elements
- Redux DevTools: State management
- Network tab: API calls

### Mobile
- React Native Debugger: React inspection
- Android Logcat: System logs
- Flipper: Multi-tool debugging

## Additional Resources

- [Full README](../README.md)
- [API Documentation](./API.md)
- [Setup Guide](./SETUP.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [Architecture](./ARCHITECTURE.md)
- [Project Structure](./PROJECT_STRUCTURE.md)

## Need Help?

1. Check relevant documentation file
2. Review error message carefully
3. Check environment variables
4. Verify all services running
5. Check logs for details
6. Test with curl/Postman
7. Review code comments

---

**Last Updated:** 2024
**Version:** 1.0.0
