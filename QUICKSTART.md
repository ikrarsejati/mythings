# Quick Start Guide

Get ThingFinder running in 10 minutes!

## Prerequisites

- Node.js 20+ installed
- A Supabase account (sign up at [supabase.com](https://supabase.com))
- A Google AI account (sign up at [ai.google.dev](https://ai.google.dev))

## 1. Install Dependencies (2 minutes)

```bash
cd thing-finder

# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

## 2. Set Up Supabase (3 minutes)

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run `backend/supabase/schema.sql`
3. Go to **Storage** and create a public bucket named `items`
4. Go to **Settings > API** and copy:
   - Project URL
   - `anon` key (for frontend)
   - `service_role` key (for backend)

## 3. Get Google Gemini API Key (1 minute)

1. Go to [ai.google.dev](https://ai.google.dev)
2. Click "Get API Key"
3. Copy your API key

## 4. Configure Environment (2 minutes)

**Frontend** (`frontend/.env`):
```bash
cp frontend/.env.example frontend/.env
# Edit frontend/.env with your Supabase URL and anon key
```

**Backend** (`backend/.env`):
```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your Supabase credentials and Gemini API key
```

## 5. Run the App (1 minute)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## 6. Open Browser

Visit [http://localhost:5173](http://localhost:5173)

## What You Can Do

✅ Add items with photos (camera or upload)
✅ AI-powered image recognition
✅ Search all your items
✅ Organize by location and category
✅ View item details
✅ Delete items

## Need Help?

- **Detailed setup:** See [SETUP.md](SETUP.md)
- **Deployment:** See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Troubleshooting:** Check the SETUP.md troubleshooting section

## Next Steps

1. Add your first item
2. Test AI recognition
3. Try searching
4. Deploy to production (see [DEPLOYMENT.md](DEPLOYMENT.md))

Enjoy ThingFinder! 🎉
