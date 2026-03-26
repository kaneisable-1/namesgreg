# Greg Wiggins - AI PM Portfolio

Deploy to [namesgreg.com](https://namesgreg.com) via Vercel.

## Quick Deploy (5 minutes)

### Option A: Deploy via GitHub (recommended for ongoing updates)

1. **Create a GitHub repo:**
   ```bash
   # Unzip the project, then:
   cd portfolio-deploy
   git init
   git add .
   git commit -m "Initial portfolio deploy"
   gh repo create namesgreg --public --push
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Git Repository"
   - Select your `namesgreg` repo
   - Framework: **Vite** (auto-detected)
   - Click **Deploy**

3. **Add custom domain:**
   - After deploy, go to your project in Vercel Dashboard
   - Settings → Domains → Add `namesgreg.com`
   - Vercel will show DNS records to add

4. **Update DNS at your registrar:**
   - Add an **A record**: `@` → `76.76.21.21`
   - Add a **CNAME record**: `www` → `cname.vercel-dns.com`
   - Verification takes 1-10 minutes

### Option B: Deploy via Vercel CLI (fastest)

```bash
# Unzip the project
cd portfolio-deploy
npm install
npm run build

# Deploy
npx vercel --prod

# Follow prompts:
# - Link to existing project? No
# - Project name: namesgreg
# - Which directory is your code in? ./
# - Auto-detected framework: Vite

# Add domain
npx vercel domains add namesgreg.com
```

Then update DNS as described in Option A, step 4.

## Tech Stack

- **Vite** + React (SPA)
- No backend, no environment variables needed
- Static build output in `dist/`
- Total bundle: ~71KB gzipped

## Updating Content

Edit `src/App.jsx` - all project data, copy, and styling live in this single file.

Push to GitHub and Vercel auto-deploys.
