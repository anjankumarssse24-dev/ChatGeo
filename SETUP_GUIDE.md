# Chat2Geo Local Setup Guide

## ✅ What You Have Completed

You have successfully set up:
- ✔️ Google Cloud Project: `earth-copilot-test`
- ✔️ Service Account: `earth-engine-sa@earth-copilot-test.iam.gserviceaccount.com`
- ✔️ Google Earth Engine API enabled
- ✔️ Service account key saved to `keys/service-account.json`
- ✔️ Dependencies installed: `@google/earthengine`, `google-auth-library`

## 🚀 Quick Start

### Step 1: Configure Environment Variables

The `.env.local` file has been created with your Earth Engine credentials already configured.

**REQUIRED: Add these missing environment variables:**

```bash
# 1. Supabase Configuration (REQUIRED)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# 2. OpenAI API Key (REQUIRED)
OPENAI_API_KEY=your_openai_api_key
```

### Step 2: Set Up Supabase (Required)

#### Create Supabase Account and Project

1. **Sign up** at https://supabase.com (Free tier available)
   - Use GitHub, Google, or Email to sign up
   - Verify your email if needed

2. **Create a new project**:
   - Dashboard → Click "New Project"
   - Organization: Create new or use existing
   - Project name: `chat2geo-app`
   - Database password: Create strong password (SAVE THIS!)
   - Region: Choose closest to you (e.g., `us-east-1`, `eu-central-1`)
   - Click "Create new project"
   - Wait 2-3 minutes for provisioning

3. **Get your API credentials**:
   - Once ready, click **Settings** (gear icon in left sidebar)
   - Select **API** section
   - Find these values:
     - **URL**: `https://abcdefghijklmno.supabase.co`
     - **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (long JWT token)
   - Copy both and add to `.env.local`:
     ```bash
     NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmno.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
     ```

4. **Set up the database**:
   - Go to SQL Editor in Supabase dashboard
   - Run the SQL script from `db-schema/schema.sql`
5. Create storage bucket (for Knowledge Base feature):
   - Go to Storage
   - Create a new bucket named `documents_bucket`
   - Set it to public or configure appropriate policies

### Step 3: Run the Development Server

```bash
npm run dev
```

Visit http://localhost:3000

### Step 4: Test Earth Engine Integration

Open your browser and visit:
```
http://localhost:3000/api/gee-test
```

You should see:
```json
{
  "success": true,
  "message": "Google Earth Engine is working correctly! 🎉",
  "test_results": {
    "location": "Bengaluru, India",
    "dataset": "Sentinel-2 SR Harmonized",
    "image_id": "...",
    "cloud_cover_percentage": ...,
    "acquisition_date": "..."
  }
}
```

## 📋 Complete Setup Checklist

### Required Steps

- [x] Google Earth Engine setup (Done!)
- [ ] Configure `.env.local` with Supabase credentials
- [ ] Configure `.env.local` with OpenAI API key
- [ ] Run database schema in Supabase
- [ ] Create Supabase storage bucket
- [ ] Test the application

### Optional Steps

- [ ] Configure Google Maps API (or use OpenStreetMap)
- [ ] Set up Vertex AI for custom models
- [ ] Configure Esri/ArcGIS integration
- [ ] Set up Mailgun for feedback emails

## 🔧 Available Earth Engine API Endpoints

Your project now has these Earth Engine endpoints:

### 1. Test Endpoint
```
GET /api/gee-test
```
Tests if Earth Engine is working correctly.

### 2. NDVI Analysis
```
POST /api/gee/ndvi
Content-Type: application/json

{
  "geometry": {...},  // GeoJSON geometry
  "startDate": "2024-01-01",
  "endDate": "2024-12-31",
  "aggregationMethod": "median"  // optional: mean, median, max, min
}
```

### 3. Land Cover Analysis
```
POST /api/gee/landcover
Content-Type: application/json

{
  "geometry": {...},
  "startDate": "2024-01-01",
  "endDate": "2024-12-31"
}
```

### 4. Time Series Data
```
POST /api/gee/timeseries
Content-Type: application/json

{
  "geometry": {...},  // Preferably a point
  "startDate": "2024-01-01",
  "endDate": "2024-12-31",
  "dataType": "NDVI"  // NDVI, LST, or PRECIPITATION
}
```

### 5. Existing Analysis Endpoint
```
POST /api/gee/request-geospatial-analysis
```
Supports:
- Urban Heat Island (UHI) Analysis
- Land Use/Land Cover Maps
- Land Use/Land Cover Change Maps
- Air Pollution Analysis

## 🛠️ Utility Functions

New Earth Engine utilities are available in `utils/earth-engine/gee-utils.ts`:

- `calculateNDVI()` - Calculate vegetation index
- `calculateLandCover()` - Analyze land cover distribution
- `getTimeSeries()` - Extract time series data
- `exportToGeoJSON()` - Convert EE geometry to GeoJSON
- `clipAndVisualize()` - Clip and visualize any dataset

## 🔗 Integration with AI Assistant

