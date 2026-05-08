# Deployment Guide

Production deployment guide for Remote Device Control application.

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] No console errors/warnings
- [ ] Environment variables configured
- [ ] Database backups created
- [ ] SSL certificates obtained
- [ ] Security audit completed
- [ ] Performance optimized
- [ ] Error logging configured

## Backend Deployment

### Option 1: Using PM2

PM2 is a production process manager for Node.js.

#### Install PM2 Globally
```bash
npm install -g pm2
```

#### Start Application
```bash
cd d:\appp\backend

# Start with config
pm2 start server.js --name "remote-device-api"

# Or with config file
pm2 start ecosystem.config.js
```

#### Create Ecosystem Config File
Create `ecosystem.config.js`:

```javascript
module.exports = {
  apps: [
    {
      name: 'remote-device-api',
      script: './server.js',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 5000
      },
      error_file: './logs/error.log',
      out_file: './logs/out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      watch: false,
      ignore_watch: ['node_modules', 'uploads'],
      max_memory_restart: '500M'
    }
  ]
};
```

#### Useful PM2 Commands
```bash
# List processes
pm2 list

# View logs
pm2 logs remote-device-api

# Monitor
pm2 monit

# Restart
pm2 restart remote-device-api

# Stop
pm2 stop remote-device-api

# Delete
pm2 delete remote-device-api

# Startup on system boot
pm2 startup
pm2 save
```

### Option 2: Docker Deployment

#### Create Dockerfile

```dockerfile
FROM node:16-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy app files
COPY . .

# Create uploads directory
RUN mkdir -p uploads

# Expose port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:5000/api/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Start application
CMD ["node", "server.js"]
```

#### Create Docker Compose File

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:5.0
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db
    environment:
      MONGO_INITDB_DATABASE: remote-device

  api:
    build: ./backend
    ports:
      - "5000:5000"
    depends_on:
      - mongodb
    environment:
      MONGODB_URI: mongodb://mongodb:27017/remote-device
      JWT_SECRET: ${JWT_SECRET}
      NODE_ENV: production
    volumes:
      - ./backend/uploads:/app/uploads
    restart: unless-stopped

volumes:
  mongodb_data:
```

#### Build and Run
```bash
docker-compose up -d
```

### Option 3: Cloud Deployment (Heroku)

#### Install Heroku CLI
```bash
npm install -g heroku
```

#### Login to Heroku
```bash
heroku login
```

#### Create Heroku App
```bash
cd d:\appp\backend
heroku create your-app-name
```

#### Add MongoDB Atlas
```bash
# Create MongoDB Atlas cluster
# Get connection string

heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret_key
```

#### Deploy
```bash
git push heroku main
```

## Admin Panel Deployment

### Option 1: Vercel (Recommended)

#### Install Vercel CLI
```bash
npm install -g vercel
```

#### Deploy
```bash
cd d:\appp\admin-panel

# Install dependencies
npm install

# Build
npm run build

# Deploy
vercel
```

#### Environment Variables in Vercel

1. Go to Vercel Dashboard
2. Select project
3. Settings > Environment Variables
4. Add:
   - `REACT_APP_API_URL=https://your-api-domain.com/api`
   - `REACT_APP_SOCKET_URL=https://your-api-domain.com`

### Option 2: Netlify

#### Install Netlify CLI
```bash
npm install -g netlify-cli
```

#### Deploy
```bash
cd d:\appp\admin-panel

npm run build

netlify deploy --prod --dir=build
```

### Option 3: Self-Hosted (Nginx)

#### Build App
```bash
cd d:\appp\admin-panel
npm run build
```

#### Configure Nginx
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        root /var/www/remote-device-admin;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000/api;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Mobile App Deployment

### Build Release APK

```bash
cd d:\appp\mobile

# Build release APK
npm run build

# APK location:
# d:\appp\mobile\android\app\build\outputs\apk\release\app-release.apk
```

### Sign APK

```bash
cd d:\appp\mobile\android\app

# Create keystore
keytool -genkey -v -keystore release.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias my-key

# Sign APK (use jarsigner or gradle)
jarsigner -verbose -sigalg SHA256withRSA -digestalg SHA-256 \
  -keystore release.keystore \
  build/outputs/apk/release/app-release-unsigned.apk \
  my-key
```

### Release to Play Store

1. Create Google Play Developer Account
2. Create new app
3. Upload signed APK
4. Fill app details, screenshots, description
5. Submit for review

## Security Considerations

### Backend Security

