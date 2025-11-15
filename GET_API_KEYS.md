# 🔑 How to Get Required API Keys and Credentials

This guide shows you exactly how to create accounts and get the API keys needed to run Chat2Geo locally.

---

## ✅ What You Already Have

- ✅ Google Cloud Project: `earth-copilot-test`
- ✅ Google Earth Engine service account
- ✅ Service account key: `keys/service-account.json`
- ✅ GCP_SERVICE_ACCOUNT_KEY in `.env.local`

---

## 🎯 What You Need to Create

You need to create **2 new accounts** and get their API credentials:

1. **Supabase** - For database and user authentication (FREE)
2. **OpenAI** - For AI assistant functionality (Pay-as-you-go, ~$5-10 to start)

---

## 📦 Part 1: Supabase Setup (FREE - 10 minutes)

### Step 1: Create Supabase Account

1. **Go to:** https://supabase.com
2. **Click:** "Start your project" (green button)
3. **Sign up with:**
   - GitHub (recommended)
   - Google
   - Or Email

4. **Verify email** if signing up with email

### Step 2: Create Your First Project

1. **After login**, you'll see the dashboard
2. **Click:** "New Project" (green button)

3. **Fill in project details:**
   ```
   Name: chat2geo-app
   Database Password: [Create a strong password - SAVE THIS!]
   Region: [Choose closest to you]
     - US East (Ohio)
     - Europe (Frankfurt)
     - Asia Pacific (Singapore)
     - etc.
   Pricing Plan: Free
   ```

4. **Click:** "Create new project"

5. **Wait 2-3 minutes** - The project is being set up
   - You'll see a progress indicator
   - Don't close the page

### Step 3: Get Your Supabase Credentials

Once the project is ready:

1. **Click** the **Settings** icon (gear icon) in left sidebar

2. **Click** "API" section

3. **You'll see two important values:**

   **Project URL:**
   ```
   https://xxxxxxxxxxxxxxxxxxx.supabase.co
   ```
   ↑ This is a unique URL for YOUR project
   
   **API Keys:**
   - Look for the `anon` `public` key (NOT the service_role key)
   - It's a long string starting with `eyJ...`
   
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6...
   ```

4. **Copy both values** (click copy icon next to each)

### Step 4: Add to Your .env.local File

Open `.env.local` in your project and update:

```bash
# Replace with YOUR values:
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 5: Set Up the Database Schema

1. **In Supabase dashboard**, click **SQL Editor** (left sidebar)

2. **Click** "New query"

3. **Open** the file `db-schema/schema.sql` from your Chat2Geo project

4. **Copy all the SQL code** from that file

5. **Paste** into Supabase SQL editor

6. **Click** "Run" (or press Ctrl+Enter)

7. **You should see:** "Success. No rows returned"

### Step 6: Create Storage Bucket

1. **Click** "Storage" in left sidebar

2. **Click** "Create a new bucket"

3. **Enter name:** `documents_bucket`

4. **Make it public:** Toggle "Public bucket" ON

5. **Click** "Create bucket"

### ✅ Supabase Setup Complete!

You now have:
- ✅ Supabase account
- ✅ Project URL in `.env.local`
- ✅ API key in `.env.local`
- ✅ Database schema loaded
- ✅ Storage bucket created

---

## 🤖 Part 2: OpenAI API Key (Pay-as-you-go - 10 minutes)

### Step 1: Create OpenAI Account

1. **Go to:** https://platform.openai.com

2. **Click:** "Sign up" (top right)

3. **Sign up with:**
   - Email
   - Google
   - Microsoft
   - Apple

4. **Verify your email** (check inbox)

5. **Complete phone verification** (required for API access)

### Step 2: Set Up Billing

OpenAI API is **pay-as-you-go** (separate from ChatGPT Plus subscription):

1. **After login**, click your profile (top right)

2. **Go to:** "Settings" → "Billing"

3. **Click:** "Add payment method"

4. **Enter credit card** information

5. **Add initial credits:**
   - Recommended: $5 - $20 to start
   - You can add more later
   - Unused credits don't expire

6. **Set usage limits (recommended):**
   - Go to "Usage limits"
   - Set monthly limit: $10 or $20
   - Set email notifications at 50%, 75%, 90%

### Step 3: Create API Key

1. **Click** "API keys" in left sidebar

2. **Click** "+ Create new secret key"

3. **Name your key:**
   ```
   chat2geo-development
   ```

4. **Permissions:** Leave as default (All)

5. **Click** "Create secret key"

6. **⚠️ CRITICAL:** Copy the key **immediately**
   - It's only shown ONCE
   - Format: `sk-proj-...` or `sk-...`
   - If you lose it, you'll need to create a new one

7. **Save it somewhere safe** temporarily

### Step 4: Add to Your .env.local File

Open `.env.local` and add:

