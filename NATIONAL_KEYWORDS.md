# 🇮🇳 National Keywords for All-India Coverage

## Recommended Keywords to Scrape:

### **Major Cities (10):**
```bash
curl http://127.0.0.1:8000/api/news/scrape/delhi/
curl http://127.0.0.1:8000/api/news/scrape/mumbai/
curl http://127.0.0.1:8000/api/news/scrape/bangalore/
curl http://127.0.0.1:8000/api/news/scrape/chennai/
curl http://127.0.0.1:8000/api/news/scrape/kolkata/
curl http://127.0.0.1:8000/api/news/scrape/hyderabad/
curl http://127.0.0.1:8000/api/news/scrape/pune/
curl http://127.0.0.1:8000/api/news/scrape/ahmedabad/
curl http://127.0.0.1:8000/api/news/scrape/jaipur/
curl http://127.0.0.1:8000/api/news/scrape/lucknow/
```

### **National Topics (15):**
```bash
# Governance & Policy
curl http://127.0.0.1:8000/api/news/scrape/india%20governance/
curl http://127.0.0.1:8000/api/news/scrape/budget/
curl http://127.0.0.1:8000/api/news/scrape/policy/
curl http://127.0.0.1:8000/api/news/scrape/election/
curl http://127.0.0.1:8000/api/news/scrape/parliament/

# Social Issues
curl http://127.0.0.1:8000/api/news/scrape/poverty/
curl http://127.0.0.1:8000/api/news/scrape/education/
curl http://127.0.0.1:8000/api/news/scrape/healthcare/
curl http://127.0.0.1:8000/api/news/scrape/unemployment/

# Economic
curl http://127.0.0.1:8000/api/news/scrape/economy/
curl http://127.0.0.1:8000/api/news/scrape/farmers/
curl http://127.0.0.1:8000/api/news/scrape/infrastructure/

# Other
curl http://127.0.0.1:8000/api/news/scrape/climate/
curl http://127.0.0.1:8000/api/news/scrape/technology/
curl http://127.0.0.1:8000/api/news/scrape/startup/
```

### **Regional Keywords:**
```bash
# North India
curl http://127.0.0.1:8000/api/news/scrape/punjab/
curl http://127.0.0.1:8000/api/news/scrape/haryana/
curl http://127.0.0.1:8000/api/news/scrape/rajasthan/
curl http://127.0.0.1:8000/api/news/scrape/uttar%20pradesh/

# South India
curl http://127.0.0.1:8000/api/news/scrape/karnataka/
curl http://127.0.0.1:8000/api/news/scrape/tamil%20nadu/
curl http://127.0.0.1:8000/api/news/scrape/kerala/
curl http://127.0.0.1:8000/api/news/scrape/andhra%20pradesh/

# East India
curl http://127.0.0.1:8000/api/news/scrape/west%20bengal/
curl http://127.0.0.1:8000/api/news/scrape/odisha/
curl http://127.0.0.1:8000/api/news/scrape/bihar/
curl http://127.0.0.1:8000/api/news/scrape/jharkhand/

# West India
curl http://127.0.0.1:8000/api/news/scrape/maharashtra/
curl http://127.0.0.1:8000/api/news/scrape/gujarat/
curl http://127.0.0.1:8000/api/news/scrape/goa/
```

---

## 🚀 Quick Start Script:

Run this to populate your dashboard with India-wide data:

```bash
#!/bin/bash
# scrape_india_data.sh

echo "🇮🇳 Scraping All-India Data..."

# Major Cities
for city in delhi mumbai bangalore chennai kolkata hyderabad pune ahmedabad
do
  echo "Scraping $city..."
  curl -s "http://127.0.0.1:8000/api/news/scrape/$city/" > /dev/null
  sleep 30  # Wait 30 seconds between scrapes
done

# National Topics
for topic in governance poverty education healthcare farmers infrastructure
do
  echo "Scraping $topic..."
  curl -s "http://127.0.0.1:8000/api/news/scrape/$topic/" > /dev/null
  sleep 30
done

echo "✅ Done! Check your dashboard at http://localhost:5174"
```

---

## 📊 Expected Results:

- **~450 articles** across India
- **30+ keywords** covering major cities and topics
- **State-wise sentiment** data ready
- **National KPIs** calculated
- **Heatmap** showing all India coverage

---

Total scraping time: ~15-20 minutes for full national coverage!