1. **HTTPS Only**
   ```bash
   # Use SSL certificates
   const https = require('https');
   const fs = require('fs');
   
   const options = {
     key: fs.readFileSync('path/to/key.pem'),
     cert: fs.readFileSync('path/to/cert.pem')
   };
   
   https.createServer(options, app).listen(443);
   ```

2. **Environment Variables**
   - Never commit `.env` to version control
   - Use `.env.example` for template
   - Rotate secrets regularly

3. **Database Security**
   - Enable MongoDB authentication
   - Use connection string with credentials
   - Enable encryption at rest
   - Regular backups

4. **Rate Limiting**
   - Already implemented
   - Adjust limits based on usage

5. **CORS Configuration**
   ```javascript
   // Only allow trusted domains
   cors({
     origin: ['https://youradmin.com', 'https://app.yourdomain.com'],
     credentials: true
   })
   ```

### API Security

1. **Input Validation**
   - Express validator configured
   - Sanitize inputs
   - Validate file types

2. **JWT Security**
   - Use strong secret (min 32 chars)
   - Short expiration (7d)
   - Refresh token implementation

3. **Password Security**
   - Bcrypt hashing (salt rounds: 10)
   - Minimum 6 characters (enforce on client)
   - Never store plain text

## Monitoring & Logging

### Application Monitoring

```bash
# PM2 Plus for monitoring
pm2 plus
```

### Log Aggregation

```javascript
// Winston logger setup
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### Error Tracking

```bash
# Sentry setup
npm install @sentry/node
```

```javascript
const Sentry = require("@sentry/node");

Sentry.init({ dsn: "your-sentry-dsn" });
app.use(Sentry.Handlers.errorHandler());
```

## Backup Strategy

### Database Backups

```bash
# Monthly full backup
mongodump --uri "mongodb://connection-string" --out ./backups/$(date +%Y-%m-%d)

# Automate with cron
0 2 * * * mongodump --uri "mongodb://..." --out ./backups/$(date +\%Y-\%m-\%d)
```

### File Backups

```bash
# Backup uploads directory
tar -czf uploads-backup-$(date +%Y-%m-%d).tar.gz ./uploads/

# Upload to cloud storage
aws s3 cp uploads-backup-*.tar.gz s3://your-bucket/backups/
```

## Performance Optimization

### Backend

1. **Database Indexing**
   ```javascript
   // Already configured in models
   mediaSchema.index({ userId: 1, createdAt: -1 });
   ```

2. **Caching**
   ```bash
   npm install redis
   ```

3. **Compression**
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

### Admin Panel

1. **Code Splitting**
   ```javascript
   // React.lazy for route-based splitting
   const Dashboard = React.lazy(() => import('./pages/DashboardPage'));
   ```

2. **Image Optimization**
   - Use WebP format
   - Lazy load images
   - Compress before upload

### Mobile

1. **APK Size Optimization**
   - Remove unused dependencies
   - Enable ProGuard
   - Use Vector drawables

## Scaling

### Horizontal Scaling

```bash
# Use load balancer (Nginx)
upstream api_backend {
    server localhost:5000;
    server localhost:5001;
    server localhost:5002;
}

server {
    location /api {
        proxy_pass http://api_backend;
    }
}
```

### Database Scaling

- Use MongoDB Sharding
- Implement read replicas
- Archive old data

## Rollback Plan

```bash
# Keep previous versions
git tag -a v1.0.0 -m "Production Release"

# Quick rollback
git checkout v1.0.0-previous
npm install
pm2 restart remote-device-api
```

## Post-Deployment

1. Verify all services running
2. Test login flow
3. Check API endpoints
4. Monitor error logs
5. Test mobile app connection
6. Verify file uploads
7. Test real-time features

## Maintenance

### Weekly
- Check error logs
- Monitor disk usage
- Verify backups

### Monthly
- Update dependencies
- Security patches
- Performance review
- Database optimization

### Quarterly
- Security audit
- Load testing
- Disaster recovery drill

## Support & Troubleshooting

### Common Production Issues

1. **High Memory Usage**
   - Analyze heap dumps
   - Optimize queries
   - Clear old data

2. **Slow API Response**
   - Check database indexes
   - Review slow query logs
   - Enable caching

3. **Socket.IO Disconnections**
   - Check network stability
   - Review firewall rules
   - Increase timeout values

---

For additional help, refer to specific service documentation:
- [Node.js Deployment](https://nodejs.org/en/docs/guides/nodejs-docker-webapp/)
- [MongoDB Atlas](https://docs.atlas.mongodb.com/)
- [Vercel Deployment](https://vercel.com/docs)
