# 🔌 Frontend Connection Guide

## Quick Steps to Connect React Frontend to Django Backend

### Current Status:
- ✅ Backend: Running at `http://127.0.0.1:8000`
- ✅ Frontend: Ready at `http://localhost:5173`
- ✅ Sample data: 15 articles about "chhattisgarh"

---

## Step 1: Update API Service

Replace the mock data functions in `src/services/mockData.ts`:

```typescript
// ADD THIS AT THE TOP
const API_BASE_URL = 'http://127.0.0.1:8000/api';

// REPLACE ALL MOCK FUNCTIONS WITH REAL API CALLS:

// 1. News Articles
export const fetchNewsArticles = async (keyword: string = ''): Promise<NewsArticle[]> => {
  try {
    if (keyword) {
      const response = await fetch(`${API_BASE_URL}/news/view/${keyword}/`);
      const data = await response.json();
      return data.articles || [];
    } else {
      const response = await fetch(`${API_BASE_URL}/news/dashboard/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keywords: [] })
      });
      const data = await response.json();
      return data.recent_news || [];
    }
  } catch (error) {
    console.error('Error fetching news:', error);
    return [];
  }
};

// 2. KPI Metrics
export const fetchKPIMetrics = async (keyword?: string): Promise<KPIMetrics> => {
  try {
    const url = keyword 
      ? `${API_BASE_URL}/news/kpis/${keyword}/`
      : `${API_BASE_URL}/news/kpis/`;
    
    const response = await fetch(url);
    const data = await response.json();
    return data.kpis || getEmptyKPIs();
  } catch (error) {
    console.error('Error fetching KPIs:', error);
    return getEmptyKPIs();
  }
};

// 3. Issue Spike Alerts
export const fetchIssueSpikeAlerts = async (): Promise<IssueSpikeAlert[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/news/dashboard/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keywords: [] })
    });
    const data = await response.json();
    return data.spike_alerts || [];
  } catch (error) {
    console.error('Error fetching spike alerts:', error);
    return [];
  }
};

// 4. District Sentiment
export const fetchDistrictSentiment = async (): Promise<DistrictSentiment[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/news/heatmap/`);
    const data = await response.json();
    return data.districts || [];
  } catch (error) {
    console.error('Error fetching district sentiment:', error);
    return [];
  }
};

// 5. Word Cloud Data
export const fetchWordCloudData = async (keyword?: string): Promise<WordCloudData[]> => {
  try {
    const url = keyword 
      ? `${API_BASE_URL}/news/wordcloud/?keyword=${keyword}`
      : `${API_BASE_URL}/news/wordcloud/`;
    
    const response = await fetch(url);
    const data = await response.json();
    return data.words || [];
  } catch (error) {
    console.error('Error fetching word cloud:', error);
    return [];
  }
};

// 6. Emerging Issues
export const fetchEmergingIssues = async (): Promise<EmergingIssue[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/news/emerging/`);
    const data = await response.json();
    return data.issues || [];
  } catch (error) {
    console.error('Error fetching emerging issues:', error);
    return [];
  }
};

// 7. Keywords
export const fetchKeywords = async (): Promise<KeywordConfig[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/news/keywords/`);
    const data = await response.json();
    return data.keywords || [];
  } catch (error) {
    console.error('Error fetching keywords:', error);
    return [];
  }
};

export const addKeyword = async (keyword: string): Promise<void> => {
  try {
    await fetch(`${API_BASE_URL}/news/keywords/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keyword })
    });
  } catch (error) {
    console.error('Error adding keyword:', error);
    throw error;
  }
};

export const deleteKeyword = async (keyword: string): Promise<void> => {
  try {
    await fetch(`${API_BASE_URL}/news/keywords/`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keyword })
    });
  } catch (error) {
    console.error('Error deleting keyword:', error);
    throw error;
  }
};

export const scrapeKeyword = async (keyword: string): Promise<void> => {
  try {
    const response = await fetch(`${API_BASE_URL}/news/scrape/${keyword}/`);
    const data = await response.json();
    console.log('Scrape result:', data);
  } catch (error) {
    console.error('Error scraping keyword:', error);
    throw error;
  }
};

