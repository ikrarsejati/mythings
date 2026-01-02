# ThingFinder - Complete Setup Guide

This guide will walk you through setting up ThingFinder from scratch.

## Prerequisites

- Node.js 20 or higher
- npm or yarn
- A Supabase account (free tier)
- A Google AI account for Gemini API (free tier)

## Step 1: Clone and Install Dependencies

```bash
# Navigate to the project
cd thing-finder

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

## Step 2: Set Up Supabase

### 2.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in:
   - Name: `ThingFinder` (or your choice)
   - Database Password: (generate a strong password and save it)
   - Region: Choose closest to you
5. Click "Create new project"
6. Wait for the project to be provisioned (~2 minutes)

### 2.2 Get Your Supabase Credentials

1. In your Supabase project dashboard, go to **Settings > API**
2. Copy these values (you'll need them later):
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public** key (for frontend)
   - **service_role** key (for backend - keep this secret!)

### 2.3 Create the Database Schema

1. In Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy and paste the contents of `backend/supabase/schema.sql`
4. Click "Run" or press Ctrl+Enter
5. You should see "Success. No rows returned"

### 2.4 Create Storage Bucket

1. In Supabase dashboard, go to **Storage**
2. Click "New Bucket"
3. Name: `items`
4. Check "Public bucket" (so images are accessible)
5. Click "Create bucket"

## Step 3: Set Up Google Gemini AI

### 3.1 Get Your API Key

1. Go to [ai.google.dev](https://ai.google.dev)
2. Click "Get API key in Google AI Studio"
3. Sign in with your Google account
4. Click "Create API Key"
5. Choose "Create API key in new project" (or select existing)
6. Copy the API key (you'll need it in the next step)

**Note:** Google Gemini free tier includes:
- 60 requests per minute
- 1,500 requests per day
- Perfect for personal use!

## Step 4: Configure Environment Variables

### 4.1 Frontend Configuration

```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:3001
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_public_key_here
```

Replace with your actual Supabase values from Step 2.2.

### 4.2 Backend Configuration

```bash
cd ../backend
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=3001
NODE_ENV=development

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your_service_role_key_here

GEMINI_API_KEY=your_gemini_api_key_here
```

Replace with:
- Your Supabase URL and **service_role** key (from Step 2.2)
- Your Gemini API key (from Step 3.1)

## Step 5: Run the Application

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

You should see:
```
🚀 Server running on port 3001
📍 Health check: http://localhost:3001/health
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## Step 6: Test the Application

1. Open your browser to [http://localhost:5173](http://localhost:5173)
2. You should see the ThingFinder homepage
3. Click "Add Item" to test adding your first item
4. Try taking a photo or uploading one
5. Click "AI Recognize" to test the AI feature

## Troubleshooting

### Backend won't start

**Error: "Missing Supabase environment variables"**
- Check that your `backend/.env` file has `SUPABASE_URL` and `SUPABASE_SERVICE_KEY`
- Make sure there are no spaces around the `=` sign
- Ensure you're using the **service_role** key, not the anon key

**Error: "Cannot connect to Supabase"**
- Verify your Supabase project is active in the dashboard
- Check that the URL is correct (should start with `https://`)
- Make sure your service_role key is correct

### Frontend won't connect to backend

**Error: "Network Error" when adding items**
- Make sure backend is running on port 3001
- Check `VITE_API_URL` in `frontend/.env` is `http://localhost:3001`
- Verify CORS is enabled (it should be by default)

### AI recognition not working

**Error: "Gemini AI is not configured"**
- Check that `GEMINI_API_KEY` is set in `backend/.env`
- Verify your API key is valid at [ai.google.dev](https://ai.google.dev)
- Check you haven't exceeded the free tier limits

### Images not uploading

**Error: "Failed to upload image"**
- Verify the `items` bucket exists in Supabase Storage
- Check that the bucket is set to **public**
- Ensure you're using the correct Supabase credentials

### Database errors

**Error: "relation 'items' does not exist"**
- Make sure you ran the SQL schema from `backend/supabase/schema.sql`
- Check in Supabase dashboard > Database > Tables that `items` table exists

## Development Tips

### Viewing Database Records

1. Go to Supabase dashboard
2. Click **Table Editor**
3. Select `items` table
4. You'll see all your items here

### Viewing Uploaded Images

1. Go to Supabase dashboard
2. Click **Storage**
3. Click the `items` bucket
4. Navigate to `items/` folder
5. You'll see all uploaded photos

### Testing API Endpoints

Backend health check:
```bash
curl http://localhost:3001/health
```

Get all items:
```bash
curl http://localhost:3001/api/items
```

## Next Steps

Once everything is working locally:

1. **Add more items** to test the search functionality
2. **Test the mobile experience** by opening localhost:5173 on your phone (use your computer's IP address)
3. **Deploy the application** (see deployment guides below)

## Deployment Guides

See the main [README.md](README.md) for deployment instructions to:
- Vercel (frontend)
- Railway (backend)
- Both are free for personal use!

## Getting Help

If you're stuck:
1. Check the error message carefully
2. Review this guide step-by-step
3. Verify all environment variables are set correctly
4. Check that all services (Supabase, Gemini) are active
5. Look at the browser console and terminal logs for errors

Common fixes:
- Restart the backend/frontend
- Clear browser cache
- Double-check all API keys and URLs
- Ensure Node.js version is 20+
