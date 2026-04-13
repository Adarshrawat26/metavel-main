import type { 
  NewsArticle,
  Tweet,
  StrategicSnapshot,
  DistrictRisk,
  TopicEmotionData,
  PolicyIntervention,
  RealTimeAnalytics,
  ChatMessage,
  KPIMetrics,
  IssueSpikeAlert,
  DistrictSentiment,
  WordCloudData,
  EmergingIssue,
  KeywordConfig
} from "../types";

// Mock Tweets Data
export const mockTweets: Tweet[] = [
  {
    id: "1",
    username: "@CGCitizen1",
    content: "Great initiative by the government for tribal welfare programs in Bastar region. #Chhattisgarh #Development",
    likes: 45,
    retweets: 12,
    replies: 8,
    timestamp: "2024-02-19T10:30:00Z",
    sentiment: "positive",
    sentimentScore: 0.82,
    keywords: ["tribal", "welfare", "development"]
  },
  {
    id: "2",
    username: "@RaipurVoice",
    content: "Water shortage crisis in Raipur continues. Urgent action needed! #WaterCrisis #Chhattisgarh",
    likes: 189,
    retweets: 67,
    replies: 34,
    timestamp: "2024-02-19T09:15:00Z",
    sentiment: "negative",
    sentimentScore: -0.75,
    keywords: ["water", "crisis", "raipur"]
  },
  {
    id: "3",
    username: "@CGEducation",
    content: "New schools opened in rural areas improving education access for tribal children #Education #CG",
    likes: 78,
    retweets: 23,
    replies: 12,
    timestamp: "2024-02-19T08:45:00Z",
    sentiment: "positive",
    sentimentScore: 0.88,
    keywords: ["education", "tribal", "rural"]
  },
  {
    id: "4",
    username: "@FarmersCG",
    content: "Subsidy delays affecting farmers badly. Need immediate government attention. #Farmers #Chhattisgarh",
    likes: 234,
    retweets: 89,
    replies: 56,
    timestamp: "2024-02-19T07:30:00Z",
    sentiment: "negative",
    sentimentScore: -0.68,
    keywords: ["farmers", "subsidy", "agriculture"]
  },
  {
    id: "5",
    username: "@UrbanCG",
    content: "Smart city project in Raipur showing good progress. Modern infrastructure coming up!",
    likes: 156,
    retweets: 45,
    replies: 28,
    timestamp: "2024-02-19T06:20:00Z",
    sentiment: "positive",
    sentimentScore: 0.75,
    keywords: ["urban", "infrastructure", "development"]
  }
];

// Strategic Snapshot Data
export const mockStrategicSnapshot: StrategicSnapshot = {
  sentimentScore: 0.23,
  tribes: {
    Urban: 670,
    Tribal: 275,
    Farmer: 412,
    Women: 189,
    Education: 331
  },
  narrativeVelocity: "Normal",
  dataSource: "2,277 Items (DB)"
};

