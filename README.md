# Chhattisgarh Social Listening Tool

A comprehensive news intelligence and sentiment analysis platform built with React, TypeScript, and modern UI components. Monitor news sentiment for Chhattisgarh, track emerging issues, and gain actionable insights from real-time news data.

![Intelligence Dashboard](https://img.shields.io/badge/Status-Production%20Ready-success)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Vite](https://img.shields.io/badge/Vite-6.3.5-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.12-cyan)

## 🚀 Features

### 📊 **Main Dashboard**
- **Real-time KPI Metrics**
  - Positive/Negative Narrative Index
  - Issue Intensity Score
  - Governance Risk Score
- **Issue Spike Alerts** - Real-time trending issues
- **Recent News Feed** - Latest scraped articles with sentiment
- **Share of Voice** - Keyword mention distribution

### 📰 **News Feed**
- Browse all scraped news articles
- Filter by sentiment (positive/negative/neutral)
- Filter by category and district
- Search across titles, content, and keywords
- Real-time sentiment indicators
- Direct links to original articles

### 📈 **Sentiment Analysis**
- **Comprehensive Charts**
  - Sentiment distribution pie chart
  - Sentiment trend over time (line chart)
  - Average sentiment score (area chart)
  - Sentiment by category (bar chart)
- Summary statistics and metrics
- Visual trend indicators

### 🔥 **Emerging Issues Tracker**
- Track trending topics and issues
- Real-time trend indicators (rising/declining)
- Sentiment analysis per issue
- Related articles view
- Critical alerts for high-risk issues

### 🗺️ **District Heatmap**
- Geographic sentiment visualization
- Color-coded district cards by sentiment
- Comprehensive district metrics
- Positive/Negative/Neutral breakdowns
- Sortable by sentiment or article count
- Interactive hover effects

### ☁️ **Word Cloud**
- Interactive word cloud visualization
- Dynamic word sizing by frequency
- Sentiment-based color coding
- Top keywords by sentiment (Positive/Negative/Neutral)
- Complete keyword analytics table
- Filter by sentiment type

### #️⃣ **Keywords Management**
- Add/remove monitoring keywords
- Enable/disable keyword tracking
- View article counts per keyword
- Manual scraping triggers
- Last scraped timestamps

### 🎨 **Additional Features**
- Dark mode support
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Toast notifications
- Clean, modern UI with shadcn/ui components

---

## 🛠️ Tech Stack

### **Core**
- **React 18.3.1** - UI library
- **TypeScript** - Type safety
- **Vite 6.3.5** - Build tool & dev server

### **Styling**
- **Tailwind CSS 4.1.12** - Utility-first CSS
- **shadcn/ui** - Component library
- **Radix UI** - Accessible component primitives
- **Framer Motion** - Animations

### **Data Visualization**
- **Recharts** - Charts and graphs
- **Lucide React** - Icon library

### **State & Forms**
- React Hooks (useState, useEffect)
- React Hook Form

---

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- npm or pnpm

### Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd cg-social-listening

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

---

## 🎯 Usage

### 1. **Login**
The app includes a mock authentication system. Enter any credentials to log in.

### 2. **Navigate the Dashboard**
- Use the sidebar to navigate between different modules
- Dashboard shows overview metrics and recent activity
- Click on any metric or section to view detailed analysis

### 3. **Explore News**
- Visit "News Feed" to browse all articles
- Use filters to narrow down by sentiment, category, or keywords
- Search for specific topics or keywords

### 4. **Analyze Sentiment**
- Go to "Sentiment Analysis" for comprehensive charts
- View trends over time and by category
- Export insights (coming soon)

### 5. **Track Issues**
- Visit "Emerging Issues" to see trending topics
- Click on any issue to see related articles
- Monitor critical alerts

### 6. **Manage Keywords**
- Go to "Keywords" to configure monitoring
- Add new keywords to track
- Toggle keywords on/off as needed
- Manually trigger scraping

---

## 📂 Project Structure

```
src/
├── app/
│   └── App.tsx                 # Main app component with routing
├── components/
│   ├── modules/                # Page-level components
│   │   ├── Dashboard.tsx       # Main dashboard
│   │   ├── NewsFeed.tsx        # News articles list
│   │   ├── SentimentAnalysis.tsx # Charts and analytics
│   │   ├── EmergingIssues.tsx  # Trending issues tracker
│   │   ├── DistrictHeatmap.tsx # Geographic sentiment
│   │   ├── WordCloud.tsx       # Keyword frequency
│   │   └── KeywordsModule.tsx  # Keyword management
│   ├── shared/                 # Shared components
│   │   ├── Auth.tsx            # Login component
│   │   └── Settings.tsx        # Settings page
│   └── ui/                     # shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── badge.tsx
│       └── ... (46 components)
├── constants/
│   └── navigation.ts           # Navigation configuration
├── services/
│   └── mockData.ts             # Mock data & API functions
├── styles/
│   ├── index.css               # Main styles
│   ├── theme.css               # Design tokens
│   └── tailwind.css            # Tailwind config
├── types/
│   └── index.ts                # TypeScript types
└── main.tsx                    # App entry point
```

---

## 🔌 Backend Integration

### Connect to Django REST API

Replace mock data services in `src/services/mockData.ts` with real API calls:

```typescript
// Example: Replace mock function with real API
export const fetchNewsArticles = async (keyword?: string): Promise<NewsArticle[]> => {
  const params = keyword ? `?keyword=${keyword}` : '';
  const response = await fetch(`${API_BASE_URL}/api/news/${params}`);
  return response.json();
};

export const fetchKPIMetrics = async (): Promise<KPIMetrics> => {
  const response = await fetch(`${API_BASE_URL}/api/kpis/`);
  return response.json();
};
```

### Required API Endpoints

Your Django backend should provide:

- `GET /api/news/` - Get news articles
- `GET /api/news/?keyword={keyword}` - Filter by keyword
- `GET /api/kpis/` - Get KPI metrics
- `GET /api/sentiment/` - Get sentiment data
- `GET /api/issues/` - Get emerging issues
- `GET /api/districts/` - Get district sentiment
- `GET /api/keywords/` - Get keyword configs
- `POST /api/keywords/` - Add new keyword
- `PATCH /api/keywords/{id}/` - Update keyword
- `DELETE /api/keywords/{id}/` - Delete keyword

### Authentication

Update `src/components/shared/Auth.tsx` to connect to your Django auth endpoint:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    localStorage.setItem('token', data.token);
    onLogin();
  } catch (error) {
    console.error('Login failed:', error);
  } finally {
    setLoading(false);
  }
};
```

---

## 🎨 Design System

The dashboard uses a comprehensive design system with:

- **Colors**: Light/dark mode support, OKLCH color space
- **Typography**: Nunito Sans font family
- **Components**: shadcn/ui with Radix UI primitives
- **Animations**: Framer Motion and Tailwind transitions

See `DESIGN_SYSTEM.md` for complete documentation.

---

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Deploy to Popular Platforms

#### **Vercel**
```bash
npm install -g vercel
vercel
```

#### **Netlify**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

#### **Docker**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

---

## 📊 Data Flow

```
User Input → Frontend State → Mock Data Service → Components
                                      ↓
                              (Replace with real API)
                                      ↓
                              Django REST API → Database
```

### Current Implementation (Mock Data)
- All data is generated from `src/services/mockData.ts`
- Simulates API delays with `setTimeout`
- Perfect for frontend development and testing

### Production Implementation (Django)
- Replace mock functions with `fetch` or `axios` calls
- Add authentication headers
- Handle errors and loading states
- Implement data caching if needed

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_RAPIDAPI_KEY=your_rapidapi_key
```

Access in code:

```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- **shadcn/ui** - Beautiful component library
- **Radix UI** - Accessible primitives
- **Tailwind CSS** - Utility-first CSS
- **Recharts** - Charting library
- **Lucide Icons** - Icon library

---

## 📧 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: your-email@example.com

---

## 🗺️ Roadmap

- [x] District heatmap visualization ✅
- [x] Word cloud component ✅
- [ ] Real-time WebSocket updates
- [ ] Export reports (PDF, CSV)
- [ ] Advanced filtering and search
- [ ] Twitter integration
- [ ] Email alerts
- [ ] Multi-language support
- [ ] Custom dashboards
- [ ] Data export API
- [ ] Mobile app
- [ ] API rate limiting

---

**Built with ❤️ for Chhattisgarh news intelligence and governance monitoring**
