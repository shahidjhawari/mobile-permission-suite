# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Remote Device Control System             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────┐      ┌──────────────────┐      ┌──────────────────┐
│   Mobile App        │      │   Admin Panel    │      │   Backend API    │
│ (React Native)      │◄────►│  (React.js)      │◄────►│ (Node/Express)   │
│                     │      │                  │      │                  │
│ • Authentication    │      │ • Dashboard      │      │ • Auth Routes    │
│ • Gallery Access    │      │ • Device Control │      │ • Device Routes  │
│ • Camera Capture    │      │ • Media Viewer   │      │ • Media Routes   │
│ • Audio Recording   │      │ • Real-time Sync │      │ • Command Routes │
│ • Real-time Updates │      │ • Status Monitor │      │ • Socket.IO      │
└─────────────────────┘      └──────────────────┘      └──────────────────┘
         │                             │                       │
         │◄────────────────────────────┼───────────────────────┤
         │         Socket.IO Real-time Communication           │
         │                             │                       │
         └─────────────────────────────┼───────────────────────┘
                                       │
                                       ▼
                            ┌──────────────────────┐
                            │   MongoDB Database   │
                            │                      │
                            │ • Users Collection   │
                            │ • Devices Collection │
                            │ • Media Collection   │
                            │ • Commands Collection│
                            └──────────────────────┘
                                       │
                                       ▼
                            ┌──────────────────────┐
                            │  File Storage        │
                            │  (/uploads)          │
                            │                      │
                            │ • Images             │
                            │ • Videos             │
                            │ • Audio Files        │
                            └──────────────────────┘
```

## Technology Stack

### Frontend (Mobile) - React Native
- UI Framework: React Native 0.72
- State Management: Redux + Redux Thunk
- Navigation: React Navigation 6
- Camera: React Native Vision Camera
- Real-time: Socket.IO Client
- HTTP: Axios
- Storage: AsyncStorage

### Frontend (Web) - React.js
- Framework: React 18
- Routing: React Router v6
- State: Redux
- HTTP: Axios
- Real-time: Socket.IO Client
- Styling: CSS3 with CSS Variables

### Backend - Node.js
- Framework: Express.js 4.18
- Runtime: Node.js v16+
- Database: MongoDB 5.0+
- Real-time: Socket.IO 4.6
- Auth: JWT (jsonwebtoken)
- Password: Bcryptjs
- File Upload: Multer
- Validation: Express Validator
- Rate Limiting: Express Rate Limit

### Database - MongoDB
- Collections: 4 main collections
- Indexes: Optimized queries
- Connections: Mongoose ODM

## Data Flow

### Authentication Flow
```
Mobile/Web App
    │
    ├─ Register: POST /auth/register
    │   └─ Store JWT Token
    │
    ├─ Login: POST /auth/login
    │   └─ Store JWT Token
    │
    └─ All API Requests
       └─ Include: Authorization: Bearer <token>
```

### Device Registration Flow
```
Mobile App
    │
    ├─ Generate Device ID (UUID)
    ├─ Get Device Info (Model, OS, etc.)
    │
    └─ POST /api/devices/register
       │
       └─ Backend
          ├─ Create Device Document
          ├─ Associate with User
          └─ Socket.IO: Register connection
             │
             └─ Admin Panel: Receives device:status event
```

### Media Upload Flow
```
Mobile App
    │
    ├─ Capture/Select Media
    ├─ Create FormData
    ├─ Read File
    │
    └─ POST /api/media/upload
       │
       └─ Backend
          ├─ Receive FormData
          ├─ Save File to /uploads
          ├─ Create Media Document
          ├─ Store Metadata
          │
          └─ Socket.IO: Emit media:uploaded
             │
             └─ Admin Panel: Receives and displays
```

### Command Execution Flow
```
Admin Panel
    │
    ├─ Request Camera Capture
    │
    └─ POST /api/commands + Socket.IO: command:send
       │
       └─ Backend: Store Command & Emit via Socket.IO
          │
          └─ Mobile App: Receives command:received
             │
             ├─ Execute Command
             ├─ Capture Photo/Start Recording
             │
             └─ Socket.IO: Emit command:executed
                │
                └─ Backend: Update Command Status
                   │
                   └─ Admin Panel: Shows Result
