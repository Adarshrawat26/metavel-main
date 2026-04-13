# 🎉 Django Backend - Complete & Ready!

## ✅ What's Been Built

### 🏗️ Complete Backend Structure:
```
backend/
├── cg_social/              # Main Django project
│   ├── settings.py         # ✅ Configured with CORS, REST, Cache
│   └── urls.py             # ✅ All API routes configured
├── news/                   # News scraping app
│   ├── models.py           # ✅ NewsArticle, Keyword models
│   ├── scraper.py          # ✅ Google News RSS + Newspaper3k scraper
│   ├── analytics.py        # ✅ KPI calculations, sentiment analysis
│   ├── views.py            # ✅ All API endpoints
│   ├── urls.py             # ✅ Routes configured
│   └── admin.py            # ✅ Django admin panel
├── twitter/                # Twitter scraping app
│   ├── models.py           # ✅ Tweet model
│   ├── scraper.py          # ✅ TwitterAPI.io integration
│   ├── views.py            # ✅ Twitter + Real-time search APIs
│   ├── urls.py             # ✅ Routes configured
│   └── admin.py            # ✅ Django admin panel
├── chatbot/                # AI Chatbot app
│   ├── models.py           # ✅ ChatMessage model
│   ├── views.py            # ✅ Gemini AI integration
│   ├── urls.py             # ✅ Routes configured
│   └── admin.py            # ✅ Django admin panel
├── dashboard/              # Strategic analytics app
│   ├── views.py            # ✅ Dashboard aggregation
│   └── urls.py             # ✅ Routes configured
├── .env                    # ✅ All API keys configured
├── requirements.txt        # ✅ All dependencies
└── db.sqlite3              # ✅ Database created & migrated
```

---

## 🚀 API Endpoints (All Ready!)

### 📰 **News Endpoints**

#### 1. Scrape Fresh News (Slow ~1 min)
```
GET http://127.0.0.1:8000/api/news/scrape/<keyword>/
```
**Example:** `http://127.0.0.1:8000/api/news/scrape/farmers/`

**What it does:**
- Scrapes 15 fresh articles from Google News
- Analyzes sentiment with VADER
- Auto-categorizes articles
- Saves to database
- Returns: `{articles_scraped, articles_saved, message}`

#### 2. View Stored News (Instant ⚡)
```
GET http://127.0.0.1:8000/api/news/view/<keyword>/
```
**Example:** `http://127.0.0.1:8000/api/news/view/farmers/`

**What it does:**
- Reads from database (instant)
- Returns articles + KPI metrics
- Cached for 5 minutes
- Returns: `{keyword, articles[], kpis{}}`

#### 3. Get KPIs Only
```
GET http://127.0.0.1:8000/api/news/kpis/
GET http://127.0.0.1:8000/api/news/kpis/<keyword>/
```
**Returns:** All KPI metrics (narrative index, issue intensity, risk score, etc.)

#### 4. Dashboard Data
```
POST http://127.0.0.1:8000/api/news/dashboard/
Body: {"keywords": ["poverty", "farmers", "healthcare"]}
```
**Returns:** Combined analytics for multiple keywords

#### 5. District Heatmap
```
GET http://127.0.0.1:8000/api/news/heatmap/
```
**Returns:** District-wise sentiment breakdown

#### 6. Word Cloud
```
GET http://127.0.0.1:8000/api/news/wordcloud/
GET http://127.0.0.1:8000/api/news/wordcloud/?keyword=farmers
```
**Returns:** Top 50 words with frequency counts

#### 7. Emerging Issues
```
GET http://127.0.0.1:8000/api/news/emerging/
```
**Returns:** Top 10 trending issues (last 7 days)

#### 8. Keyword Management
```
GET    http://127.0.0.1:8000/api/news/keywords/        # List all
POST   http://127.0.0.1:8000/api/news/keywords/        # Add keyword
DELETE http://127.0.0.1:8000/api/news/keywords/        # Remove keyword
```

---

### 🐦 **Twitter Endpoints**

#### 1. Scrape Tweets
```
GET http://127.0.0.1:8000/api/twitter/scrape/<keyword>/
```
**Example:** `http://127.0.0.1:8000/api/twitter/scrape/farmers/`

**Uses TwitterAPI.io** with your API key to scrape 20 tweets

#### 2. View Stored Tweets (Instant ⚡)
```
GET http://127.0.0.1:8000/api/twitter/view/<keyword>/
```
**Returns:** All stored tweets for keyword

#### 3. Real-Time Search
```
POST http://127.0.0.1:8000/api/twitter/realtime/
Body: {"keyword": "farmers"}
```
**Returns:**
```json
{
  "analytics": {
    "total_volume": 150,
    "at_risk_conversations": 23,
    "avg_engagement": 45.2,
    "gap_ratio": 0.75,
    "sentiment_breakdown": {...}
  },
  "tweets": [...],
  "news": [...]
}
```

---

### 🤖 **Chatbot Endpoints**

#### 1. Send Message
```
POST http://127.0.0.1:8000/api/chatbot/send/
Body: {
  "message": "What are the main issues in Chhattisgarh?",
  "session_id": "user123"
}
```
**Uses Google Gemini 2.5 Flash** (your API key)

