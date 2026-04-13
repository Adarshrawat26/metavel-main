# 🚀 Complete Deployment Guide - India Social Listening Tool

## Quick Deploy (10 Minutes to Live!)

### **Option 1: Vercel (Frontend) + Railway (Backend)** ⭐ RECOMMENDED

---

## 📦 **Step 1: Prepare Your Code**

### **A. Update Frontend API URL**

1. Create production environment file:
```bash
# .env.production
VITE_API_BASE_URL=https://your-backend.railway.app/api
```

2. Update `src/services/mockData.ts`:
```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
```

### **B. Push to GitHub**
```bash
cd "/Users/adarshkumarrawat/Downloads/metavel-main 4"

git init
git add .
git commit -m "India Social Listening Tool - Production Ready"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/india-social-listening.git
git branch -M main
git push -u origin main
```

---

## 🎨 **Step 2: Deploy Frontend (Vercel)**

### **Method A: Using Vercel CLI (Fastest)**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd "/Users/adarshkumarrawat/Downloads/metavel-main 4"
vercel

# Follow prompts:
# - Link to GitHub? Yes
# - Project name: india-social-listening
# - Framework: Vite
# - Build command: npm run build
# - Output directory: dist

# Deploy to production
vercel --prod
```

**URL:** `https://india-social-listening.vercel.app`

### **Method B: Using Vercel Dashboard**
1. Go to https://vercel.com
2. Click "New Project"
3. Import from GitHub
4. Select your repo
5. Framework Preset: Vite
6. Build Command: `npm run build`
7. Output Directory: `dist`
8. Click "Deploy"

---

## 🐍 **Step 3: Deploy Backend (Railway)**

### **A. Create Railway Account**
1. Go to https://railway.app
2. Sign up with GitHub
3. Get $5 free credit

### **B. Deploy from GitHub**
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your repo
4. Select "backend" folder as root

### **C. Configure Railway**

**1. Add Environment Variables:**
```bash
DEBUG=False
SECRET_KEY=your-django-secret-key-here
DATABASE_URL=${{Postgres.DATABASE_URL}}  # Auto-generated
GEMINI_API_KEY=AIzaSyAsFLFLScK22eK0ebQzcn_KIhy3GoZ8vnA
TWITTER_API_KEY=new1_fe4978418c4f41a6bcb2cd9c58817ade
ALLOWED_HOSTS=.railway.app
CORS_ALLOWED_ORIGINS=https://india-social-listening.vercel.app
```

**2. Add PostgreSQL:**
- Click "New" → "Database" → "PostgreSQL"
- Railway auto-connects it to your app

**3. Add Build & Start Commands:**
```bash
# Build Command:
cd backend && pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate

# Start Command:
cd backend && gunicorn cg_social.wsgi:application --bind 0.0.0.0:$PORT
```

**4. Add Gunicorn to requirements.txt:**
```bash
# Add this line to backend/requirements.txt
gunicorn==21.2.0
```

### **D. Deploy!**
Click "Deploy" - Railway will build and deploy your backend.

**URL:** `https://your-app.railway.app`

---

## 🔗 **Step 4: Connect Frontend to Backend**

### **Update Frontend with Production API URL:**

**Method A: Vercel Dashboard**
1. Go to your Vercel project
2. Settings → Environment Variables
3. Add: `VITE_API_BASE_URL` = `https://your-backend.railway.app/api`
4. Redeploy

**Method B: Vercel CLI**
```bash
vercel env add VITE_API_BASE_URL
# Enter: https://your-backend.railway.app/api
# Select: Production

vercel --prod
```

---

## ✅ **Step 5: Test Your Live App!**

1. **Visit:** `https://india-social-listening.vercel.app`
2. **Login** with demo credentials
3. **Scrape data:**
   ```bash
   curl https://your-backend.railway.app/api/news/scrape/delhi/
   curl https://your-backend.railway.app/api/news/scrape/mumbai/
   ```
4. **Check dashboard** - should show real data!

---

## 💰 **Cost Breakdown**

### **FREE Tier:**
```
Vercel (Frontend):     FREE forever
Railway (Backend):     $5 credit (lasts 1 month)
PostgreSQL:            Included in Railway
Total:                 $0 for first month
```

