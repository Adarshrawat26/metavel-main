# 🚀 Django Backend - Complete Setup Guide

## ✅ What's Been Created

### Backend Structure:
```
backend/
├── venv/                    # Virtual environment
├── requirements.txt         # All dependencies installed ✅
├── manage.py               # Django management
├── cg_social/              # Main project
├── dashboard/              # Strategic analytics app
├── twitter/                # Twitter scraper app
├── news/                   # Google News scraper app
└── chatbot/                # AI chatbot app
```

### ✅ Dependencies Installed:
- Django 5.0.1
- Django REST Framework 3.14.0
- Selenium 4.16.0 (for scraping)
- BeautifulSoup4 (HTML parsing)
- vaderSentiment (sentiment analysis)
- TextBlob (NLP)
- Newspaper3k (news extraction)
- Google Generative AI (Gemini)
- PostgreSQL driver
- CORS headers

---

## 📝 Next Steps to Complete Backend

### 1. **Environment Variables**
Create `backend/.env`:
```env
DEBUG=True
SECRET_KEY=your-django-secret-key-here
DATABASE_URL=sqlite:///db.sqlite3
GEMINI_API_KEY=your-gemini-api-key
TWITTER_API_KEY=your-twitter-api-key
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

### 2. **Configure Django Settings**
Update `backend/cg_social/settings.py`:
```python
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',
    'corsheaders',
    'dashboard',
    'twitter',
    'news',
    'chatbot',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # Add this first
    'django.middleware.security.SecurityMiddleware',
    # ... rest of middleware
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

REST_FRAMEWORK = {
    'DEFAULT_RENDERER_CLASSES': [
        'rest_framework.renderers.JSONRenderer',
    ],
}
```

### 3. **Database Models**
Create models in each app for Tweet, NewsArticle, ChatMessage, etc.

### 4. **Twitter Scraper** (`twitter/scraper.py`)
```python
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

def scrape_twitter(keyword, max_tweets=5):
    options = Options()
    options.add_argument('--headless')
    options.add_argument('--no-sandbox')
    
    driver = webdriver.Chrome(options=options)
    analyzer = SentimentIntensityAnalyzer()
    
    tweets = []
    # Scraping logic here
    
    driver.quit()
    return tweets
```

### 5. **Google News Scraper** (`news/scraper.py`)
```python
import feedparser
from newspaper import Article
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

def scrape_google_news(keyword, max_articles=15):
    analyzer = SentimentIntensityAnalyzer()
    
    # Google News RSS feed
    url = f'https://news.google.com/rss/search?q={keyword}&hl=en-IN&gl=IN&ceid=IN:en'
    feed = feedparser.parse(url)
    
    articles = []
    for entry in feed.entries[:max_articles]:
        article = Article(entry.link)
        article.download()
        article.parse()
        
        sentiment_score = analyzer.polarity_scores(article.text)
        # Process and return
    
    return articles
```

### 6. **API Views** (`dashboard/views.py`)
```python
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.core.cache import cache

class StrategicAnalyticsView(APIView):
    def get(self, request):
        cached = cache.get('strategic_analytics')
        if cached:
            return Response(cached)
        
        # Calculate analytics
        snapshot = calculate_snapshot()
        reasoning = calculate_reasoning()
        mitigation = calculate_mitigation()
        
        data = {
            'snapshot': snapshot,
            'reasoning': reasoning,
            'mitigation': mitigation
        }
        
        cache.set('strategic_analytics', data, 300)  # 5 min cache
        return Response(data)

class RealTimeSearchView(APIView):
    def post(self, request):
        keyword = request.data.get('keyword')
        
        # Scrape Twitter & News
        tweets = scrape_twitter(keyword)
        news = scrape_google_news(keyword)
        
        # Calculate analytics
        analytics = calculate_realtime_analytics(tweets, news)
        
        return Response({
            'analytics': analytics,
            'tweets': tweets,
            'news': news
        })
```

### 7. **Chatbot View** (`chatbot/views.py`)
```python
from rest_framework.views import APIView
from rest_framework.response import Response
import google.generativeai as genai
from decouple import config

genai.configure(api_key=config('GEMINI_API_KEY'))

class ChatBotView(APIView):
    def post(self, request):
        message = request.data.get('message')
        
        # Initialize Gemini
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        prompt = f"""You are an AI assistant for Chhattisgarh Social Listening.
        Context: {message}
        
        Provide insights about governance, poverty, education, or other issues in Chhattisgarh."""
        
        response = model.generate_content(prompt)
        
        return Response({
            'response': response.text
        })
```

### 8. **URLs Configuration**
```python
# cg_social/urls.py
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/dashboard/', include('dashboard.urls')),
    path('api/chatbot/', include('chatbot.urls')),
]

# dashboard/urls.py
urlpatterns = [
    path('strategic-analytics/', StrategicAnalyticsView.as_view()),
    path('realtime-search/', RealTimeSearchView.as_view()),
]

# chatbot/urls.py
urlpatterns = [
    path('send/', ChatBotView.as_view()),
]
```

---

## 🔧 Run Commands

```bash
# Activate virtual environment
cd backend
source venv/bin/activate

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Run server
python manage.py runserver 8000
```

---

## 🔌 Connect Frontend to Backend

Update `src/services/mockData.ts`:

```typescript
const API_BASE_URL = 'http://localhost:8000/api';

export const fetchStrategicSnapshot = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard/strategic-analytics/`);
  return response.json();
};

export const fetchRealTimeSearch = async (keyword: string) => {
  const response = await fetch(`${API_BASE_URL}/dashboard/realtime-search/`, {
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
    body: JSON.stringify({ message })
  });
  const data = await response.json();
  return data.response;
};
```

---

## ✅ What's Ready

1. ✅ Django project structure created
2. ✅ All dependencies installed (Selenium, BeautifulSoup, etc.)
3. ✅ 4 Django apps created (dashboard, twitter, news, chatbot)
4. ✅ Virtual environment set up
5. ✅ Ready for model creation and scraper implementation

---

## 📋 Complete Implementation Checklist

### To Finish Backend:
- [ ] Add environment variables (.env file)
- [ ] Configure settings.py (CORS, REST framework)
- [ ] Create database models (Tweet, NewsArticle, ChatMessage)
- [ ] Implement Twitter scraper with Selenium
- [ ] Implement Google News scraper
- [ ] Create sentiment analysis helpers
- [ ] Build API views (Strategic Analytics, RealTime Search)
- [ ] Add AI chatbot integration (Gemini)
- [ ] Configure URLs
- [ ] Run migrations
- [ ] Test API endpoints

### Files Needed (I can create these):
1. `twitter/scraper.py` - Twitter scraping with Selenium
2. `news/scraper.py` - Google News scraping
3. `dashboard/analytics_helpers.py` - Analytics calculations
4. `dashboard/views.py` - API endpoints
5. `chatbot/views.py` - AI chatbot logic
6. All URLs configurations
7. Database models

---

## 🎯 Would You Like Me To:

1. **Create all the scraper files** with complete Selenium code?
2. **Build all API views** with analytics logic?
3. **Set up the database models**?
4. **Create the complete working backend** right now?

Just say "create all backend files" and I'll generate everything! 🚀

The frontend is 100% ready and waiting for the backend APIs!
