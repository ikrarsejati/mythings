# ThingFinder - System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         USER DEVICE                         │
│  ┌───────────────────────────────────────────────────────┐ │
│  │              React PWA (Frontend)                     │ │
│  │  - Camera capture                                     │ │
│  │  - Photo upload                                       │ │
│  │  - Search interface                                   │ │
│  │  - Offline support                                    │ │
│  └───────────────────────────────────────────────────────┘ │
└───────────────────────┬─────────────────────────────────────┘
                        │ HTTPS
                        │
┌───────────────────────▼─────────────────────────────────────┐
│                   VERCEL CDN (Free)                         │
│  - Static hosting                                           │
│  - Auto HTTPS                                               │
│  - Global CDN                                               │
│  - Auto deployments from GitHub                             │
└───────────────────────┬─────────────────────────────────────┘
                        │ API Calls
                        │
┌───────────────────────▼─────────────────────────────────────┐
│              EXPRESS API (Backend)                          │
│              Railway ($5 credit/month)                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Routes Layer                                         │  │
│  │  • GET  /api/items           (list/search)          │  │
│  │  • POST /api/items           (create)               │  │
│  │  • GET  /api/items/:id       (get one)              │  │
│  │  • PUT  /api/items/:id       (update)               │  │
│  │  • DEL  /api/items/:id       (delete)               │  │
│  │  • POST /api/items/recognize (AI image recognition) │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Services Layer                                       │  │
│  │  • Storage Service  → Upload/delete images          │  │
│  │  • AI Service       → Gemini image recognition      │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────┬────────────────────────────────┬───────────────┘
             │                                │
             │ Database Ops                   │ AI API Calls
             │                                │
┌────────────▼───────────────┐  ┌────────────▼──────────────┐
│  SUPABASE (Free Tier)      │  │  GOOGLE GEMINI (Free)     │
│  ┌──────────────────────┐  │  │  ┌─────────────────────┐  │
│  │ PostgreSQL Database  │  │  │  │ Gemini 1.5 Flash    │  │
│  │  • items table       │  │  │  │  • Image analysis   │  │
│  │  • Full-text search  │  │  │  │  • Object detection │  │
│  │  • 500MB free        │  │  │  │  • Category suggest │  │
│  └──────────────────────┘  │  │  │  • 60 req/min free  │  │
│  ┌──────────────────────┐  │  │  └─────────────────────┘  │
│  │ Storage Bucket       │  │  └───────────────────────────┘
│  │  • Item photos       │  │
│  │  • 1GB free          │  │
│  │  • Public access     │  │
│  └──────────────────────┘  │
└────────────────────────────┘
```

## Data Flow

### 1. Adding an Item with AI Recognition

```
User (Browser)
    │
    │ 1. Take/upload photo
    ▼
React Component (CameraCapture)
    │
    │ 2. Capture image as File
    ▼
AddItemPage
    │
    │ 3. Click "AI Recognize"
    ▼
API Client (services/api.ts)
    │
    │ 4. POST /api/items/recognize
    │    FormData { photo: File }
    ▼
Express Server (routes/items.ts)
    │
    │ 5. Multer middleware → File to Buffer
    ▼
AI Service (services/ai.ts)
    │
    │ 6. Call Gemini API
    │    - Convert buffer to base64
    │    - Send to Gemini Vision
    ▼
Google Gemini API
    │
    │ 7. Analyze image
    │    Return { name, category, confidence }
    ▼
Express Server
    │
    │ 8. Return AI result
    ▼
React Component
    │
    │ 9. Auto-fill form with AI suggestions
    ▼
User reviews/edits
    │
    │ 10. Click "Add Item"
    ▼
API Client
    │
    │ 11. POST /api/items
    │     FormData { name, category, location, photo }
    ▼
Express Server
    │
    ├─ 12a. Upload photo to Supabase Storage
    │        └─> Get public URL
    │
    └─ 12b. Insert record to PostgreSQL
             └─> Return created item
    ▼
React Query Cache
    │
    │ 13. Invalidate & refetch items list
    ▼
HomePage updates automatically
```

### 2. Searching for Items

```
User types in search box
    │
    │ Debounced (300ms)
    ▼
useItems hook (React Query)
    │
    │ GET /api/items?search=query
    ▼
Express Server
    │
    │ Query PostgreSQL with OR clause:
    │  name ILIKE %query%
    │  OR description ILIKE %query%
    │  OR category ILIKE %query%
    │  OR location ILIKE %query%
    ▼
PostgreSQL Full-Text Search
    │
    │ Return matching items
    ▼
React Query Cache
    │
    │ Update cached data
    ▼
HomePage renders results
```

### 3. Offline Support (PWA)

```
User opens app (no internet)
    │
    ▼
