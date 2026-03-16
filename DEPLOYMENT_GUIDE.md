# Nepal Secondary School Website - Deployment Guide

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Free & Easy)
**Best for: Quick deployment, automatic HTTPS, custom domains**

#### Steps:
1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Build the frontend**
   ```bash
   cd client
   npm run build
   ```

4. **Deploy**
   ```bash
   vercel --prod
   ```

5. **Backend Deployment** (See Option 3 for backend)

---

### Option 2: Netlify (Free & Easy)
**Best for: Static frontend, continuous deployment**

#### Steps:
1. **Build the frontend**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `client/build` folder
   - Or use Netlify CLI for advanced setup

---

### Option 3: Railway/Render (Full Stack - Recommended)
**Best for: Complete app with backend and database**

#### Railway Deployment:
1. **Create Railway Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Prepare for Production**
   ```bash
   # Create railway.toml
   touch railway.toml
   ```

3. **Add Railway Config** (railway.toml):
   ```toml
   [build]
   builder = "NIXPACKS"
   
   [deploy]
   startCommand = "npm start"
   healthcheckPath = "/api/public/school-info"
   healthcheckTimeout = 100
   restartPolicyType = "ON_FAILURE"
   restartPolicyMaxRetries = 10
   
   [[services]]
   name = "app"
   
   [[services.ports]]
   port = 5000
   ```

4. **Update package.json scripts**:
   ```json
   {
     "scripts": {
       "start": "node server.js",
       "build": "cd client && npm run build",
       "dev": "concurrently \"npm run server\" \"npm run client\""
     }
   }
   ```

5. **Deploy to Railway**
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login and deploy
   railway login
   railway init
   railway up
   railway deploy
   ```

---

### Option 4: DigitalOcean/VPS (Full Control)
**Best for: Complete control, custom configurations**

#### Steps:
1. **Get a VPS** (DigitalOcean, Linode, etc.)
2. **Install Node.js and MongoDB**
3. **Use PM2 for process management**
4. **Set up Nginx as reverse proxy**
5. **Configure SSL with Let's Encrypt**

---

## 📋 Pre-Deployment Checklist

### 1. Environment Variables
Create `.env.production` file:
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nepal_school
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### 2. Update API URLs
In `client/src/services/api.ts`:
```typescript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://your-domain.com/api';
```

### 3. Build Optimization
Update `client/package.json`:
```json
{
  "homepage": "https://your-domain.com",
  "scripts": {
    "build": "react-scripts build",
    "start": "serve -s build -l 3000"
  }
}
```

### 4. Security Updates
- Change default JWT secret
- Use environment variables for sensitive data
- Enable CORS for your domain only
- Set up proper authentication

---

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)
1. **Create MongoDB Atlas Account**
   - Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
   - Create free cluster

2. **Get Connection String**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nepal_school
   ```

3. **Whitelist IP Addresses**
   - Add 0.0.0.0/0 (for cloud deployment)
   - Add your server IP

---

## 🌐 Custom Domain Setup

### For Vercel/Netlify:
1. Go to domain settings
2. Add your custom domain
3. Update DNS records (they provide)

### For Railway/Render:
1. Buy domain from Namecheap, GoDaddy, etc.
2. Add CNAME record pointing to their domain
3. Configure SSL certificate

---

## 🔧 Production Build Commands

```bash
# Build frontend
cd client
npm run build

# Test production build locally
npm install -g serve
serve -s build -l 3000

# Start backend in production mode
cd ..
npm start
```

---

## 📱 Mobile Optimization

Your site is already mobile-responsive, but test:
- Google PageSpeed Insights
- Mobile-friendly test
- Real device testing

---

## 🚀 Quick Deployment (Vercel + MongoDB Atlas)

### Step 1: Setup MongoDB Atlas
1. Create free account at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create cluster (free tier)
3. Get connection string
4. Create `.env` file with your connection string

### Step 2: Deploy Frontend to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Build and deploy
cd client
npm run build
vercel --prod
```

### Step 3: Deploy Backend to Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Deploy
railway login
railway init
railway up
```

### Step 4: Connect Frontend to Backend
1. Update `client/src/services/api.ts` with your Railway URL
2. Redeploy frontend
3. Test everything works!

---

## 💰 Cost Breakdown

### Free Options:
- **Vercel**: Free tier (100GB bandwidth)
- **MongoDB Atlas**: Free tier (512MB storage)
- **Railway**: $5/month (or use Render free tier)

### Total Cost: ~$5-10/month for full production setup

---

## 🆘 Troubleshooting

### Common Issues:
1. **CORS Errors**: Update backend CORS settings
2. **Database Connection**: Check MongoDB URI and IP whitelist
3. **Build Failures**: Check environment variables
4. **Image Uploads**: Ensure uploads folder is persistent

### Debug Commands:
```bash
# Check logs
vercel logs
railway logs

# Test API
curl https://your-domain.com/api/public/school-info
```

---

## 📞 Support

For deployment issues:
1. Check platform documentation
2. Review error logs
3. Test locally first
4. Use community forums

---

## 🎯 Recommended Path

**For Beginners**: Vercel (frontend) + MongoDB Atlas (database)
**For Full Control**: Railway (backend) + Vercel (frontend)
**For Enterprise**: DigitalOcean VPS + custom setup

Choose based on your budget and technical comfort level!
