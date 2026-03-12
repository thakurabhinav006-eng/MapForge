# MapForge Deployment Guide

## Architecture

```
[Vercel CDN]          [Railway Container]
  React App    --->     FastAPI + OSMnx
  (frontend)            (backend)
```

## Step 1: Deploy Backend to Railway

1. Go to https://railway.com and sign in with GitHub
2. Click **New Project** → **Deploy from GitHub repo**
3. Select your repo, set **Root Directory** to `backend`
4. Railway auto-detects the Dockerfile
5. Add environment variable:
   ```
   CORS_ORIGINS=https://your-app.vercel.app
   ```
6. Deploy. Copy the generated URL (e.g. `https://mapforge-backend-production.up.railway.app`)

## Step 2: Deploy Frontend to Vercel

1. Go to https://vercel.com and sign in with GitHub
2. Click **Add New** → **Project** → Import your repo
3. Set **Root Directory** to `frontend`
4. Framework Preset: **Vite**
5. Add environment variable:
   ```
   VITE_API_URL=https://mapforge-backend-production.up.railway.app/api/v1
   ```
   (Use the Railway URL from Step 1)
6. Deploy

## Step 3: Update CORS

After Vercel gives you a URL (e.g. `https://mapforge.vercel.app`):

1. Go to Railway dashboard → your backend service → Variables
2. Update `CORS_ORIGINS`:
   ```
   CORS_ORIGINS=https://mapforge.vercel.app
   ```
3. Railway auto-redeploys

## Done

- Frontend: `https://mapforge.vercel.app`
- Backend API: `https://mapforge-backend-production.up.railway.app/docs`

## Custom Domain (Optional)

### Vercel
Settings → Domains → Add your domain

### Railway
Settings → Networking → Custom Domain

## Troubleshooting

| Issue | Fix |
|-------|-----|
| CORS errors | Verify `CORS_ORIGINS` in Railway matches your Vercel URL exactly |
| Map not loading | Check browser console, verify `VITE_API_URL` is set in Vercel |
| Backend 500 | Check Railway logs, OSMnx may need more memory (upgrade plan) |
| Build fails | Ensure root directory is set correctly (`frontend` / `backend`) |
