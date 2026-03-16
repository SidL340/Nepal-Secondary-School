# MongoDB Atlas Setup Guide

## 📋 Step-by-Step Instructions

### 1. Create MongoDB Atlas Account
1. Go to [https://mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Click "Try Free" or "Sign Up"
3. Sign up with Google/GitHub or email

### 2. Create Cluster
1. After signup, you'll see "Create a Cluster" page
2. Choose **M0 Sandbox** (FREE tier)
3. Select a cloud provider and region (closest to Nepal)
4. Click "Create Cluster"

### 3. Create Database User
1. While cluster is creating, go to "Database Access" (left sidebar)
2. Click "Add New Database User"
3. Fill in:
   - **Username**: `nepal_school_admin`
   - **Password**: Generate strong password (save it!)
4. Click "Add User"

### 4. Whititelist IP Address
1. Go to "Network Access" (left sidebar)
2. Click "Add IP Address"
3. Choose **Allow Access from Anywhere** (0.0.0.0/0)
4. Click "Confirm"

### 5. Get Connection String
1. Go back to main dashboard
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your actual password

### 6. Update Environment Variables
Replace in your `.env.production` file:
```env
MONGODB_URI=mongodb+srv://nepal_school_admin:YOUR_PASSWORD@cluster.mongodb.net/nepal_school
```

## ✅ Your Connection String Format:
```
mongodb+srv://nepal_school_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/nepal_school
```

## 📞 Next Step:
Once you have your MongoDB connection string, let me know and we'll deploy to Vercel!