Service Worker intercepts requests
    │
    ├─ Static assets (JS, CSS, HTML)
    │   └─> Serve from cache
    │
    ├─ API requests
    │   └─> Queue in IndexedDB
    │       Wait for reconnection
    │
    └─ Images
        └─> Serve cached versions
            Or show placeholder
    ▼
App works offline!
    │
    │ Internet reconnects
    ▼
Service Worker
    │
    │ Sync queued requests
    │ Update cache
    ▼
App fully synced
```

## Component Hierarchy

### Frontend

```
App (BrowserRouter)
 │
 ├─ Layout
 │   ├─ Header (Navigation)
 │   ├─ <Outlet> (Current page)
 │   └─ Footer
 │
 ├─ HomePage
 │   ├─ Search input
 │   ├─ Stats display
 │   └─ ItemCard (multiple)
 │       └─ Link to ItemDetailPage
 │
 ├─ AddItemPage
 │   ├─ CameraCapture
 │   │   ├─ Video stream
 │   │   └─ Capture button
 │   ├─ Photo preview
 │   ├─ AI Recognize button
 │   └─ Form (name, description, category, location)
 │
 └─ ItemDetailPage
     ├─ Photo display
     ├─ Item details
     └─ Delete button
```

## State Management

### React Query Cache Structure

```
QueryClient
 │
 ├─ ['items']                    → All items list
 ├─ ['items', 'search-query']    → Filtered items
 └─ ['items', 'item-id']         → Single item details

Mutations:
 ├─ createItem  → Invalidates ['items']
 ├─ updateItem  → Invalidates ['items']
 └─ deleteItem  → Invalidates ['items']
```

### Component State (Local)

```
HomePage
 ├─ searchQuery (controlled input)
 └─ debouncedSearch (triggers API call)

AddItemPage
 ├─ formData { name, description, category, location }
 ├─ photo (File | null)
 ├─ photoPreview (URL | null)
 └─ showCamera (boolean)

CameraCapture
 ├─ stream (MediaStream | null)
 └─ isStreaming (boolean)
```

## Database Schema (PostgreSQL)

```sql
Table: items
┌─────────────┬──────────────┬──────────────┬─────────────┐
│ Column      │ Type         │ Nullable     │ Default     │
├─────────────┼──────────────┼──────────────┼─────────────┤
│ id          │ UUID         │ NOT NULL     │ generated   │ PK
│ name        │ TEXT         │ NOT NULL     │             │
│ description │ TEXT         │ NULL         │             │
│ category    │ TEXT         │ NULL         │             │
│ location    │ TEXT         │ NULL         │             │
│ photo_url   │ TEXT         │ NULL         │             │
│ created_at  │ TIMESTAMPTZ  │ NOT NULL     │ NOW()       │
│ updated_at  │ TIMESTAMPTZ  │ NOT NULL     │ NOW()       │
└─────────────┴──────────────┴──────────────┴─────────────┘

Indexes:
 • idx_items_name        (name)
 • idx_items_category    (category)
 • idx_items_location    (location)
 • idx_items_created_at  (created_at DESC)
 • idx_items_search      (GIN full-text search)
```

## API Request/Response Examples

### Create Item

**Request:**
```http
POST /api/items
Content-Type: multipart/form-data

FormData:
  name: "Wireless Mouse"
  description: "Logitech MX Master 3"
  category: "Electronics"
  location: "Office Desk"
  photo: [Binary File]
```

**Response:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Wireless Mouse",
  "description": "Logitech MX Master 3",
  "category": "Electronics",
  "location": "Office Desk",
  "photo_url": "https://xxx.supabase.co/storage/v1/object/public/items/items/abc123.jpg",
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
```

### AI Recognition

**Request:**
```http
POST /api/items/recognize
Content-Type: multipart/form-data

FormData:
  photo: [Binary File]
```

**Response:**
```json
{
  "suggestedName": "Wireless Mouse",
  "suggestedCategory": "Electronics",
  "confidence": 0.95
}
```

### Search Items

**Request:**
```http
GET /api/items?search=mouse
```

**Response:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Wireless Mouse",
    "description": "Logitech MX Master 3",
    "category": "Electronics",
    "location": "Office Desk",
    "photo_url": "https://...",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
]
```

## Security Considerations

### Current Implementation (MVP)

```
Frontend (Public)
 ├─ Supabase anon key (read-only access)
 └─ API URL (public endpoint)

Backend (Protected)
 ├─ Supabase service_role key (full access)
 ├─ Gemini API key
 └─ CORS enabled for frontend domain

Database
 ├─ RLS disabled (for simplicity in MVP)
 └─ Public bucket for images
```

### Production Security (Phase 4)

```
Frontend
 ├─ Add authentication (Supabase Auth)
 └─ User sessions

Backend
 ├─ JWT verification
 ├─ Rate limiting
 └─ Input validation