```bash
# Replace with YOUR actual key:
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Step 5: Understand Pricing

**Cost per API call:**
- Simple query: ~$0.01 - $0.03
- Complex analysis: ~$0.05 - $0.15
- Average: ~$0.05 per conversation turn

**Model used:** GPT-4o (defined in `app/(main)/api/chat/route.ts`)

**Monthly cost estimate:**
- Light usage (10 queries/day): ~$15/month
- Moderate usage (50 queries/day): ~$75/month

**Monitor usage:**
- Dashboard: https://platform.openai.com/usage
- Real-time tracking
- Set alerts to avoid surprises

### ✅ OpenAI Setup Complete!

You now have:
- ✅ OpenAI account
- ✅ Billing set up
- ✅ API key created
- ✅ API key in `.env.local`
- ✅ Usage limits configured

---

## 🔍 Verify Your .env.local File

Your `.env.local` should now have all three required services:

```bash
# Base URL
BASE_URL=http://localhost:3000

# ==========================================
# SUPABASE - Database & Authentication
# ==========================================
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# ==========================================
# OPENAI - AI Assistant
# ==========================================
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# ==========================================
# GOOGLE EARTH ENGINE (Already configured)
# ==========================================
GCP_SERVICE_ACCOUNT_KEY='{"type":"service_account","project_id":"earth-copilot-test"...}'
```

---

## 🧪 Test Your Setup

### Test 1: Earth Engine (Already working)

```bash
npm run test:ee
```

Should show: ✅ "Earth Engine authenticated successfully"

### Test 2: Start the App

```bash
npm run dev
```

Should start without errors and show:
```
  ▲ Next.js 15.x.x
  - Local:        http://localhost:3000
```

### Test 3: Access the App

1. Open browser: http://localhost:3000

2. You should see the login page

3. Click "Sign up" and create a test account with your email

4. Verify email (check inbox)

5. Log in

6. You should see the Chat2Geo interface

### Test 4: Test Earth Engine API

Open: http://localhost:3000/api/gee-test

Should return JSON with:
```json
{
  "success": true,
  "message": "Google Earth Engine is working correctly! 🎉",
  ...
}
```

### Test 5: Try the AI Assistant

In the chat, type:
```
Hello! Can you help me analyze satellite imagery?
```

Should get a response from the AI assistant.

---

## 🎯 All Set!

You now have:
- ✅ Google Earth Engine (configured)
- ✅ Supabase (database + auth)
- ✅ OpenAI (AI assistant)
- ✅ All credentials in `.env.local`
- ✅ Database schema loaded
- ✅ Storage bucket created
- ✅ App running locally

You can now use Chat2Geo for geospatial analysis!

---

## 💰 Cost Summary

| Service | Cost | Notes |
|---------|------|-------|
| **Google Earth Engine** | FREE | Non-commercial use |
| **Supabase** | FREE | Up to 500MB database, 1GB storage |
| **OpenAI API** | ~$5-20/month | Pay-as-you-go, depends on usage |

**Total estimated monthly cost:** $5-20 (mainly OpenAI)

---

## 🔒 Security Notes

**Never share or commit:**
- ❌ Supabase anon key (though it's meant to be public)
- ❌ OpenAI API key
- ❌ GCP service account key
- ❌ Database password
- ❌ `.env.local` file

**The `.gitignore` already excludes:**
- `.env*` files
- `keys/` folder

**If you accidentally expose a key:**
1. Revoke it immediately in the respective dashboard
2. Create a new key
3. Update `.env.local`

---

## ❓ Troubleshooting

### "Cannot connect to Supabase"
- Check URL format: `https://xxxxx.supabase.co` (no trailing slash)
- Verify you copied the `anon` key, not `service_role`
- Restart dev server: `npm run dev`

### "OpenAI API error: 401 Unauthorized"
- Check API key starts with `sk-proj-` or `sk-`
- Verify billing is set up
- Try creating a new API key

### "User not authenticated"
- Make sure you created a user account in the app
- Check Supabase Authentication is enabled
- Verify email if required

### "Earth Engine timeout"
- Your service account is working - this is a data/network issue
- Try a smaller region or shorter date range

---

## 📞 Getting Help

- **Supabase docs:** https://supabase.com/docs
- **OpenAI docs:** https://platform.openai.com/docs
- **Earth Engine docs:** https://developers.google.com/earth-engine/
- **Project issues:** Open an issue on GitHub

---

## ✨ What's Next?

Now that everything is set up, try these:

1. **Upload vector data** - Import your own shapefiles/GeoJSON
2. **Run analyses** - Try NDVI, land cover, UHI analysis
3. **Build knowledge base** - Upload PDF documents for RAG queries
4. **Explore datasets** - Load various Earth Engine datasets
5. **Export results** - Generate reports and download data

Enjoy using Chat2Geo! 🌍🛰️
