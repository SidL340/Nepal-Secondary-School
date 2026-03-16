#!/bin/bash

# Nepal Secondary School - Quick Deployment Script

echo "🚀 Starting deployment process..."

# Step 1: Build frontend
echo "📦 Building frontend..."
cd client
npm run build

# Step 2: Check if build was successful
if [ -d "build" ]; then
    echo "✅ Frontend build successful!"
else
    echo "❌ Frontend build failed!"
    exit 1
fi

# Step 3: Deploy to Vercel (if Vercel CLI is installed)
if command -v vercel &> /dev/null; then
    echo "🌐 Deploying to Vercel..."
    vercel --prod
else
    echo "⚠️  Vercel CLI not found. Please install with: npm i -g vercel"
    echo "📁 Your build files are ready in client/build/"
fi

# Step 4: Deploy backend to Railway (if Railway CLI is installed)
if command -v railway &> /dev/null; then
    echo "🚂 Deploying backend to Railway..."
    cd ..
    railway deploy
else
    echo "⚠️  Railway CLI not found. Please install with: npm i -g @railway/cli"
fi

echo "🎉 Deployment process completed!"
echo "📋 Next steps:"
echo "1. Set up MongoDB Atlas database"
echo "2. Update environment variables"
echo "3. Configure custom domain (optional)"
echo "4. Test your deployed application"
