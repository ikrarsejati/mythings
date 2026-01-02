# ThingFinder - Smart Inventory Management

Never lose track of your belongings again. ThingFinder helps you remember where everything is with AI-powered search and organization.

## Features

- 📸 Photo-based item cataloging
- 🔍 Smart search across all items
- 🏠 Location-based organization
- 🤖 AI-powered image recognition
- 📱 Progressive Web App (works on all devices)
- 💾 Offline-first capability

## Tech Stack

### Frontend
- React 18 + Vite
- TypeScript
- TailwindCSS
- React Query
- PWA support

### Backend
- Node.js + Express
- TypeScript
- Supabase (PostgreSQL + Storage)
- Google Gemini AI

## Free Tier Services

- **Vercel**: Frontend hosting
- **Railway/Render**: Backend hosting
- **Supabase**: Database (500MB) + Storage (1GB)
- **Google Gemini**: AI features (60 req/min free)

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn
- Supabase account (free)
- Google AI API key (free tier)

### Setup

1. **Clone and install dependencies**
```bash
cd thing-finder

# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

2. **Set up Supabase**
   - Go to https://supabase.com
   - Create a new project
   - Get your project URL and anon key from Settings > API
   - Run the database migration (see backend/supabase/schema.sql)

3. **Set up Google Gemini AI**
   - Go to https://ai.google.dev
   - Get your free API key
   - Add to backend `.env` file

4. **Configure environment variables**

Frontend `.env`:
```
VITE_API_URL=http://localhost:3001
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Backend `.env`:
```
PORT=3001
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_supabase_service_key
GEMINI_API_KEY=your_gemini_api_key
NODE_ENV=development
```

5. **Run the application**

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Visit http://localhost:5173

## Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel
```

### Backend (Railway)
1. Push to GitHub
2. Connect Railway to your repo
3. Add environment variables
4. Deploy automatically

## Project Structure

```
thing-finder/
├── frontend/           # React PWA
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── hooks/
│   └── package.json
├── backend/           # Express API
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   └── services/
│   └── package.json
└── README.md
```

## Roadmap

### Phase 1 (Current - MVP)
- ✅ Basic item CRUD
- ✅ Photo upload
- ✅ Search functionality
- ✅ AI image recognition

### Phase 2 (Next)
- Duplicate detection
- Smart location suggestions
- Receipt scanning (OCR)
- Advanced analytics

### Phase 3 (Future)
- Voice assistant (Jarvis mode)
- Shared inventories
- Mobile app version
- Barcode scanning

## License

MIT - Build whatever you want with this!