```

## File Structure Deep Dive

### Backend Structure
```
backend/
├── server.js                    # Main entry point
├── src/
│   ├── config/
│   │   └── database.js         # MongoDB connection
│   ├── models/
│   │   ├── User.js             # User schema with password hashing
│   │   ├── Device.js           # Device schema
│   │   ├── Media.js            # Media schema with indexes
│   │   └── CommandLog.js       # Command tracking
│   ├── controllers/
│   │   ├── authController.js   # Auth logic
│   │   ├── deviceController.js # Device management
│   │   ├── mediaController.js  # Media handling
│   │   └── commandController.js# Command execution
│   ├── routes/
│   │   ├── authRoutes.js       # /api/auth/*
│   │   ├── deviceRoutes.js     # /api/devices/*
│   │   ├── mediaRoutes.js      # /api/media/*
│   │   └── commandRoutes.js    # /api/commands/*
│   ├── middleware/
│   │   ├── auth.js             # JWT verification
│   │   ├── errorHandler.js     # Global error handling
│   │   └── validation.js       # Input validation
│   ├── services/
│   │   └── socketService.js    # Socket.IO event handlers
│   ├── utils/
│   │   └── jwtToken.js         # Token generation/verification
│   └── uploads/                # File storage directory
├── package.json
├── .env.example
└── .gitignore
```

### Mobile App Structure
```
mobile/
├── App.js                       # Root component
├── src/
│   ├── screens/
│   │   ├── LoginScreen.js      # Auth UI
│   │   ├── RegisterScreen.js   # Registration UI
│   │   ├── DashboardScreen.js  # Main dashboard
│   │   ├── GalleryScreen.js    # Gallery viewing
│   │   ├── CameraScreen.js     # Camera capture
│   │   ├── RecordingScreen.js  # Audio recording
│   │   └── SettingsScreen.js   # Settings & permissions
│   ├── components/             # Reusable components
│   ├── redux/
│   │   ├── reducers/
│   │   │   ├── authReducer.js
│   │   │   ├── deviceReducer.js
│   │   │   └── mediaReducer.js
│   │   ├── actions/
│   │   │   ├── authActions.js
│   │   │   └── deviceActions.js
│   │   └── store.js
│   ├── services/
│   │   ├── api.js              # Axios instance
│   │   └── socket.js           # Socket.IO setup
│   ├── utils/
│   │   ├── storage.js          # AsyncStorage utilities
│   │   └── permissions.js      # Permission requests
│   ├── constants/
│   │   └── index.js            # App constants
│   ├── hooks/                  # Custom React hooks
│   └── navigation/
│       ├── AuthNavigator.js    # Auth stack
│       └── AppNavigator.js     # Bottom tab navigation
├── package.json
└── .env.example
```

### Admin Panel Structure
```
admin-panel/
├── src/
│   ├── index.js               # React entry
│   ├── App.js                 # Main component
│   ├── pages/
│   │   ├── LoginPage.js       # Auth page
│   │   └── DashboardPage.js   # Main dashboard
│   ├── components/            # Reusable components
│   ├── redux/
│   │   ├── reducers/
│   │   │   ├── authReducer.js
│   │   │   ├── deviceReducer.js
│   │   │   └── mediaReducer.js
│   │   └── store.js
│   ├── services/
│   │   ├── api.js             # Axios instance
│   │   └── socket.js          # Socket.IO setup
│   ├── styles/
│   │   ├── index.css          # Global styles
│   │   ├── App.css            # App layout
│   │   ├── Auth.css           # Auth pages
│   │   └── Dashboard.css      # Dashboard styles
│   └── index.css
├── public/
│   └── index.html
├── package.json
└── .env.example
```

## Security Architecture

### Authentication Layer
```
┌─────────────────┐
│  User Credentials
│ (Email, Password)
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────────┐
│ Backend: authController.matchPassword() │
│ Uses bcryptjs.compare()                 │
└────────┬────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────┐
│ Generate JWT Token                      │
│ Secret: 32+ char random string          │
│ Expiry: 7 days                          │
└────────┬────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────┐
│ Return Token to Client                  │
│ Stored: AsyncStorage (mobile)           │
│         LocalStorage (web)              │
└────────┬────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────┐
│ All API Requests Include:               │
│ Header: Authorization: Bearer <token>   │
└────────┬────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────┐
│ Backend: auth middleware (protect)      │
│ jwt.verify(token)                       │
└────────┬────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────┐
│ ✓ Valid: Continue to controller         │
│ ✗ Invalid: Return 401 Unauthorized      │
└─────────────────────────────────────────┘
```

### Permission Flow
```
┌────────────────┐
│ User Accesses  │
│ Feature        │
└────────┬───────┘
         │
         ▼
┌──────────────────────────────────┐
│ Check Permission Status          │
│ Using react-native-permissions   │
└────────┬───────────────────────────┘
         │
    ┌────┴───────┐
    ▼            ▼
┌─────┐      ┌────────────────┐
│ OK  │      │ Need to Request│
└─────┘      └────────┬────────┘
    │                 │
    │                 ▼
    │         ┌──────────────────┐
    │         │ request() Prompt │
    │         │ User grants/denies
    │         └────────┬─────────┘
    │                  │
    │             ┌────┴────┐
    │             ▼         ▼
    │         ┌────────┐  ┌──────┐
    │         │ Granted│  │Denied│
    │         └────────┘  └──────┘
    │             │          │
    └─────────────┼──────────┘
                  │
                  ▼
         ┌──────────────────┐
         │ Show Notification│
         │ Execute Action   │
         └──────────────────┘
```

## Scalability Considerations

### Current Architecture
- Single server instance
- Direct database connection
- Local file storage
- Single Socket.IO connection

### For Scaling
1. **Load Balancing**: Nginx/HAProxy
2. **Database Replication**: MongoDB Replica Sets
3. **File Storage**: AWS S3 / Cloud Storage
4. **Socket.IO Adapter**: Redis adapter
5. **Caching**: Redis for session/data
6. **Message Queue**: Redis/RabbitMQ for async jobs

## Performance Metrics

### Expected Performance
- Auth Response: < 200ms
- API Response: < 300ms
- File Upload: Depends on network
- Real-time Event: < 100ms

### Optimization Points
- Database indexes on frequently queried fields
- Pagination for large result sets
- Image compression before upload
- Lazy loading in admin panel
- Code splitting in React app

---

This architecture is scalable and can handle thousands of concurrent users with proper infrastructure setup.
