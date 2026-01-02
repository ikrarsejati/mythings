# Deployment Guide

Deploy ThingFinder to production for free using Vercel and Railway.

## Prerequisites

- GitHub account
- Vercel account (free)
- Railway account (free $5/month credit)
- Completed local setup (see [SETUP.md](SETUP.md))

## Step 1: Push to GitHub

### 1.1 Create a GitHub Repository

1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Name: `thing-finder`
4. Keep it private or public (your choice)
5. Don't initialize with README (we already have one)
6. Click "Create repository"

### 1.2 Push Your Code

```bash
cd thing-finder

# Initialize git (if not already done)
git init

# Create .gitignore
cat > .gitignore << 'EOF'
node_modules/
dist/
.env
.env.local
*.log
.DS_Store
EOF

# Add all files
git add .

# Commit
git commit -m "Initial commit: ThingFinder app"

# Add remote (replace with your GitHub URL)
git remote add origin https://github.com/your-username/thing-finder.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 2: Deploy Backend to Railway

### 2.1 Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click "Login" and sign in with GitHub
3. Authorize Railway to access your repositories

### 2.2 Deploy Backend

1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your `thing-finder` repository
4. Railway will detect the monorepo structure

**Important Configuration:**

1. Click on the deployed service
2. Go to **Settings**
3. Set **Root Directory** to `backend`
4. Set **Start Command** to `npm run build && npm start`

### 2.3 Add Environment Variables

1. In your Railway project, click **Variables**
2. Click "New Variable" and add each of these:

```
PORT=3001
NODE_ENV=production
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_service_role_key
GEMINI_API_KEY=your_gemini_api_key
```

3. Click "Deploy" to restart with new variables

### 2.4 Get Your Backend URL

1. After deployment completes, go to **Settings > Networking**
2. Click "Generate Domain"
3. You'll get a URL like: `https://thing-finder-backend.up.railway.app`
4. **Save this URL** - you'll need it for the frontend!

## Step 3: Deploy Frontend to Vercel

### 3.1 Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" and sign in with GitHub

### 3.2 Deploy Frontend

1. Click "Add New..." > "Project"
2. Import your `thing-finder` repository
3. Configure the project:

**Framework Preset:** Vite
**Root Directory:** `frontend`
**Build Command:** `npm run build`
**Output Directory:** `dist`

### 3.3 Add Environment Variables

Before clicking Deploy, add these environment variables:

```
VITE_API_URL=https://your-railway-backend-url.up.railway.app
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Important:** Replace `your-railway-backend-url` with the URL from Step 2.4!

### 3.4 Deploy

1. Click "Deploy"
2. Wait for deployment (~1-2 minutes)
3. You'll get a URL like: `https://thing-finder.vercel.app`

## Step 4: Update Backend CORS

Your backend needs to allow requests from your Vercel frontend.

### Option 1: Update via Railway Dashboard

1. Go to Railway dashboard
2. Click your backend service
3. Go to **Variables**
4. Add:
```
ALLOWED_ORIGINS=https://thing-finder.vercel.app
```

### Option 2: Update Code

Edit `backend/src/index.ts`:

```typescript
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true
}))
```

Then push to GitHub:
```bash
git add .
git commit -m "Add CORS configuration"
git push
```

Railway will auto-deploy the update.

## Step 5: Test Your Deployment

1. Visit your Vercel URL (e.g., `https://thing-finder.vercel.app`)
2. Try adding an item
3. Test photo upload
4. Test AI recognition
5. Test search

If everything works - congratulations! Your app is live!

## Custom Domain (Optional)

### For Frontend (Vercel)

1. In Vercel project, go to **Settings > Domains**
2. Add your domain (e.g., `thingfinder.com`)
3. Follow DNS configuration instructions
4. Vercel provides free SSL certificates

### For Backend (Railway)

1. In Railway project, go to **Settings > Networking**
2. Click "Custom Domain"
3. Add your domain (e.g., `api.thingfinder.com`)
4. Configure DNS as instructed

## Monitoring and Limits

### Railway Free Tier
- $5 credit per month
- ~500 hours of runtime (enough for 24/7)
- If you exceed, app sleeps until next month
- Or upgrade to Hobby plan ($5/month)

### Vercel Free Tier
- 100GB bandwidth per month
- Unlimited deployments
- Perfect for personal use

### Supabase Free Tier
- 500MB database
- 1GB storage
- 50,000 monthly active users
- 2GB bandwidth

### Google Gemini Free Tier
- 60 requests/minute
- 1,500 requests/day

## Automatic Deployments

Both Vercel and Railway will automatically redeploy when you push to GitHub:

```bash
# Make changes to your code
git add .
git commit -m "Add new feature"
git push

# Vercel and Railway automatically detect and deploy!
```

## Environment Updates

To update environment variables in production:

**Railway:**
1. Go to project > Variables
2. Click the variable to edit
3. Update value
4. Click "Deploy" to restart

**Vercel:**
1. Go to project > Settings > Environment Variables
2. Edit the variable
3. Go to Deployments > click latest > "Redeploy"

## Rollback

If something goes wrong:

**Railway:**
1. Go to Deployments
2. Click on a previous working deployment
3. Click "Redeploy"

**Vercel:**
1. Go to Deployments
2. Find a working deployment
3. Click ⋯ > "Promote to Production"

## Security Checklist

Before going public:

- ✅ Never commit `.env` files (use `.gitignore`)
- ✅ Use environment variables for all secrets
- ✅ Keep service_role keys secret (never expose to frontend)
- ✅ Use HTTPS only (Vercel and Railway provide this automatically)
- ✅ Consider enabling RLS (Row Level Security) in Supabase for multi-user
- ✅ Set up rate limiting if needed

## Cost Estimates

For personal use (~1000 items, 50 queries/day):

| Service | Free Tier | Monthly Cost |
|---------|-----------|--------------|
| Vercel | ✅ Included | $0 |
| Railway | $5 credit | $0 (within free tier) |
| Supabase | ✅ Included | $0 |
| Gemini AI | ✅ Included | $0 |
| **Total** | | **$0/month** |

For commercial use (scale up as needed):

| Service | Plan | Monthly Cost |
|---------|------|--------------|
| Vercel | Pro | $20 |
| Railway | Hobby | $5-20 |
| Supabase | Pro | $25 |
| Gemini AI | Pay-as-you-go | ~$5-10 |
| **Total** | | **~$55-75/month** |

## Troubleshooting Deployment

### Backend not accessible

- Check Railway logs for errors
- Verify environment variables are set
- Ensure start command is correct
- Check that PORT is set to 3001

### Frontend can't reach backend

- Verify `VITE_API_URL` in Vercel env vars
- Check CORS settings in backend
- Look at browser console for errors
- Ensure backend is running (check Railway)

### Images not uploading in production

- Verify Supabase storage bucket is public
- Check SUPABASE_SERVICE_KEY in Railway
- Look at backend logs for errors
- Ensure file size limits are appropriate

### AI recognition failing

- Check Gemini API key is valid
- Verify you haven't hit rate limits
- Look at Railway logs for specific errors
- Test with smaller images first

## Next Steps

Once deployed:

1. **Test thoroughly** in production
2. **Share with friends** to get feedback
3. **Monitor usage** in Railway and Vercel dashboards
4. **Plan Phase 2 features** (duplicate detection, voice assistant)
5. **Consider monetization** if you want to turn it into a product

Congratulations on deploying ThingFinder! 🎉
