# 🚀 Vercel Deployment Checklist

## ✅ Pre-Deployment Checks

### 1. Build Configuration
- ✅ `package.json` has correct build script: `"build": "vite build"`
- ✅ `vite.config.js` configured with proper output directory: `dist`
- ✅ `vercel.json` created with proper routing configuration
- ✅ No hardcoded localhost URLs in production code

### 2. Environment Variables Required
Set these in Vercel Dashboard → Settings → Environment Variables:

**Required:**
- `VITE_BACKEND_URL` - Your backend API base URL (e.g., `https://api.yourdomain.com`)
- `VITE_API_URL` - Full API URL (optional, defaults to `${VITE_BACKEND_URL}/api`)

**Example:**
```
VITE_BACKEND_URL=https://api.demn-app.com
VITE_API_URL=https://api.demn-app.com/api
```

### 3. Code Quality
- ✅ No linter errors (`npm run lint` passes)
- ✅ Build completes successfully (`npm run build`)
- ✅ All imports are valid
- ✅ No console errors in production code (only PWA logs remain)

### 4. Vercel Configuration
- ✅ `vercel.json` created with:
  - SPA routing (all routes → index.html)
  - Proper cache headers for static assets
  - Service worker cache control

### 5. Dependencies
- ✅ All dependencies listed in `package.json`
- ✅ No missing peer dependencies
- ✅ Node.js version compatible (Vercel auto-detects)

## 📋 Deployment Steps

### Step 1: Connect Repository to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your Git repository
3. Vercel will auto-detect Vite framework

### Step 2: Configure Build Settings
Vercel should auto-detect:
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

### Step 3: Set Environment Variables
In Vercel Dashboard → Settings → Environment Variables, add:
```
VITE_BACKEND_URL=your-backend-url
VITE_API_URL=your-api-url (optional)
```

### Step 4: Deploy
1. Click "Deploy"
2. Wait for build to complete
3. Check deployment logs for any errors

## 🔍 Post-Deployment Verification

### Check These:
1. ✅ App loads without errors
2. ✅ API calls work (check network tab)
3. ✅ Routing works (try navigating to different pages)
4. ✅ PWA manifest loads correctly
5. ✅ Service worker registers (check console)
6. ✅ Icons and assets load properly
7. ✅ Mobile responsiveness works
8. ✅ Dark mode works

## 🐛 Common Issues & Solutions

### Issue: 404 on refresh
**Solution:** Already handled by `vercel.json` rewrites

### Issue: API calls failing
**Solution:** Check `VITE_BACKEND_URL` and `VITE_API_URL` environment variables

### Issue: Build fails
**Solution:** 
- Check Node.js version (should be 18+)
- Verify all dependencies install correctly
- Check build logs for specific errors

### Issue: Assets not loading
**Solution:** 
- Verify `public/` folder structure
- Check asset paths in code (should start with `/`)
- Verify `vercel.json` cache headers

## 📝 Notes

- **PWA Support:** Service worker will register automatically
- **Routing:** All routes are handled by React Router (SPA)
- **Caching:** Static assets cached for 1 year, service worker for immediate updates
- **Build Time:** Typically 2-3 minutes on Vercel

## ✅ Final Checklist Before Deploying

- [ ] Environment variables set in Vercel
- [ ] `vercel.json` file committed to repo
- [ ] Build passes locally (`npm run build`)
- [ ] No console errors in production build
- [ ] All assets and icons present in `public/` folder
- [ ] Backend API is accessible from production domain
- [ ] CORS configured on backend for production domain

---

**Ready to deploy! 🚀**
