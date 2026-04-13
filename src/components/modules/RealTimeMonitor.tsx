import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { 
  Search,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Activity,
  AlertTriangle,
  ThumbsUp,
  Repeat2,
  MessageCircle,
  BarChart3,
  Newspaper,
  Twitter,
  Loader2
} from "lucide-react";
import type { RealTimeAnalytics, Tweet, NewsArticle } from "../../types";
import { fetchRealTimeSearch } from "../../services/mockData";
import { ChatbotSidebar } from "./ChatbotSidebar";

export function RealTimeMonitor() {
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [analytics, setAnalytics] = useState<RealTimeAnalytics | null>(null);
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [chatOpen, setChatOpen] = useState(true);
  const [scrapingStatus, setScrapingStatus] = useState<string>("");

  const handleSearch = async () => {
    if (!keyword.trim()) return;
    
    setLoading(true);
    setScrapingStatus("🔍 Searching for data...");
    
    try {
      const results = await fetchRealTimeSearch(keyword);
      
      if (results.analytics.totalVolume === 0) {
        setScrapingStatus("🌐 No existing data found. Scraping fresh data from Google News...");
      } else {
        setScrapingStatus(`✅ Found ${results.analytics.totalVolume} items!`);
      }
      
      setAnalytics(results.analytics);
      setTweets(results.tweets);
      setNews(results.news);
      setSearchPerformed(true);
      
      // Clear status after 3 seconds
      setTimeout(() => setScrapingStatus(""), 3000);
    } catch (error) {
      console.error("Search error:", error);
      setScrapingStatus("❌ Search failed. Please try again.");
      setTimeout(() => setScrapingStatus(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case "positive": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "negative": return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400";
    }
  };

  return (
    <div className="flex gap-6 h-full">
      {/* Main Content - 70% */}
      <div className="flex-1 space-y-6 animate-in fade-in duration-1000 overflow-y-auto">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Real-Time Monitoring</h1>
          <p className="text-muted-foreground mt-2">
            Search and analyze live Twitter & News data for Chhattisgarh
          </p>
        </div>

        {/* Search Interface */}
        <Card>
          <CardHeader>
            <CardTitle>Keyword Search</CardTitle>
            <CardDescription>
              Search any topic - we'll automatically fetch fresh data from Google News & Twitter
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="e.g., healthcare, mumbai, farmers, education, pollution..."
                  className="pl-10"
                  disabled={loading}
                />
              </div>
              <Button 
                onClick={handleSearch}
                disabled={loading || !keyword.trim()}
                className="bg-[#FF7A45] hover:bg-[#F26636] min-w-[120px]"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin mr-2" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="size-4 mr-2" />
                    Search
                  </>
                )}
              </Button>
            </div>
            
            {/* Scraping Status */}
            {scrapingStatus && (
              <div className="mt-4 p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800">
                <p className="text-sm text-orange-800 dark:text-orange-400 flex items-center gap-2">
                  {loading && <Loader2 className="size-4 animate-spin" />}
                  {scrapingStatus}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Real-Time KPIs */}
        {searchPerformed && analytics && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* KPI 1: Total Volume */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Issue Volume
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">
                    {analytics.totalVolume}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Tweets + News Combined
                  </p>
                </CardContent>
              </Card>

              {/* KPI 2: At-Risk Conversations */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    At-Risk Conversations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-red-600">
                    {analytics.riskCount}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Negative Sentiment Items
                  </p>
                </CardContent>
              </Card>

              {/* KPI 3: Avg Engagement */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Avg Engagement Score
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-600">
                    {analytics.avgEngagement.toFixed(1)}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Per Tweet Interaction
                  </p>
                </CardContent>
              </Card>

              {/* KPI 4: Gap Ratio */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    News-Twitter Gap Ratio
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-600">
                    {analytics.gapRatio.toFixed(2)}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {analytics.gapRatio > 1 ? "Media-Led" : analytics.gapRatio < 1 ? "Twitter-Led" : "Balanced"}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Engagement Stats & Sentiment */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Engagement Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Engagement Statistics</CardTitle>
                  <CardDescription>Total interactions across all tweets</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="size-4 text-blue-600" />
                      <span className="text-sm font-medium">Total Likes</span>
                    </div>
                    <span className="text-2xl font-bold text-blue-600">
                      {analytics.engagementStats.totalLikes}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Repeat2 className="size-4 text-green-600" />
                      <span className="text-sm font-medium">Total Retweets</span>
                    </div>
                    <span className="text-2xl font-bold text-green-600">
                      {analytics.engagementStats.totalRetweets}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="size-4 text-purple-600" />
                      <span className="text-sm font-medium">Total Replies</span>
                    </div>
                    <span className="text-2xl font-bold text-purple-600">
                      {analytics.engagementStats.totalReplies}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Sentiment Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Sentiment Breakdown</CardTitle>
                  <CardDescription>Distribution of sentiment across items</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="size-4 text-green-600" />
                      <span className="text-sm font-medium">Positive</span>
                    </div>
                    <span className="text-2xl font-bold text-green-600">
                      {analytics.sentimentDist.positive}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Activity className="size-4 text-gray-600" />
                      <span className="text-sm font-medium">Neutral</span>
                    </div>
                    <span className="text-2xl font-bold text-gray-600">
                      {analytics.sentimentDist.neutral}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingDown className="size-4 text-red-600" />
                      <span className="text-sm font-medium">Negative</span>
                    </div>
                    <span className="text-2xl font-bold text-red-600">
                      {analytics.sentimentDist.negative}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Live Feeds */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Fetched Tweets */}
              <Card className="max-h-[600px] flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Twitter className="size-5 text-blue-500" />
                    Fetched Tweets
                  </CardTitle>
                  <CardDescription>Latest {tweets.length} tweets matching your search</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 overflow-y-auto space-y-3">
                  {tweets.map((tweet) => (
                    <div key={tweet.id} className="p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <span className="font-semibold text-blue-600">{tweet.username}</span>
                        <Badge className={getSentimentBadge(tweet.sentiment)}>
                          {tweet.sentiment}
                        </Badge>
                      </div>
                      <p className="text-sm mb-3">{tweet.content}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <ThumbsUp className="size-3" /> {tweet.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <Repeat2 className="size-3" /> {tweet.retweets}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="size-3" /> {tweet.replies}
                        </span>
                        <span className="ml-auto">
                          {new Date(tweet.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Fetched News */}
              <Card className="max-h-[600px] flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Newspaper className="size-5 text-orange-600" />
                    Fetched News
                  </CardTitle>
                  <CardDescription>Latest {news.length} news articles</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 overflow-y-auto space-y-3">
                  {news.map((article) => (
                    <div key={article.id} className="p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-sm line-clamp-2">{article.title}</h4>
                        <Badge className={getSentimentBadge(article.sentiment)}>
                          {article.sentiment}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{article.source}</span>
                        <span>•</span>
                        <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {!searchPerformed && (
          <Card className="py-12">
            <CardContent className="text-center text-muted-foreground">
              <Search className="size-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-semibold mb-2">Enter a keyword to start searching</p>
              <p className="text-sm">Search for topics like "poverty", "education", "healthcare", or "unemployment"</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Chatbot Sidebar - 30% */}
      {chatOpen && (
        <ChatbotSidebar 
          keyword={keyword}
          onClose={() => setChatOpen(false)}
        />
      )}
      
      {!chatOpen && (
        <Button
          onClick={() => setChatOpen(true)}
          className="fixed right-6 bottom-6 rounded size-12 bg-[#FF7A45] hover:bg-[#F26636] shadow-md"
        >
          <MessageCircle className="size-5" />
        </Button>
      )}
    </div>
  );
}
