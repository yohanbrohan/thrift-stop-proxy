# Thrift Stop - Proxy Setup Guide

This proxy server allows your Thrift Stop web app to communicate with Google Places API without CORS issues.

## Quick Setup (5 minutes)

### Step 1: Get a Google Places API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select existing)
3. Enable **Places API** (New) in the API Library
4. Go to "Credentials" and create an API key
5. (Optional but recommended) Restrict your API key to Places API only

### Step 2: Deploy to Vercel (Free)

1. Install Vercel CLI (one-time):
   ```bash
   npm install -g vercel
   ```

2. Navigate to this folder in your terminal

3. Deploy:
   ```bash
   vercel
   ```

4. Follow the prompts:
   - Login/signup to Vercel (free account)
   - Link to existing project? **No**
   - Project name? **thrift-stop-proxy** (or whatever you want)
   - Directory to deploy? **.** (current directory)
   - Want to modify settings? **No**

5. Vercel will give you a URL like: `https://thrift-stop-proxy.vercel.app`

### Step 3: Update Your Web App

In your `thrift-stop.html` file, find this line (around line 450):

```javascript
const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?...
```

Replace it with:

```javascript
const url = `https://YOUR-VERCEL-URL.vercel.app/api/places?lat=${lastPosition.lat}&lng=${lastPosition.lng}&radius=${radius}&apiKey=${API_KEY}`;
```

Replace `YOUR-VERCEL-URL` with your actual Vercel deployment URL.

### Step 4: Test It!

1. Open `thrift-stop.html` in your browser
2. Enter your Google API key
3. Click "Start Tracking"
4. Grant location permissions
5. You should start seeing nearby thrift shops!

## Alternative: Skip Vercel CLI (Use Web UI)

If you prefer not to use the command line:

1. Go to [vercel.com](https://vercel.com) and sign up
2. Click "Add New Project"
3. Upload the three files: `api/places.js`, `vercel.json`, `package.json`
4. Deploy!

## Troubleshooting

**"Missing required parameters" error:**
- Make sure you entered your API key in the web app

**"ZERO_RESULTS" or no shops showing:**
- Try increasing your distance threshold
- Drive to an area with more shops
- Google Places might not have all shops indexed

**API key errors:**
- Verify Places API (New) is enabled in Google Cloud Console
- Check if your API key has any restrictions
- Make sure billing is enabled (Google requires it even for free tier)

## Cost

- **Vercel:** Free tier (more than enough for personal use)
- **Google Places API:** Free tier includes $200/month credit (≈ 40,000 requests)

You're very unlikely to hit any limits with normal road trip usage!