// District Risk Data - All India Coverage (Major States & Cities)
export const mockDistrictRisks: DistrictRisk[] = [
  // Major Metro Cities
  { district: "Delhi", riskPct: 28, level: "MEDIUM", articles: 450 },
  { district: "Mumbai", riskPct: 32, level: "MEDIUM", articles: 520 },
  { district: "Bangalore", riskPct: 18, level: "LOW", articles: 380 },
  { district: "Chennai", riskPct: 22, level: "MEDIUM", articles: 340 },
  { district: "Kolkata", riskPct: 35, level: "MEDIUM", articles: 310 },
  { district: "Hyderabad", riskPct: 20, level: "MEDIUM", articles: 290 },
  { district: "Pune", riskPct: 15, level: "LOW", articles: 250 },
  { district: "Ahmedabad", riskPct: 25, level: "MEDIUM", articles: 230 },
  { district: "Jaipur", riskPct: 24, level: "MEDIUM", articles: 200 },
  { district: "Lucknow", riskPct: 30, level: "MEDIUM", articles: 180 },
  
  // Major States  
  { district: "Maharashtra", riskPct: 27, level: "MEDIUM", articles: 580 },
  { district: "Karnataka", riskPct: 19, level: "LOW", articles: 420 },
  { district: "Tamil Nadu", riskPct: 23, level: "MEDIUM", articles: 390 },
  { district: "West Bengal", riskPct: 38, level: "HIGH", articles: 360 },
  { district: "Gujarat", riskPct: 21, level: "MEDIUM", articles: 350 },
  { district: "Uttar Pradesh", riskPct: 42, level: "HIGH", articles: 680 },
  { district: "Rajasthan", riskPct: 26, level: "MEDIUM", articles: 310 },
  { district: "Punjab", riskPct: 33, level: "MEDIUM", articles: 240 },
  { district: "Haryana", riskPct: 24, level: "MEDIUM", articles: 220 },
  { district: "Madhya Pradesh", riskPct: 36, level: "HIGH", articles: 290 },
  { district: "Andhra Pradesh", riskPct: 25, level: "MEDIUM", articles: 270 },
  { district: "Telangana", riskPct: 22, level: "MEDIUM", articles: 260 },
  { district: "Kerala", riskPct: 16, level: "LOW", articles: 250 },
  { district: "Odisha", riskPct: 40, level: "HIGH", articles: 210 },
  { district: "Bihar", riskPct: 52, level: "HIGH", articles: 380 },
  { district: "Jharkhand", riskPct: 45, level: "HIGH", articles: 190 },
  { district: "Assam", riskPct: 34, level: "MEDIUM", articles: 170 },
  { district: "Chhattisgarh", riskPct: 41, level: "HIGH", articles: 160 },
  { district: "Uttarakhand", riskPct: 20, level: "MEDIUM", articles: 140 },
  { district: "Himachal Pradesh", riskPct: 17, level: "LOW", articles: 120 },
  { district: "Goa", riskPct: 12, level: "LOW", articles: 95 },
  { district: "Tripura", riskPct: 29, level: "MEDIUM", articles: 75 },
  { district: "Meghalaya", riskPct: 31, level: "MEDIUM", articles: 68 },
  { district: "Manipur", riskPct: 48, level: "HIGH", articles: 85 },
  { district: "Nagaland", riskPct: 35, level: "MEDIUM", articles: 72 },
  { district: "Mizoram", riskPct: 27, level: "MEDIUM", articles: 58 },
  { district: "Arunachal Pradesh", riskPct: 32, level: "MEDIUM", articles: 64 },
  { district: "Sikkim", riskPct: 18, level: "MEDIUM", articles: 52 }
];

// Topic-Emotion Matrix Data
export const mockTopicEmotionMatrix: TopicEmotionData[] = [
  { topic: "Agriculture", positive: 14, neutral: 189, negative: 62 },
  { topic: "Infrastructure", positive: 156, neutral: 234, negative: 45 },
  { topic: "Healthcare", positive: 78, neutral: 145, negative: 89 },
  { topic: "Education", positive: 167, neutral: 198, negative: 34 },
  { topic: "Employment", positive: 45, neutral: 123, negative: 178 },
  { topic: "Corruption", positive: 12, neutral: 67, negative: 234 },
  { topic: "Water/Power", positive: 23, neutral: 89, negative: 201 },
  { topic: "Law & Order", positive: 56, neutral: 156, negative: 134 },
  { topic: "Tribal Rights", positive: 98, neutral: 178, negative: 67 },
  { topic: "Women's Safety", positive: 67, neutral: 134, negative: 112 }
];

// Policy Interventions
export const mockPolicyInterventions: PolicyIntervention[] = [
  {
    id: "1",
    suggestion: "Increase tribal welfare outreach programs in Bastar and Dantewada districts",
    priority: "high",
    category: "Tribal Rights"
  },
  {
    id: "2",
    suggestion: "Address water scarcity through immediate tanker deployment in Surguja region",
    priority: "high",
    category: "Water/Power"
  },
  {
    id: "3",
    suggestion: "Fast-track pending subsidy payments to farmers before planting season",
    priority: "high",
    category: "Agriculture"
  },
  {
    id: "4",
    suggestion: "Launch employment generation schemes in districts with >40% unemployment sentiment",
    priority: "medium",
    category: "Employment"
  },
  {
    id: "5",
    suggestion: "Strengthen women's safety measures through increased police patrolling in urban areas",
    priority: "medium",
    category: "Women's Safety"
  },
  {
    id: "6",
    suggestion: "Organize public hearings to address corruption complaints in government offices",
    priority: "high",
    category: "Corruption"
  }
];

