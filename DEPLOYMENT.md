# SaintVisionAI Deployment Guide

## 🚀 Vercel Deployment (Recommended)

### Quick Deploy

1. **Connect GitHub repo** to Vercel
2. **Import** `Saint-Visions/builder-stellar-haven`
3. **Add Environment Variables** in Vercel dashboard:

```env
# Database
DATABASE_URL=postgresql://saintsaladmin:Ayden0428%24%24@saintsal-postgres-db.postgres.database.azure.com:5432/cookin?sslmode=require

# Stripe
STRIPE_SECRET_KEY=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
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_51RAfTZFZsXxBWnjQS7I98SC6Bq6PUWb8GsOB6K061FNStjfMgn2khsrSrrqDuZZrkA6vi3rOK5FthNAInW1Bhx4L00aAznwNJv

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://nivrmhkdgtmmbtswyvey.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5pdnJtaGtkZ3RtbWJ0c3d5dmV5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY1MTA1MjEsImV4cCI6MjA2MjA4NjUyMX0.Y0lx7FA97zV3GkKAmu_5aV8Bz98AYyqvHdHEau6Tvfc

# Azure AI
AZURE_CLIENT_ENDPOINT=https://saintvisionai-cookin-kn-resource.services.ai.azure.com/api/projects/saintvisionai-cookin-kn-project
AZURE_AGENT_ID=asst_cTRgZj9OwBOMrs6kXwVArken
AZURE_CLIENT_API=AZOjiLCRd1M7CKa7WEGbvViHDSRNhHdea4KPBIt7h4yVunQSe4eJJQQJ99BGACYeBjFXJ3w3AAAAACOGdGdL

# OpenAI
OPENAI_API_KEY=G0f6y4lY0ieDhN4ciPFfm2y2DNDIvU1VZY2AHiWKPzQXH7mZkFC3JQQJ99BGACYeBjFXJ3w3AAABACOG9Ud7
OPENAI_ENDPOINT=https://saintvisionai-cookin-knowledge-101.openai.azure.com/

# Speech & Voice
AZURE_SPEECH_API_KEY=7cTMoRs0hDTpn5NRV8TAaYcublsALOziGxrsOPJsTtbVWfAQ8RuwJQQJ99BGAC4f1cMXJ3w3AAAAACOG3CBB
ASSEMBLYAI_API_KEY=40bdc903d2da47fa861e86eb0e3c5622
```

4. **Deploy** - Vercel will automatically build and deploy!

### Build Commands (Auto-detected)

- **Build Command**: `npm run vercel-build`
- **Output Directory**: `dist/spa`
- **Install Command**: `npm install`

## 🎯 What Works After Deployment

- ✅ Full SaintVisionAI platform
- ✅ Real Stripe payments ($17/mo)
- ✅ Voice & speech features
- ✅ File upload & drag/drop
- ✅ Mobile PWA ready
- ✅ Your authentication system

## 📱 Mobile App Deployment

The PWA manifest is ready for:

- **Google Play Store** (via TWA)
- **Apple App Store** (via PWA support)
- **Direct install** from browser

## 🔧 Troubleshooting

If deployment fails:

1. Check environment variables are set
2. Ensure Node.js 18+ is selected
3. Verify build logs in Vercel dashboard

**Your SaintVisionAI platform is production-ready!** 🚀