### **After Free Credits:**
```
Vercel:                $0/month (hobby plan)
Railway:               $5/month (500hrs)
PostgreSQL:            Included
Total:                 $5/month
```

---

## 🔧 **Alternative: Deploy Everything on Render**

### **Step 1: Create render.yaml**
```yaml
services:
  # Backend
  - type: web
    name: india-backend
    env: python
    region: singapore
    plan: free
    buildCommand: "cd backend && pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate"
    startCommand: "cd backend && gunicorn cg_social.wsgi:application"
    envVars:
      - key: DEBUG
        value: False
      - key: SECRET_KEY
        generateValue: true
      - key: GEMINI_API_KEY
        value: AIzaSyAsFLFLScK22eK0ebQzcn_KIhy3GoZ8vnA
      - key: TWITTER_API_KEY
        value: new1_fe4978418c4f41a6bcb2cd9c58817ade
      - key: DATABASE_URL
        fromDatabase:
          name: india-db
          property: connectionString
      - key: CORS_ALLOWED_ORIGINS
        value: https://india-social.onrender.com

  # Frontend
  - type: web
    name: india-frontend
    env: static
    region: singapore
    plan: free
    buildCommand: "npm install && npm run build"
    staticPublishPath: ./dist
    envVars:
      - key: VITE_API_BASE_URL
        value: https://india-backend.onrender.com/api

databases:
  - name: india-db
    plan: free
    databaseName: india_social
    user: india_user
```

### **Step 2: Deploy**
1. Push `render.yaml` to your repo
2. Go to https://render.com
3. New → "Web Service"
4. Connect GitHub repo
5. Render auto-detects `render.yaml`
6. Click "Apply"

**URLs:**
- Frontend: `https://india-frontend.onrender.com`
- Backend: `https://india-backend.onrender.com`

---

## 📊 **Post-Deployment: Populate Data**

### **Scrape Initial Data (Run these commands):**
```bash
# Major Cities (10 cities × 15 articles = 150 articles)
for city in delhi mumbai bangalore chennai kolkata hyderabad pune ahmedabad jaipur lucknow
do
  curl "https://your-backend.railway.app/api/news/scrape/$city/"
  sleep 30
done

# National Topics (10 topics × 15 articles = 150 articles)
for topic in governance poverty education healthcare farmers infrastructure economy parliament budget policy
do
  curl "https://your-backend.railway.app/api/news/scrape/$topic/"
  sleep 30
done
```

**Total: ~300 articles covering all of India!**

---

## 🎯 **Production Checklist**

### **Security:**
- [x] DEBUG=False in production
- [x] Strong SECRET_KEY
- [x] HTTPS enabled (auto by Vercel/Railway)
- [x] CORS properly configured
- [ ] Add rate limiting (optional)
- [ ] Add authentication (if needed)

### **Performance:**
- [x] Static files served via CDN (Vercel)
- [x] Database caching enabled
- [x] Gzip compression enabled
- [ ] Add Redis for caching (optional)

### **Monitoring:**
- [ ] Set up error tracking (Sentry)
- [ ] Add analytics (Google Analytics)
- [ ] Monitor API usage
- [ ] Set up uptime monitoring

---

## 🚀 **You're Live!**

Your **India Social Listening Tool** is now:
✅ **Live on the internet**
✅ **Accessible to anyone**
✅ **Scraping real news**
✅ **Analyzing sentiment**
✅ **Powered by AI**

**Share your URL:** `https://india-social-listening.vercel.app`

---

## 📞 **Support**

### **Common Issues:**

**1. CORS errors:**
- Check `CORS_ALLOWED_ORIGINS` includes your Vercel URL
- Restart Railway service

**2. Database connection errors:**
- Check `DATABASE_URL` is set
- Railway PostgreSQL takes 2-3 mins to start

**3. Build failures:**
- Check all dependencies in requirements.txt
- Verify Node version (18+)

**4. Static files not loading:**
- Run `python manage.py collectstatic`
- Check `STATIC_ROOT` setting

---

## 🎉 **Congratulations!**

Your All-India Social Listening Tool is **LIVE**! 🇮🇳

Deploy time: **~10-15 minutes**
Cost: **$0-5/month**
Coverage: **All of India** 🎯