// 8. Real-Time Search (Twitter + News)
export const fetchRealTimeSearch = async (keyword: string): Promise<RealTimeAnalytics> => {
  try {
    const response = await fetch(`${API_BASE_URL}/twitter/realtime/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keyword })
    });
    const data = await response.json();
    return data.analytics || getEmptyRealTimeAnalytics();
  } catch (error) {
    console.error('Error fetching real-time search:', error);
    return getEmptyRealTimeAnalytics();
  }
};

export const fetchTweets = async (keyword: string): Promise<Tweet[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/twitter/realtime/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keyword })
    });
    const data = await response.json();
    return data.tweets || [];
  } catch (error) {
    console.error('Error fetching tweets:', error);
    return [];
  }
};

// 9. Chatbot
export const sendChatMessage = async (message: string, history: ChatMessage[]): Promise<string> => {
  try {
    const response = await fetch(`${API_BASE_URL}/chatbot/send/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        message,
        session_id: 'user1'  // You can make this dynamic per user
      })
    });
    const data = await response.json();
    return data.response || 'Sorry, I could not process your request.';
  } catch (error) {
    console.error('Error sending chat message:', error);
    return 'Sorry, there was an error connecting to the chatbot.';
  }
};

// 10. Strategic Dashboard
export const fetchStrategicSnapshot = async (): Promise<StrategicSnapshot> => {
  try {
    const response = await fetch(`${API_BASE_URL}/dashboard/strategic/`);
    const data = await response.json();
    return data || getEmptyStrategicSnapshot();
  } catch (error) {
    console.error('Error fetching strategic snapshot:', error);
    return getEmptyStrategicSnapshot();
  }
};

// HELPER FUNCTIONS (add these)
function getEmptyKPIs(): KPIMetrics {
  return {
    totalVolume: 0,
    positivePercentage: 0,
    negativePercentage: 0,
    neutralPercentage: 0,
    narrativeIndex: 0,
    issueIntensity: 0,
    governanceRiskScore: 0,
    avgEngagement: 0
  };
}

function getEmptyRealTimeAnalytics(): RealTimeAnalytics {
  return {
    totalVolume: 0,
    atRiskConversations: 0,
    avgEngagement: 0,
    gapRatio: 0,
    sentimentBreakdown: { positive: 0, negative: 0, neutral: 0 }
  };
}

function getEmptyStrategicSnapshot(): StrategicSnapshot {
  return {
    kpis: getEmptyKPIs(),
    spike_alerts: [],
    recent_news: [],
    share_of_voice: []
  };
}
```

---

## Step 2: Test the Connection

1. **Start both servers:**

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

2. **Open browser:** http://localhost:5173

3. **Check browser console** for any CORS errors (should be none)

4. **Test the Dashboard:**
   - You should see real data from the 15 scraped articles
   - KPIs should show real metrics (60% negative, etc.)
   - News feed should show actual articles

---

## Step 3: Scrape More Data

To populate your dashboard with more keywords:

```bash
# In a new terminal:
curl http://127.0.0.1:8000/api/news/scrape/poverty/
curl http://127.0.0.1:8000/api/news/scrape/education/
curl http://127.0.0.1:8000/api/news/scrape/healthcare/
curl http://127.0.0.1:8000/api/news/scrape/farmers/
```

Each takes ~30 seconds to scrape 15 articles.

---

## Step 4: Test Each Feature

### Dashboard
- Should show real KPIs
- Should show spike alerts
- Should show recent news

### News Feed
- Click "News Feed" in sidebar
- Should display all scraped articles
- Search and filters work with real data

### Real-Time Monitor
- Enter a keyword (e.g., "chhattisgarh")
- Should show real-time analytics
- Tweets (if scraped) and news articles

### Chatbot
- Click chatbot icon
- Ask: "What are the main issues?"
- Should get AI response from Gemini

### District Heatmap
- Click "District Heatmap"
- Should show district sentiment data

### Word Cloud
- Click "Word Cloud"
- Should show top keywords from articles

### Keywords
- Click "Keywords"
- Add a new keyword
- Click "Scrape" to fetch data

---

## Troubleshooting

### CORS Errors?
- Backend `.env` has `CORS_ALLOWED_ORIGINS=http://localhost:5173`
- Check backend terminal for CORS logs

### 404 Errors?
- Backend running on port 8000?
- Check: `curl http://127.0.0.1:8000/api/news/keywords/`

### Empty Data?
- Scrape some data first!
- `curl http://127.0.0.1:8000/api/news/scrape/chhattisgarh/`

### Chatbot Not Working?
- Check Gemini API key in `backend/.env`
- Check backend logs for errors

---

## 🎉 That's It!

Your frontend should now be connected to the backend and showing **REAL DATA**!

Test everything and enjoy your live dashboard! 🚀
