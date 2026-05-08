# Setup Instructions

Complete step-by-step setup guide for the Remote Device Control application.

## Prerequisites

Before starting, ensure you have:
- Node.js v16 or higher
- npm or yarn
- MongoDB (local or Atlas)
- Git
- Android Studio (for mobile development)
- Java Development Kit (JDK) 11+

## Part 1: Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd d:\appp\backend
```

### Step 2: Install Dependencies
```bash
npm install
```

This installs all required packages including Express, MongoDB, Socket.IO, etc.

### Step 3: Create Environment File
```bash
cp .env.example .env
```

### Step 4: Configure Environment Variables

Edit `.env` file with your settings:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/remote-device
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars_long
JWT_EXPIRE=7d
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
MAX_FILE_SIZE=52428800
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100
```

**Important:** Change `JWT_SECRET` to a strong random string (minimum 32 characters).

### Step 5: Start MongoDB

**On Windows:**
```bash
# If installed locally
mongod

# Or if using MongoDB as service
# It should already be running
```

**Verify connection:**
```bash
mongo
> db.version()
```

### Step 6: Start Backend Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
Server running on port 5000
MongoDB Connected: localhost
```

### Step 7: Test Backend

Open browser and visit:
```
http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running"
}
```

## Part 2: Admin Panel Setup

### Step 1: Navigate to Admin Panel Directory
```bash
cd d:\appp\admin-panel
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Create Environment File
```bash
cp .env.example .env
```

### Step 4: Configure Environment Variables

Edit `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

### Step 5: Start Admin Panel

```bash
npm start
```

The app will automatically open at `http://localhost:3000`

### Step 6: Test Login

- Create account: Use Register button
- Username: `admin`
- Email: `admin@example.com`
- Password: `password123`

Then login with same credentials.

## Part 3: Mobile App Setup

### Step 1: Install React Native CLI
```bash
npm install -g react-native-cli
```

### Step 2: Navigate to Mobile Directory
```bash
cd d:\appp\mobile
```

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Create Environment File
```bash
cp .env.example .env
```

### Step 5: Configure Environment Variables

Edit `.env` with YOUR machine IP:

```env
REACT_APP_API_URL=http://YOUR_MACHINE_IP:5000/api
REACT_APP_SOCKET_URL=http://YOUR_MACHINE_IP:5000
REACT_APP_ENV=development
```

**Find your IP:**
- Windows: Open CMD and run `ipconfig`
- Look for IPv4 Address (e.g., 192.168.1.100)

### Step 6: Ensure Android Setup

```bash
# Check Android environment
flutter doctor

# If using React Native directly
echo %ANDROID_HOME%
```

Set ANDROID_HOME environment variable if needed.

### Step 7: Start Metro Bundler
```bash
npx react-native start
```

### Step 8: In Another Terminal, Run App
```bash
npx react-native run-android
```

The app will compile and install on connected device/emulator.

### Step 9: Verify Mobile App

- App opens on device
- Navigate to login screen
- Enter same credentials as admin panel
- Grant permissions when prompted
- Navigate through tabs

## Quick Start Command Sequence

Run these commands in separate terminals:

**Terminal 1 - Backend:**
```bash
cd d:\appp\backend
npm run dev
```

**Terminal 2 - Admin Panel:**
```bash
cd d:\appp\admin-panel
npm start
```

**Terminal 3 - Mobile (Metro):**
```bash
cd d:\appp\mobile
npx react-native start
```

**Terminal 4 - Mobile (Build & Install):**
```bash
cd d:\appp\mobile
npx react-native run-android
```

## Troubleshooting

### Backend Issues

**MongoDB Connection Failed**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
Solution:
- Start MongoDB: `mongod`
- Check connection string in `.env`
- Verify MongoDB is running: `mongo`

**Port 5000 Already in Use**
```
Error: listen EADDRINUSE :::5000
```
Solution:
```bash
# Find process using port
netstat -ano | findstr :5000

# Kill process (replace PID)
taskkill /PID PID_NUMBER /F

# Or use different port in .env
PORT=5001
```

**JWT_SECRET Too Short**
```
Error: JWT_SECRET must be at least 32 characters
```
Solution:
- Generate secure key: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- Update .env with generated key

### Admin Panel Issues

**Port 3000 Already in Use**
```
Error: Something is already running on port 3000
```
Solution:
```bash
# Kill process or use different port
set PORT=3001 && npm start
```

**Module Not Found**
```
Error: Cannot find module
```
Solution:
```bash
rm -rf node_modules package-lock.json
npm install
```

**CORS Error**
```
Error: Access to XMLHttpRequest blocked by CORS
```
Solution:
- Verify backend CORS_ORIGIN in `.env`
- Restart backend server
- Check admin panel URL matches

### Mobile App Issues

**Metro Bundler Port Conflict**
```
Error: listen EADDRINUSE :::8081
```
Solution:
```bash
npx react-native start --reset-cache --port 8082
```

**Android SDK Not Found**
```
Error: Could not find Android SDK
```
Solution:
- Set ANDROID_HOME: `setx ANDROID_HOME "C:\Android\sdk"`
- Install Android SDK in Android Studio

**Device Not Detected**
```
Error: No devices found
```
Solution:
```bash
# Enable USB debugging on device
# Settings > Developer Options > USB Debugging

# List devices
adb devices

# If no device listed:
adb kill-server
adb start-server
```

**Permission Denial**
```
Error: Permission android.permission.CAMERA denied
```
Solution:
- Grant permissions in app
- Or in app settings: Permissions > Camera > Allow

**API Connection Failed**
```
Error: Failed to connect to server
```
Solution:
- Verify REACT_APP_API_URL uses correct machine IP
- Ensure backend is running
- Check firewall settings
- Test with: `curl http://YOUR_IP:5000/api/health`

## Database Seeding

### Create Test User (MongoDB)

```javascript
db.users.insertOne({
  username: "testuser",
  email: "test@example.com",
  password: "hashedpassword",
  createdAt: new Date()
})
```

Or use the app to register users.

## API Testing

### Using Postman

1. Download Postman
2. Create new request
3. Import this collection:

```
File > Import > Text
```

Paste collection URL or JSON.

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"user","email":"user@example.com","password":"pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"pass123"}'
```

## Development Tips

### Hot Reload

- Backend: Changes auto-reload with `npm run dev`
- Admin Panel: Auto-refresh on file save
- Mobile: Refresh with `Ctrl+M > R` (Android)

### Debugging

**Backend:**
```bash
# Enable debug logging
DEBUG=* npm run dev
```

**Admin Panel:**
```bash
# Browser DevTools: F12
# Redux DevTools Extension
```

**Mobile:**
```bash
# React Native Debugger
npm install -g react-native-debugger

# Or use Android Logcat
adb logcat
```

### Environment-Specific Configuration

Create separate env files:
- `.env.development`
- `.env.production`
- `.env.staging`

Load appropriate file based on NODE_ENV.

## Next Steps

1. ✅ Backend running on port 5000
2. ✅ Admin panel running on port 3000
3. ✅ Mobile app running on device
4. ✅ All services connected

Now follow the [API Documentation](./API.md) to test endpoints and [Deployment Guide](./DEPLOYMENT.md) for production setup.
