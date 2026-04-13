// Enhanced types for Social Relevance Dashboard

export type Page = 
  | "dashboard" 
  | "realtime"
  | "news-feed" 
  | "sentiment-analysis" 
  | "kpi-analytics" 
  | "heatmap" 
  | "word-cloud" 
  | "emerging-issues" 
  | "keywords";

export type SentimentType = "positive" | "negative" | "neutral";

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  url: string;
  publishedAt: string;
  content: string;
  sentiment: SentimentType;
  sentimentScore: number;
  keywords: string[];
  district?: string;
  category?: string;
}

export interface Tweet {
  id: string;
  username: string;
  content: string;
  likes: number;
  retweets: number;
  replies: number;
  timestamp: string;
  sentiment: SentimentType;
  sentimentScore: number;
  keywords: string[];
}

export interface StrategicSnapshot {
  sentimentScore: number;
  tribes: {
    Urban: number;
    Tribal: number;
    Farmer: number;
    Women: number;
    Education: number;
  };
  narrativeVelocity: "Fastest" | "Fast" | "Normal" | "Slow";
  dataSource: string;
}

export interface DistrictRisk {
  district: string;
  riskPct: number;
  level: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  articles: number;
}

export interface TopicEmotionData {
  topic: string;
  positive: number;
  neutral: number;
  negative: number;
}

export interface PolicyIntervention {
  id: string;
  suggestion: string;
  priority: "high" | "medium" | "low";
  category: string;
}

export interface RealTimeAnalytics {
  totalVolume: number;
  riskCount: number;
  avgEngagement: number;
  gapRatio: number;
  sentimentDist: {
    positive: number;
    neutral: number;
    negative: number;
  };
  engagementStats: {
    totalLikes: number;
    totalRetweets: number;
    totalReplies: number;
  };
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface KPIMetrics {
  positiveNarrativeIndex: number;
  negativeNarrativeIndex: number;
  issueIntensityScore: number;
  shareOfVoice: { [keyword: string]: number };
  governanceRiskScore: number;
  totalArticles: number;
  avgSentiment: number;
}

export interface IssueSpikeAlert {
  id: string;
  issue: string;
  intensity: number;
  trend: "up" | "down";
  timestamp: string;
  articles: number;
}

export interface DistrictSentiment {
  district: string;
  sentiment: number;
  articles: number;
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
}

export interface WordCloudData {
  text: string;
  value: number;
  sentiment: SentimentType;
}

export interface EmergingIssue {
  id: string;
  issue: string;
  mentions: number;
  sentiment: SentimentType;
  trend: number;
  articles: NewsArticle[];
}

export interface KeywordConfig {
  id: string;
  keyword: string;
  active: boolean;
  createdAt: string;
  lastScraped: string;
  articleCount: number;
}