// Real-Time Analytics (for keyword search results)
export const mockRealTimeAnalytics: RealTimeAnalytics = {
  totalVolume: 18,
  riskCount: 12,
  avgEngagement: 3.2,
  gapRatio: 1.5,
  sentimentDist: {
    positive: 2,
    neutral: 4,
    negative: 12
  },
  engagementStats: {
    totalLikes: 456,
    totalRetweets: 123,
    totalReplies: 78
  }
};

// Chat Messages (for AI chatbot)
export const mockChatHistory: ChatMessage[] = [
  {
    id: "1",
    role: "assistant",
    content: "Hello! I'm your AI assistant for Chhattisgarh Social Listening. Ask me about poverty, education, unemployment, or any governance issue.",
    timestamp: new Date().toISOString()
  }
];

// Existing exports (keep all previous mock data)
export const mockNewsArticles: NewsArticle[] = [
  {
    id: "1",
    title: "Government Announces New Infrastructure Development Plan for Rural Areas",
    source: "Times of India",
    url: "https://example.com/news/1",
    publishedAt: "2024-02-19T08:30:00Z",
    content: "The government has announced a comprehensive infrastructure development plan focusing on rural connectivity and digital infrastructure...",
    sentiment: "positive",
    sentimentScore: 0.75,
    keywords: ["infrastructure", "development", "rural"],
    district: "Raipur",
    category: "Development"
  },
  {
    id: "2",
    title: "Rising Concerns Over Water Shortage in Urban Districts",
    source: "The Hindu",
    url: "https://example.com/news/2",
    publishedAt: "2024-02-19T07:15:00Z",
    content: "Residents in several urban districts are facing severe water shortage as the summer season approaches...",
    sentiment: "negative",
    sentimentScore: -0.65,
    keywords: ["water", "shortage", "crisis"],
    district: "Bilaspur",
    category: "Environment"
  },
  {
    id: "3",
    title: "Healthcare Initiative Receives Positive Response from Local Communities",
    source: "Indian Express",
    url: "https://example.com/news/3",
    publishedAt: "2024-02-19T06:45:00Z",
    content: "A new healthcare initiative launched by the state government has received overwhelming positive response from local communities...",
    sentiment: "positive",
    sentimentScore: 0.82,
    keywords: ["healthcare", "initiative", "community"],
    district: "Durg",
    category: "Healthcare"
  }
];

// Keep all existing mock data exports
export const mockKPIMetrics: KPIMetrics = {
  positiveNarrativeIndex: 62.5,
  negativeNarrativeIndex: 37.5,
  issueIntensityScore: 7.2,
  shareOfVoice: {
    "infrastructure": 18,
    "healthcare": 15,
    "education": 12,
    "environment": 11,
    "transport": 10,
    "governance": 9,
    "agriculture": 8,
    "economy": 8,
    "energy": 5,
    "technology": 4
  },
  governanceRiskScore: 6.8,
  totalArticles: 2277,
  avgSentiment: 0.23
};

export const mockIssueSpikeAlerts: IssueSpikeAlert[] = [
  { id: "alert-1", issue: "Water Shortage", intensity: 8.5, trend: "up", timestamp: "2024-02-19T08:00:00Z", articles: 23 },
  { id: "alert-2", issue: "Traffic Congestion", intensity: 7.8, trend: "up", timestamp: "2024-02-19T07:30:00Z", articles: 18 },
  { id: "alert-3", issue: "Subsidy Delays", intensity: 7.2, trend: "up", timestamp: "2024-02-19T06:45:00Z", articles: 15 }
];

export const mockDistrictSentiment: DistrictSentiment[] = mockDistrictRisks.map(d => ({
  district: d.district,
  sentiment: d.riskPct > 50 ? -0.5 : d.riskPct > 30 ? -0.2 : d.riskPct > 15 ? 0.1 : 0.4,
  articles: d.articles,
  positiveCount: Math.floor(d.articles * (1 - d.riskPct / 100)),
  negativeCount: Math.floor(d.articles * (d.riskPct / 100)),
  neutralCount: Math.floor(d.articles * 0.1)
}));