**Returns:**
```json
{
  "response": "Based on the recent data...",
  "session_id": "user123"
}
```

#### 2. Get Chat History
```
GET http://127.0.0.1:8000/api/chatbot/history/?session_id=user123
```

#### 3. Clear History
```
DELETE http://127.0.0.1:8000/api/chatbot/history/?session_id=user123
```

---

### 📊 **Dashboard Endpoints**

#### Strategic Analytics
```
GET http://127.0.0.1:8000/api/dashboard/strategic/
```
**Returns:**
- Overall KPIs
- Top 5 spike alerts
- Top 5 emerging issues
- Recent news (15 articles)
- Share of voice

---

## 🎯 Quick Start Guide

### 1. Start the Backend Server
```bash
cd backend
source venv/bin/activate
python manage.py runserver 8000
```

### 2. Test the APIs

**Scrape some news first:**
```bash
curl http://127.0.0.1:8000/api/news/scrape/farmers/
```
Wait ~1 minute for it to scrape 15 articles.

**View the scraped data (instant):**
```bash
curl http://127.0.0.1:8000/api/news/view/farmers/
```

**Test the chatbot:**
```bash
curl -X POST http://127.0.0.1:8000/api/chatbot/send/ \
  -H "Content-Type: application/json" \
  -d '{"message": "What are the main governance issues?"}'
```

### 3. Access Django Admin Panel
```bash
# Create superuser first
python manage.py createsuperuser

# Then visit:
http://127.0.0.1:8000/admin/
```

View and manage:
- News Articles
- Tweets
- Keywords
- Chat Messages

---

## 🔌 Connect Frontend to Backend

Update `src/services/mockData.ts`:

```typescript
const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Replace mock functions with real API calls

export const fetchStrategicSnapshot = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard/strategic/`);
  return response.json();
};

export const fetchRealTimeSearch = async (keyword: string) => {
  const response = await fetch(`${API_BASE_URL}/twitter/realtime/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ keyword })
  });
  return response.json();
};

export const sendChatMessage = async (message: string) => {
  const response = await fetch(`${API_BASE_URL}/chatbot/send/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, session_id: 'user1' })
  });
  const data = await response.json();
  return data.response;
};

export const fetchNewsArticles = async (keyword: string = '') => {
  const url = keyword 
    ? `${API_BASE_URL}/news/view/${keyword}/`
    : `${API_BASE_URL}/news/dashboard/`;
  
  const response = await fetch(url, {
    method: keyword ? 'GET' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: keyword ? undefined : JSON.stringify({ keywords: [] })
  });
  
  return response.json();
};

export const fetchKPIMetrics = async (keyword?: string) => {
  const url = keyword 
    ? `${API_BASE_URL}/news/kpis/${keyword}/`
    : `${API_BASE_URL}/news/kpis/`;
  
  const response = await fetch(url);
  return response.json();
};

export const fetchDistrictSentiment = async () => {
  const response = await fetch(`${API_BASE_URL}/news/heatmap/`);
  const data = await response.json();
  return data.districts;
};

export const fetchWordCloudData = async (keyword?: string) => {
  const url = keyword 
    ? `${API_BASE_URL}/news/wordcloud/?keyword=${keyword}`
    : `${API_BASE_URL}/news/wordcloud/`;
  
  const response = await fetch(url);
  const data = await response.json();
  return data.words;
};

export const fetchEmergingIssues = async () => {
  const response = await fetch(`${API_BASE_URL}/news/emerging/`);
  const data = await response.json();
  return data.issues;
};

export const addKeyword = async (keyword: string) => {
  const response = await fetch(`${API_BASE_URL}/news/keywords/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ keyword })
  });
  return response.json();
};

export const scrapeKeyword = async (keyword: string) => {
  const response = await fetch(`${API_BASE_URL}/news/scrape/${keyword}/`);
  return response.json();
};
```

---

## ✅ What's Working

1. ✅ **Google News Scraper** - RSS + Newspaper3k (no API key needed)
2. ✅ **Twitter Scraper** - TwitterAPI.io integration (your API key configured)
3. ✅ **Sentiment Analysis** - VADER (no API key needed)
4. ✅ **AI Chatbot** - Google Gemini 2.5 Flash (your API key configured)
5. ✅ **Database** - SQLite (auto-created, migrations done)
6. ✅ **CORS** - Configured for frontend (localhost:5173)
7. ✅ **Caching** - 5-10 min caching for performance
8. ✅ **Admin Panel** - Full Django admin for data management

---

## 🎉 You're Ready to Launch!

### To Start Everything:

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate
python manage.py runserver 8000
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### First Steps:
1. Start backend server
2. Scrape some data: `http://127.0.0.1:8000/api/news/scrape/farmers/`
3. Test chatbot: Send a message via API
4. Connect frontend to backend APIs
5. Enjoy your live dashboard! 🎯

---

## 📝 Notes

- **Scraping is intentionally slow** (1 min) to be polite to servers
- **View endpoints are instant** - they read from the database
- **Always scrape first** before viewing a new keyword
- **Cache is 5-10 minutes** - data stays fresh but fast
- **All your API keys are configured** - ready to use!

🚀 **Your Chhattisgarh Social Listening Tool is LIVE!**
