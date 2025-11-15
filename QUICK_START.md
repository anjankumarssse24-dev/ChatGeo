# 🚀 Quick Start Guide - Chat2Geo Local Setup

## Prerequisites Completed ✅
- Google Cloud Project: `earth-copilot-test`
- Service Account: `earth-engine-sa@earth-copilot-test.iam.gserviceaccount.com`
- Earth Engine API: Enabled
- Service Account Key: `keys/service-account.json`
- Dependencies installed: `@google/earthengine`, `google-auth-library`

## 🎯 3-Step Setup

### Step 1: Configure Environment (10 minutes)

#### A. Create Supabase Account and Get Credentials

1. **Sign up for Supabase** (Free tier available):
   - Go to https://supabase.com
   - Click "Start your project"
   - Sign up with GitHub, Google, or Email

2. **Create a new project**:
   - Click "New Project"
   - Choose your organization (or create one)
   - Enter project name: `chat2geo` (or your choice)
   - Enter a strong database password (save this!)
   - Select region closest to you
   - Click "Create new project"
   - Wait 2-3 minutes for setup to complete

3. **Get your API credentials**:
   - Once project is ready, go to **Settings** (left sidebar, gear icon)
   - Click **API** section
   - You'll see:
     - **Project URL**: `https://xxxxxxxxxxxxx.supabase.co`
     - **API Keys**: Find the `anon` `public` key
   - Copy both values

4. **Add to `.env.local`**:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

#### B. Create OpenAI Account and Get API Key

1. **Sign up for OpenAI** (Pay-as-you-go):
   - Go to https://platform.openai.com
   - Click "Sign up"
   - Create account with Email/Google/Microsoft

2. **Add billing information**:
   - Go to **Settings** → **Billing**
   - Click "Add payment method"
   - Add credit card (OpenAI charges per use)
   - Add initial credit ($5-$10 recommended)

3. **Create API key**:
   - Go to **API keys** (left sidebar)
   - Click "+ Create new secret key"
   - Give it a name: `chat2geo-local`
   - Copy the key immediately (shown only once!)
   - Starts with `sk-proj-...` or `sk-...`

4. **Add to `.env.local`**:
   ```bash
   OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxx
   ```

#### C. Verify `.env.local` Configuration

Your `.env.local` should now look like:

```bash
# Base URL
BASE_URL=http://localhost:3000

# Supabase (REQUIRED)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# OpenAI (REQUIRED)
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxx

# Google Earth Engine (Already configured)
GCP_SERVICE_ACCOUNT_KEY='{"type":"service_account"...}'
```

### Step 2: Set Up Database (10 minutes)

1. Go to your Supabase project dashboard
2. Click "SQL Editor" in left sidebar
3. Open `db-schema/schema.sql` from this project
4. Copy the entire SQL script
5. Paste into Supabase SQL editor
6. Click "Run"

**Create storage bucket:**
1. Go to "Storage" in Supabase
2. Click "Create bucket"
3. Name: `documents_bucket`
4. Click "Create"

### Step 3: Test & Run (2 minutes)

```bash
# Test Earth Engine
npm run test:ee

# Start development server
npm run dev
```

Visit:
- App: http://localhost:3000
- EE Test: http://localhost:3000/api/gee-test

## 🧪 Verification Checklist

- [ ] `.env.local` has Supabase credentials
- [ ] `.env.local` has OpenAI API key
- [ ] Database schema is loaded in Supabase
- [ ] Storage bucket `documents_bucket` created
- [ ] `npm run test:ee` passes
- [ ] `npm run dev` starts without errors
- [ ] Can access http://localhost:3000/api/gee-test
- [ ] Can log in to the application

## 🎨 Example Queries

Once logged in, try these in the chat:

```
"Show me NDVI for Bengaluru from January to June 2024"

"Calculate land cover distribution for New York City in 2023"

"Give me Urban Heat Island analysis for Tokyo for summer 2024"

"Show me vegetation time series for London this year"

"Load Sentinel-2 RGB imagery for San Francisco"
```

## 📁 What Was Created/Updated

### New Files Created:
```
.env.local                           # Environment configuration
test-ee.js                           # Earth Engine test script
SETUP_GUIDE.md                       # Detailed setup guide
EARTH_ENGINE_API.md                  # API documentation
QUICK_START.md                       # This file

app/(main)/api/gee-test/route.ts     # Test endpoint
app/(main)/api/gee/ndvi/route.ts     # NDVI endpoint
app/(main)/api/gee/landcover/route.ts # Land cover endpoint
app/(main)/api/gee/timeseries/route.ts # Time series endpoint

utils/earth-engine/gee-utils.ts      # Utility functions
```

### Updated Files:
```
ee-auth.js                           # Better error handling
features/maps/utils/.../gee-auth.ts  # Improved authentication
package.json                         # Added test:ee script
```

## 🔧 New API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/gee-test` | GET | Test Earth Engine |
| `/api/gee/ndvi` | POST | Calculate NDVI |
| `/api/gee/landcover` | POST | Land cover analysis |
| `/api/gee/timeseries` | POST | Time series data |
| `/api/gee/request-geospatial-analysis` | POST | Comprehensive analysis (existing) |

## 🐛 Common Issues & Solutions

### Issue: "Unauthenticated" error
**Solution:** You need to log in to the app. First set up Supabase, then create a user account.

### Issue: Test fails with authentication error
**Solution:** 
1. Check `keys/service-account.json` exists
2. Verify Earth Engine API is enabled in GCP console
3. Confirm service account has Earth Engine permissions

### Issue: Can't access the app
**Solution:**
1. Make sure Supabase credentials are in `.env.local`
2. Run database schema in Supabase
3. Restart dev server: `npm run dev`

### Issue: "Module not found" errors
**Solution:** Run `npm install` to install all dependencies

## 📚 Documentation

- **SETUP_GUIDE.md** - Complete setup instructions
- **EARTH_ENGINE_API.md** - API reference and examples
- **README.md** - Original project documentation
- **CONTRIBUTING.md** - Contribution guidelines

## 🎯 Next Steps

1. **Explore the UI** - Navigate through chat, maps, and knowledge base
2. **Try Analyses** - Test different geospatial analyses
3. **Upload Data** - Import your own vector data
4. **Build Knowledge Base** - Upload documents for RAG queries
5. **Customize** - Modify analyses or add new ones

## 💡 Tips

- **Area Limits:** Keep analysis regions under 10,000 sq km
- **Date Ranges:** Most datasets start from 2015
- **Cloud Cover:** Results are automatically filtered for low cloud cover
- **Performance:** Smaller regions = faster results
- **Caching:** Frequently used analyses can be cached

## 🆘 Get Help

- **Earth Engine Issues:** https://developers.google.com/earth-engine/
- **Supabase Help:** https://supabase.com/docs
- **OpenAI API:** https://platform.openai.com/docs
- **Project GitHub:** Open an issue for bugs or questions

---

**Status:** ✅ Earth Engine integration is complete and ready!

**Time to setup:** ~15 minutes

**Ready to use:** Yes! Just add Supabase + OpenAI credentials.