Database
 ├─ Enable RLS (Row Level Security)
 ├─ User-specific policies
 └─ Private bucket with signed URLs
```

## Deployment Architecture

```
GitHub Repository
    │
    │ Push to main branch
    │
    ├──────────────────┬──────────────────┐
    │                  │                  │
    ▼                  ▼                  ▼
Vercel            Railway           Supabase
(Frontend)        (Backend)         (Database)
    │                  │                  │
    │ Build            │ Build            │ Migrations
    │ Deploy           │ Deploy           │ (Manual)
    ▼                  ▼                  ▼
  Static            Docker            PostgreSQL
  Assets            Container         + Storage
    │                  │                  │
    └────────┬─────────┴──────────────────┘
             │
             │ Runtime
             ▼
         USER BROWSER
```

## Performance Optimizations

### Frontend

```
Code Splitting
 ├─ Route-based (React Router)
 ├─ Component lazy loading
 └─ Dynamic imports

Caching
 ├─ React Query (5 min stale time)
 ├─ Service Worker (static assets)
 └─ Browser cache (images)

Image Optimization
 ├─ Supabase automatic resizing
 ├─ WebP format support
 └─ Lazy loading (coming in Phase 2)
```

### Backend

```
Query Optimization
 ├─ Database indexes
 ├─ LIMIT queries
 └─ Connection pooling (Supabase)

Caching Strategy (Future)
 ├─ Redis for frequent queries
 ├─ CDN for images
 └─ API response caching
```

## Monitoring & Debugging

### Development

```
Frontend Logs
 ├─ Browser DevTools Console
 ├─ React Query DevTools
 └─ Network tab (API calls)

Backend Logs
 ├─ Terminal output (npm run dev)
 ├─ Error stack traces
 └─ API request logs
```

### Production

```
Frontend
 ├─ Vercel Analytics (built-in)
 ├─ Browser console (users can report)
 └─ Error tracking (add Sentry in Phase 4)

Backend
 ├─ Railway logs dashboard
 ├─ Error tracking (add Sentry in Phase 4)
 └─ Uptime monitoring (UptimeRobot free tier)

Database
 ├─ Supabase dashboard metrics
 ├─ Query performance
 └─ Storage usage
```

## Scalability Path

### Current (MVP)
- **Users:** 1 (you)
- **Items:** 1,000
- **Requests:** 50/day
- **Cost:** $0/month

### Phase 2 (Personal + Friends)
- **Users:** 10-20
- **Items:** 10,000
- **Requests:** 500/day
- **Changes:** None needed
- **Cost:** $0/month

### Phase 3 (Beta Launch)
- **Users:** 100
- **Items:** 100,000
- **Requests:** 5,000/day
- **Changes:**
  - Add Redis caching
  - Optimize queries
  - CDN for images
- **Cost:** $10-20/month

### Phase 4 (Commercial)
- **Users:** 1,000+
- **Items:** 1,000,000+
- **Requests:** 50,000+/day
- **Changes:**
  - Scale backend (Railway Pro)
  - Upgrade Supabase
  - Add load balancer
  - Implement rate limiting
- **Cost:** $100-200/month

### Phase 5 (Scale)
- **Users:** 10,000+
- **Items:** 10,000,000+
- **Requests:** 500,000+/day
- **Changes:**
  - Kubernetes cluster
  - Database read replicas
  - Multiple regions
  - Dedicated AI inference
- **Cost:** $1,000+/month

## Technology Alternatives Considered

| Component | Chosen | Alternative | Why Not? |
|-----------|--------|-------------|----------|
| Frontend Framework | React | Vue, Svelte | React = largest ecosystem, your experience |
| Backend Runtime | Node.js | Python, Go | Same language as frontend, better free hosting |
| Database | Supabase | MongoDB, PlanetScale | Free tier includes storage, auth ready |
| Storage | Supabase Storage | Cloudinary, S3 | Bundled with database, simpler |
| AI | Google Gemini | OpenAI GPT-4V | Better free tier, good vision capabilities |
| Hosting (Frontend) | Vercel | Netlify, Cloudflare | Best React/Vite support, auto-deploy |
| Hosting (Backend) | Railway | Render, Fly.io | Good free tier, easy setup |
| CSS | TailwindCSS | CSS Modules, Emotion | Rapid development, small bundle |
| State | React Query | Redux, Zustand | Perfect for server state, less boilerplate |

---

This architecture is designed for:
- ✅ **Simplicity** - Easy to understand and maintain
- ✅ **Cost efficiency** - $0/month for personal use
- ✅ **Scalability** - Can grow to commercial scale
- ✅ **Modern stack** - Latest best practices
- ✅ **Learning** - Great for portfolio/experience

Ready to build the future phases! 🚀