export const mockWordCloudData: WordCloudData[] = [
  { text: "development", value: 45, sentiment: "positive" },
  { text: "infrastructure", value: 42, sentiment: "positive" },
  { text: "crisis", value: 38, sentiment: "negative" },
  { text: "healthcare", value: 35, sentiment: "positive" },
  { text: "shortage", value: 32, sentiment: "negative" }
];

export const mockEmergingIssues: EmergingIssue[] = [
  {
    id: "issue-1",
    issue: "Urban Water Crisis",
    mentions: 45,
    sentiment: "negative",
    trend: 23.5,
    articles: mockNewsArticles.filter(a => a.keywords.includes("water"))
  }
];

export const mockKeywords: KeywordConfig[] = [
  { id: "kw-1", keyword: "infrastructure", active: true, createdAt: "2024-01-15T10:00:00Z", lastScraped: "2024-02-19T08:30:00Z", articleCount: 42 }
];

// ===================================================================
// REAL API CALLS (Connected to Django Backend)
// ===================================================================

// Use environment variable for API URL (production vs development)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

// Helper functions
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ===================================================================
// REAL API CALLS (Connected to Django Backend)
// ===================================================================

export const fetchNewsArticles = async (keyword?: string): Promise<NewsArticle[]> => {
  console.log('🌐 API Call: fetchNewsArticles', keyword ? `keyword=${keyword}` : 'all articles');
  
  try {
    let url: string;
    let options: RequestInit = {
      headers: { 'Content-Type': 'application/json' }
    };

    if (keyword) {
      // Get news for specific keyword
      url = `${API_BASE_URL}/news/view/${keyword}/`;
    } else {
      // Get all recent news
      url = `${API_BASE_URL}/news/dashboard/`;
      options.method = 'POST';
      options.body = JSON.stringify({ keywords: [] });
    }

    console.log('📡 Fetching from:', url);
    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('📦 Raw backend response:', data);
    
    // Transform backend data to frontend format
    const articles = keyword ? data.articles : data.recent_news;
    console.log(`✅ Got ${articles?.length || 0} articles from backend`);
    
    if (!articles || articles.length === 0) {
      console.warn('⚠️ No articles in backend response, using mock data');
      return mockNewsArticles;
    }
    
    const transformed = articles.map((article: any) => ({
      id: article.id?.toString() || article.url,
      title: article.title,
      source: article.source,
      url: article.url,
      publishedAt: article.published_date,
      content: article.content || '',
      sentiment: article.sentiment,
      sentimentScore: article.sentiment_score || 0,
      keywords: [article.keyword] || [],
      district: article.district || 'Unknown',
      category: article.category || 'Other'
    }));
    
    console.log('🎯 First transformed article:', transformed[0]);
    return transformed;
  } catch (error) {
    console.error('❌ Error fetching news articles:', error);
    console.warn('⚠️ Falling back to mock data');
    return mockNewsArticles; // Fallback to mock data
  }
};

export const fetchKPIMetrics = async (): Promise<KPIMetrics> => {
  try {
    const response = await fetch(`${API_BASE_URL}/news/kpis/`);
    const data = await response.json();
    const kpis = data.kpis;

    // Transform backend data to frontend format
    return {
      positiveNarrativeIndex: kpis.positive_percentage || 0,
      negativeNarrativeIndex: kpis.negative_percentage || 0,
      issueIntensityScore: kpis.issue_intensity || 0,
      shareOfVoice: {}, // TODO: map from backend
      governanceRiskScore: kpis.governance_risk_score || 0,
      totalArticles: kpis.total_articles || 0,
      avgSentiment: kpis.narrative_index || 0
    };
  } catch (error) {
    console.error('Error fetching KPI metrics:', error);
    return mockKPIMetrics; // Fallback to mock data
  }
};

export const fetchIssueSpikeAlerts = async (): Promise<IssueSpikeAlert[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/news/dashboard/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keywords: [] })
    });
    const data = await response.json();
    
    // Transform backend spike_alerts to frontend format
    return data.spike_alerts.map((alert: any, index: number) => ({
      id: `alert-${index}`,
      issue: alert.keyword,
      intensity: alert.increase_percentage / 10, // Scale to 0-10
      trend: 'up' as const,
      timestamp: alert.detected_at,
      articles: alert.article_count
    }));
  } catch (error) {
    console.error('Error fetching spike alerts:', error);
    return mockIssueSpikeAlerts; // Fallback to mock data
  }
};

