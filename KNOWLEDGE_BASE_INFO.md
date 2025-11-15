# ⚠️ Knowledge Base Requires OpenAI

## Why You Need OpenAI API Key

Your Chat2Geo is now using **Google Gemini** for the AI chat assistant (FREE!), but the **Knowledge Base** feature still needs **OpenAI** for document embeddings.

### What Are Embeddings?

Embeddings convert your PDF documents into numerical vectors so the AI can search and understand them. Google Gemini doesn't provide an embedding API yet through LangChain.

---

## Option 1: Add OpenAI API Key (Recommended)

**Cost:** Very cheap! ~$0.0001 per page (~$0.01 for a 100-page document)

### Get OpenAI API Key:

1. Go to: https://platform.openai.com
2. Sign up (same process as before)
3. Add $5 credit (will last a very long time for embeddings)
4. Create API key
5. Add to `.env.local`:

```bash
OPENAI_API_KEY=sk-proj-your-key-here
```

### Why It's Worth It:

- **Very cheap**: Embeddings cost almost nothing
- **Knowledge Base**: Upload PDFs and ask questions
- **RAG queries**: Combine documents with geospatial analysis
- OpenAI has the best embedding models

---

## Option 2: Skip Knowledge Base (Free)

You can use Chat2Geo without the Knowledge Base feature:

**What still works:**
- ✅ Google Earth Engine analyses (NDVI, Land Cover, etc.)
- ✅ AI chat with Gemini (FREE)
- ✅ Map visualization
- ✅ Time series
- ✅ All geospatial features

**What won't work:**
- ❌ Upload PDF documents
- ❌ Ask questions about your documents
- ❌ RAG (Retrieval Augmented Generation)

The app will now run without OpenAI key, but you'll see a warning about Knowledge Base being disabled.

---

## Current Configuration

Your `.env.local` now has:

```bash
# Chat AI - Using Gemini (FREE)
GOOGLE_GENERATIVE_AI_API_KEY=AIzaSyAKTbH2nfqwp4lTmvSXzvbd4yRer2EoGe0

# Document Embeddings - Needs OpenAI (optional)
OPENAI_API_KEY=                    # ← Add your key here if you want Knowledge Base
```

---

## Cost Comparison

| Feature | Service | Cost |
|---------|---------|------|
| **AI Chat** | Google Gemini | FREE (1M requests/month) |
| **Earth Engine** | Google GEE | FREE (non-commercial) |
| **Embeddings** | OpenAI | ~$0.13 per 1000 pages |
| **Database** | Supabase | FREE (500MB) |

**For embeddings only:** $5 credit = ~38,000 document pages!

---

## Recommendation

1. **Start without OpenAI** - Try the app, use all Earth Engine features
2. **If you need Knowledge Base** - Add $5 to OpenAI for embeddings
3. **Most features work for FREE** - Only Knowledge Base needs OpenAI

---

## Next Steps

### To use WITHOUT Knowledge Base:

1. Restart your dev server:
   ```bash
   # Press Ctrl+C to stop
   npm run dev
   ```

2. The app will start with a warning (this is OK):
   ```
   ⚠️  OpenAI API key not found. Knowledge Base feature will be disabled.
   ```

3. Visit http://localhost:3000 and use all other features!

### To enable Knowledge Base:

1. Get OpenAI API key from https://platform.openai.com
2. Add to `.env.local`:
   ```bash
   OPENAI_API_KEY=sk-proj-your-actual-key
   ```
3. Restart dev server
4. Upload PDFs and ask questions!

---

## Summary

✅ **Working with Gemini only:**
- AI chat
- Earth Engine analysis
- Maps
- Time series
- All geospatial features

⏸️ **Requires OpenAI (optional):**
- Knowledge Base
- Document uploads
- RAG queries

**Your choice!** The app works great without Knowledge Base. 🎉