The existing chat AI assistant (in `app/(main)/api/chat/route.ts`) already has tools for:

1. **requestGeospatialAnalysis** - Runs geospatial analyses
2. **requestLoadingGeospatialData** - Loads GEE datasets
3. **requestRagQuery** - Knowledge base queries
4. **draftReport** - Generate reports
5. **requestWebScraping** - Scrape web data

The AI assistant can automatically:
- Parse user queries like "Give me NDVI of Bengaluru for 2023"
- Call the appropriate Earth Engine API
- Display results on the map
- Show charts and statistics in chat

## 📁 Project Structure

### Earth Engine Files

```
project/
├── ee-auth.js                              # EE authentication (Node.js)
├── .env.local                              # Environment variables (configured)
├── keys/
│   └── service-account.json                # Your GEE service account
│
├── features/maps/utils/authentication-utils/
│   └── gee-auth.ts                         # EE auth for TypeScript/Next.js
│
├── utils/earth-engine/
│   └── gee-utils.ts                        # Reusable EE utility functions
│
├── lib/geospatial/gee/
│   ├── analysis-functions/                 # Existing analysis functions
│   │   ├── heat-analysis/
│   │   ├── lancover-landuse-mapping/
│   │   └── pollution-analysis/
│   ├── extract-values-from-gee-layer/
│   └── load-data/
│
└── app/(main)/api/
    ├── gee-test/route.ts                   # NEW: Test endpoint
    └── gee/
        ├── ndvi/route.ts                   # NEW: NDVI endpoint
        ├── landcover/route.ts              # NEW: Land cover endpoint
        ├── timeseries/route.ts             # NEW: Time series endpoint
        ├── request-geospatial-analysis/    # Existing: Main analysis
        └── request-loading-geospatial-data/ # Existing: Data loading
```

## 🐛 Troubleshooting

### Issue: "Unauthenticated" error in API

**Solution:** You need to set up Supabase authentication first:
1. Configure Supabase in `.env.local`
2. Set up auth providers in Supabase dashboard
3. Create a user account
4. Log in to the application

### Issue: "GCP_SERVICE_ACCOUNT_KEY is not set"

**Solution:** The key is already in `.env.local`. Make sure:
1. The file is named exactly `.env.local`
2. It's in the project root directory
3. Restart your dev server after changing env variables

### Issue: Earth Engine API returns errors

**Solution:** 
1. Verify Earth Engine API is enabled in GCP console
2. Check that your service account has Earth Engine permissions
3. Make sure you've registered for Google Earth Engine (non-commercial)
4. Verify the service account key is valid

### Issue: Cannot access /api/gee-test without login

**Workaround for testing:** Temporarily remove authentication check:
- Comment out the Supabase auth check in the test endpoint
- Or set up Supabase first and create a user account

## 🤖 Get OpenAI API Key (Required)

#### Create OpenAI Account

1. **Sign up** at https://platform.openai.com
   - Click "Sign up" (top right)
   - Use Email, Google, or Microsoft account
   - Verify your email

2. **Set up billing** (OpenAI is pay-as-you-go):
   - Go to **Settings** → **Billing**
   - Click "Add payment method"
   - Enter credit card information
   - Add credits: $5-$20 recommended to start
   - Note: API usage is charged separately from ChatGPT Plus

3. **Create API key**:
   - Click **API keys** in left sidebar
   - Click "+ Create new secret key"
   - Name it: `chat2geo-development`
   - **IMPORTANT**: Copy the key immediately (only shown once!)
   - Key format: `sk-proj-...` or `sk-...`

4. **Add to `.env.local`**:
   ```bash
   OPENAI_API_KEY=sk-proj-your-actual-key-here
   ```

5. **Monitor usage**:
   - Check usage at: https://platform.openai.com/usage
   - Set up usage limits to avoid unexpected charges
   - Typical cost: $0.01-$0.10 per analysis query

## 📚 Next Steps

1. **Set up Supabase** - Required to run the application ✅
2. **Get OpenAI API Key** - Required for AI assistant ✅
3. **Test the app** - Run `npm run dev` and visit http://localhost:3000
4. **Try Earth Engine** - Visit http://localhost:3000/api/gee-test
5. **Explore the UI** - Login and test the chat interface with Earth Engine

## 🎯 Example Usage in Chat

Once everything is set up, you can use natural language in the chat:

```
"Show me NDVI for Bengaluru from January to June 2024"

"Calculate land cover distribution for New York City in 2023"

"Give me Urban Heat Island analysis for Tokyo"

"Show me time series of vegetation for this location"
```

The AI assistant will:
1. Understand your request
2. Call the appropriate Earth Engine API
3. Display the map visualization
4. Show statistics and insights
5. Provide interpretation of results

## 📞 Support

- **Earth Engine Issues:** https://developers.google.com/earth-engine/
- **Supabase Help:** https://supabase.com/docs
- **Project Issues:** Open an issue on GitHub

---

**Status:** Earth Engine integration is complete and ready to use! ✅
Just add Supabase and OpenAI credentials to get started.