export const fetchDistrictSentiment = async (): Promise<DistrictSentiment[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/news/heatmap/`);
    const data = await response.json();
    
    // Transform backend districts to frontend format
    return data.districts.map((district: any) => ({
      district: district.district,
      sentiment: district.sentiment_score,
      articles: district.total_articles,
      positiveCount: district.positive_count,
      negativeCount: district.negative_count,
      neutralCount: district.total_articles - district.positive_count - district.negative_count
    }));
  } catch (error) {
    console.error('Error fetching district sentiment:', error);
    return mockDistrictSentiment; // Fallback to mock data
  }
};

export const fetchWordCloudData = async (): Promise<WordCloudData[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/news/wordcloud/`);
    const data = await response.json();
    
    // Transform backend words to frontend format
    return data.words.map((word: any) => ({
      text: word.word,
      value: word.count,
      sentiment: word.sentiment || 'neutral'
    }));
  } catch (error) {
    console.error('Error fetching word cloud:', error);
    return mockWordCloudData; // Fallback to mock data
  }
};

export const fetchEmergingIssues = async (): Promise<EmergingIssue[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/news/emerging/`);
    const data = await response.json();
    
    // Transform backend issues to frontend format
    return data.issues.map((issue: any, index: number) => ({
      id: `issue-${index}`,
      issue: issue.keyword,
      mentions: issue.article_count,
      sentiment: issue.negativity_ratio > 50 ? 'negative' : 'neutral',
      trend: issue.trend_score,
      articles: issue.related_articles.map((article: any) => ({
        id: article.url,
        title: article.title,
        source: 'Unknown',
        url: article.url,
        publishedAt: article.published_date,
        content: '',
        sentiment: article.sentiment,
        sentimentScore: 0,
        keywords: [issue.keyword],
        district: 'Unknown',
        category: 'Other'
      }))
    }));
  } catch (error) {
    console.error('Error fetching emerging issues:', error);
    return mockEmergingIssues; // Fallback to mock data
  }
};

export const fetchKeywords = async (): Promise<KeywordConfig[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/news/keywords/`);
    const data = await response.json();
    
    // Transform backend keywords to frontend format
    return data.keywords.map((keyword: any, index: number) => ({
      id: `kw-${index}`,
      keyword: keyword.keyword,
      active: keyword.is_active,
      createdAt: keyword.last_scraped || new Date().toISOString(),
      lastScraped: keyword.last_scraped,
      articleCount: keyword.scrape_count || 0
    }));
  } catch (error) {
    console.error('Error fetching keywords:', error);
    return mockKeywords; // Fallback to mock data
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

// ===================================================================
// TWITTER & REAL-TIME SEARCH
// ===================================================================

export const fetchTweets = async (keyword?: string): Promise<Tweet[]> => {
  try {
    if (!keyword) {
      // Return mock tweets if no keyword
      return mockTweets;
    }

    const response = await fetch(`${API_BASE_URL}/twitter/view/${keyword}/`);
    const data = await response.json();
    
    // Transform backend tweets to frontend format
    return data.tweets.map((tweet: any) => ({
      id: tweet.id?.toString(),
      username: `@${tweet.username}`,
      content: tweet.content,
      likes: tweet.likes,
      retweets: tweet.retweets,
      replies: tweet.replies,
      timestamp: tweet.published_date,
      sentiment: tweet.sentiment,
      sentimentScore: tweet.sentiment_score,
      keywords: [keyword]
    }));
  } catch (error) {
    console.error('Error fetching tweets:', error);
    return mockTweets; // Fallback to mock data
  }
};

export const fetchRealTimeSearch = async (keyword: string): Promise<{
  analytics: RealTimeAnalytics;
  tweets: Tweet[];
  news: NewsArticle[];
}> => {
  console.log('🔍 Real-time search for:', keyword);
  
  try {
    const response = await fetch(`${API_BASE_URL}/twitter/realtime/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keyword })
    });
    
    if (!response.ok) {
      console.error('❌ Real-time search API error:', response.status);
      throw new Error(`API error: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('✅ Real-time search data:', data);
    
    // Check if error in response
    if (data.error && data.analytics) {
      console.warn('⚠️ API returned error but with data:', data.error);
    }
    
    // Transform backend analytics with safe defaults
    const analytics: RealTimeAnalytics = {
      totalVolume: data.analytics?.total_volume || 0,
      riskCount: data.analytics?.at_risk_conversations || 0,
      avgEngagement: data.analytics?.avg_engagement || 0,
      gapRatio: data.analytics?.gap_ratio || 0,
      sentimentDist: {
        positive: data.analytics?.sentiment_breakdown?.positive || 0,
        neutral: data.analytics?.sentiment_breakdown?.neutral || 0,
        negative: data.analytics?.sentiment_breakdown?.negative || 0
      },
      engagementStats: {
        totalLikes: 0,
        totalRetweets: 0,
        totalReplies: 0
      }
    };

    // Transform tweets with safe defaults
    const tweets: Tweet[] = (data.tweets || []).map((tweet: any) => ({
      id: tweet.id?.toString() || `tweet-${Date.now()}`,
      username: tweet.username?.startsWith('@') ? tweet.username : `@${tweet.username}`,
      content: tweet.content || '',
      likes: tweet.likes || 0,
      retweets: tweet.retweets || 0,
      replies: 0,
      timestamp: tweet.published_date || new Date().toISOString(),
      sentiment: tweet.sentiment || 'neutral',
      sentimentScore: 0,
      keywords: [keyword]
    }));

    // Transform news with safe defaults
    const news: NewsArticle[] = (data.news || []).map((article: any) => ({
      id: `news-${Date.now()}-${Math.random()}`,
      title: article.title || 'Untitled',
      content: article.content || '',
      source: article.source || 'Unknown',
      url: article.url || '#',
      publishedDate: article.published_date || new Date().toISOString(),
      sentiment: article.sentiment || 'neutral',
      sentimentScore: 0,
      keywords: [keyword],
      category: 'General'
    }));

    console.log(`📊 Transformed: ${tweets.length} tweets, ${news.length} news`);

    return { analytics, tweets, news };
  } catch (error) {
    console.error('❌ Error fetching real-time search:', error);
    
    // Return empty data instead of throwing
    return {
      analytics: {
        totalVolume: 0,
        riskCount: 0,
        avgEngagement: 0,
        gapRatio: 0,
        sentimentDist: { positive: 0, neutral: 0, negative: 0 },
        engagementStats: { totalLikes: 0, totalRetweets: 0, totalReplies: 0 }
      },
      tweets: [],
      news: []
    };
  }
};

// ===================================================================
// AI CHATBOT
// ===================================================================

export const sendChatMessage = async (message: string): Promise<string> => {
  try {
    const response = await fetch(`${API_BASE_URL}/chatbot/send/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        message,
        session_id: 'user1'
      })
    });
    const data = await response.json();
    return data.response || 'Sorry, I could not process your request.';
  } catch (error) {
    console.error('Error sending chat message:', error);
    // Fallback to simple mock responses
    if (message.toLowerCase().includes("poverty")) {
      return "Based on recent data, poverty in Chhattisgarh shows mixed trends. Rural areas are benefiting from welfare schemes, but urban unemployment remains a concern.";
    }
    if (message.toLowerCase().includes("education")) {
      return "Education metrics show improvement. New schools in tribal areas are helping, but quality of education in rural districts needs attention.";
    }
    return "I can help you understand governance issues in Chhattisgarh. Try asking about specific topics like poverty, education, healthcare, or tribal rights.";
  }
};

// ===================================================================
// STRATEGIC DASHBOARD (Mock for now - can be enhanced)
// ===================================================================

export const fetchStrategicSnapshot = async (): Promise<StrategicSnapshot> => {
  // Using mock data for now - can be enhanced with backend API
  await delay(400);
  return mockStrategicSnapshot;
};

export const fetchDistrictRisks = async (): Promise<DistrictRisk[]> => {
  // Using mock data for now - can be enhanced with backend API
  await delay(500);
  return mockDistrictRisks;
};

export const fetchTopicEmotionMatrix = async (): Promise<TopicEmotionData[]> => {
  // Using mock data for now - can be enhanced with backend API
  await delay(400);
  return mockTopicEmotionMatrix;
};

export const fetchPolicyInterventions = async (): Promise<PolicyIntervention[]> => {
  // Using mock data for now - can be enhanced with backend API
  await delay(400);
  return mockPolicyInterventions;
};
