# 🔍 DEBUG: Why Articles Show example.com

## 🎯 Quick Fix Steps:

### **Step 1: Open Browser Console**
1. Go to: http://localhost:5174
2. Press **F12** (or Cmd+Option+I on Mac)
3. Click the **Console** tab

### **Step 2: Refresh News Feed**
1. Go to **News Feed** in sidebar
2. Watch the console for logs

### **Step 3: Check Console Output**

You should see logs like:
```
🌐 API Call: fetchNewsArticles all articles
📡 Fetching from: http://127.0.0.1:8000/api/news/dashboard/
📦 Raw backend response: {recent_news: Array(20), ...}
✅ Got 20 articles from backend
🎯 First transformed article: {title: "Farmers oppose...", url: "https://news.google.com/..."}
```

---

## 🐛 Common Issues:

### **Issue 1: CORS Error**
**Console shows:**
```
Access to fetch at 'http://127.0.0.1:8000' has been blocked by CORS policy
```

**Fix:**
- Backend CORS is already configured
- Make sure backend is running on port 8000
- Check: `curl http://127.0.0.1:8000/api/news/dashboard/`

### **Issue 2: Backend Not Running**
**Console shows:**
```
❌ Error fetching news articles: Failed to fetch
⚠️ Falling back to mock data
```

**Fix:**
```bash
cd backend
source venv/bin/activate
python manage.py runserver 8000
```

### **Issue 3: No Articles in Database**
**Console shows:**
```
⚠️ No articles in backend response, using mock data
```

**Fix:**
```bash
curl http://127.0.0.1:8000/api/news/scrape/chhattisgarh/
curl http://127.0.0.1:8000/api/news/scrape/farmers/
```

---

## ✅ Expected Behavior:

### **If Everything Works:**
Console should show:
```
🌐 API Call: fetchNewsArticles all articles
📡 Fetching from: http://127.0.0.1:8000/api/news/dashboard/
✅ Got 20 articles from backend
🎯 First transformed article: {
  title: "Farmers oppose demolition of 743-year-old...",
  url: "https://news.google.com/rss/articles/CBMi3wF...",
  source: "The Hindu"
}
```

And articles should have **Google News URLs** not example.com!

---

## 🚀 Quick Test:

### **1. Check Backend Has Data:**
```bash
curl http://127.0.0.1:8000/api/news/dashboard/ \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"keywords":[]}'
```

Should return 20 articles with real URLs.

### **2. Check Frontend Can Reach Backend:**
Open browser console and run:
```javascript
fetch('http://127.0.0.1:8000/api/news/dashboard/', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({keywords: []})
})
.then(r => r.json())
.then(d => console.log('Backend response:', d))
```

Should show 20 articles.

### **3. Refresh Frontend:**
1. Hard refresh: **Ctrl+Shift+R** (or Cmd+Shift+R)
2. Check console logs
3. Articles should now show real URLs

---

## 📝 What I Just Added:

### **Enhanced Logging:**
- 🌐 Shows API call details
- 📡 Shows fetch URL
- 📦 Shows raw backend response
- ✅ Shows article count
- 🎯 Shows first article details
- ❌ Shows errors clearly

Now you can see **exactly** what's happening!

---

## 🎯 Next Steps:

1. **Open http://localhost:5174**
2. **Press F12** to open console
3. **Go to News Feed**
4. **Check console logs**
5. **Share screenshot** of console if there's an error

The logs will tell us exactly what's wrong! 🔍
