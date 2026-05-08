# API Documentation

Complete API reference for Remote Device Control Backend

## Base URL

```
http://localhost:5000/api
```

## Authentication

All protected endpoints require JWT token in Authorization header:

```
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": {},
  "message": "Success message"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message"
}
```

## Endpoints

### Authentication

#### Register User
```
POST /auth/register

Body:
{
  "username": "string",
  "email": "string",
  "password": "string"
}

Response:
{
  "success": true,
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "username": "string",
    "email": "string"
  }
}
```

#### Login
```
POST /auth/login

Body:
{
  "email": "string",
  "password": "string"
}

Response:
{
  "success": true,
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "username": "string",
    "email": "string"
  }
}
```

#### Get Current User
```
GET /auth/me
Headers: Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "id": "user_id",
    "username": "string",
    "email": "string"
  }
}
```

### Devices

#### Register Device
```
POST /devices/register
Headers: Authorization: Bearer <token>

Body:
{
  "deviceId": "uuid",
  "deviceName": "string",
  "model": "string",
  "osVersion": "string",
  "appVersion": "string"
}

Response:
{
  "success": true,
  "device": { device_object }
}
```

#### Get All Devices
```
GET /devices
Headers: Authorization: Bearer <token>

Response:
{
  "success": true,
  "count": number,
  "devices": [ device_objects ]
}
```

#### Get Single Device
```
GET /devices/:deviceId
Headers: Authorization: Bearer <token>

Response:
{
  "success": true,
  "device": { device_object }
}
```

#### Update Device Permissions
```
PATCH /devices/:deviceId/permissions
Headers: Authorization: Bearer <token>

Body:
{
  "permissions": {
    "camera": boolean,
    "microphone": boolean,
    "gallery": boolean,
    "location": boolean
  }
}

Response:
{
  "success": true,
  "device": { device_object }
}
```

#### Update Device Status
```
PATCH /devices/:deviceId/status
Headers: Authorization: Bearer <token>

Body:
{
  "isOnline": boolean
}

Response:
{
  "success": true,
  "device": { device_object }
}
```

### Media

#### Upload Media
```
POST /media/upload
Headers: Authorization: Bearer <token>
Content-Type: multipart/form-data

FormData:
{
  "media": File,
  "type": "image|video|audio",
  "mediaType": "gallery|camera|recording",
  "deviceId": "string",
  "metadata": JSON string with { timestamp, source, etc }
}

Response:
{
  "success": true,
  "media": { media_object }
}
```

#### Get Device Media
```
GET /media/device/:deviceId?type=&mediaType=&skip=0&limit=20
Headers: Authorization: Bearer <token>

Query Parameters:
- type: "image|video|audio" (optional)
- mediaType: "gallery|camera|recording" (optional)
- skip: number (default: 0)
- limit: number (default: 20)

Response:
{
  "success": true,
  "count": number,
  "total": number,
  "media": [ media_objects ]
}
```

#### Delete Media
```
DELETE /media/:mediaId
Headers: Authorization: Bearer <token>

Response:
{
  "success": true,
  "message": "Media deleted successfully"
}
```

#### Get Media Statistics
```
GET /media/stats/:deviceId
Headers: Authorization: Bearer <token>

Response:
{
  "success": true,
  "stats": [
    {
      "_id": "gallery|camera|recording",
      "count": number,
      "totalSize": number
    }
  ]
}
```

### Commands

#### Create Command
```
POST /commands
Headers: Authorization: Bearer <token>

Body:
{
  "command": "capture_photo|start_recording|stop_recording|sync_gallery",
  "deviceId": "string"
}

Response:
{
  "success": true,
  "commandLog": { command_object }
}
```

#### Get Device Commands
```
GET /commands/:deviceId
Headers: Authorization: Bearer <token>

Response:
{
  "success": true,
  "count": number,
  "commands": [ command_objects ]
}
```

#### Update Command Status
```
PATCH /commands/:commandId
Headers: Authorization: Bearer <token>

Body:
{
  "status": "pending|executed|failed",
  "result": "string" (optional)
}

Response:
{
  "success": true,
  "commandLog": { command_object }
}
```

### Health Check

```
GET /api/health

Response:
{
  "success": true,
  "message": "Server is running"
}
```

## Socket.IO Events

### Client to Server

#### Device Registration
```
socket.emit('device:register', {
  userId: "user_id",
  deviceId: "device_id"
})
```

#### Command Executed
```
socket.emit('command:executed', {
  userId: "user_id",
  commandId: "command_id",
  status: "executed|failed",
  result: "result_string"
})
```

#### Media Uploaded
```
socket.emit('media:uploaded', {
  userId: "user_id",
  media: { media_object }
})
```

### Server to Client

#### Device Status Changed
```
socket.on('device:status', {
  deviceId: "device_id",
  isOnline: boolean
})
```

#### Command Received
```
socket.on('command:received', {
  command: "command_type"
})
```

#### Camera Capture Request
```
socket.on('camera:capture', {
  type: "front|back"
})
```

#### Recording Events
```
socket.on('recording:begin')
socket.on('recording:finish')
```

## Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Bad Request | Invalid parameters |
| 401 | Unauthorized | Missing or invalid token |
| 403 | Forbidden | No permission |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Duplicate entry (username/email) |
| 500 | Server Error | Internal error |

## Rate Limiting

- Window: 15 minutes
- Max requests: 100 per window
- Headers returned:
  - `X-RateLimit-Limit`: Total requests allowed
  - `X-RateLimit-Remaining`: Remaining requests
  - `X-RateLimit-Reset`: Unix timestamp of reset time

## Pagination

Default: `skip: 0, limit: 20`

Example:
```
GET /media/device/deviceId?skip=0&limit=50
```

## File Upload Limits

- Max file size: 50MB
- Supported types:
  - Images: jpeg, png, gif, webp
  - Audio: mp3, wav
  - Video: mp4

## Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Register Device
```bash
curl -X POST http://localhost:5000/api/devices/register \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "deviceId":"uuid",
    "deviceName":"My Phone",
    "model":"Pixel 6",
    "osVersion":"12",
    "appVersion":"1.0.0"
  }'
```

## Database Models

See README.md for complete database schema documentation.
