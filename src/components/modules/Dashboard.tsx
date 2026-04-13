import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  AlertTriangle, 
  Newspaper,
  BarChart3,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import type { KPIMetrics, IssueSpikeAlert, NewsArticle } from "../../types";
import { 
  fetchKPIMetrics, 
  fetchIssueSpikeAlerts, 
  fetchNewsArticles 
} from "../../services/mockData";

interface DashboardProps {
  onNavigate: (page: any) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const [kpiMetrics, setKpiMetrics] = useState<KPIMetrics | null>(null);
  const [alerts, setAlerts] = useState<IssueSpikeAlert[]>([]);
  const [recentNews, setRecentNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const [metrics, alertsData, newsData] = await Promise.all([
        fetchKPIMetrics(),
        fetchIssueSpikeAlerts(),
        fetchNewsArticles()
      ]);
      setKpiMetrics(metrics);
      setAlerts(alertsData);
      setRecentNews(newsData.slice(0, 5));
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive": return "text-green-600";
      case "negative": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case "positive": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "negative": return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="size-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-1000">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">India Social Listening Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Real-time hashtag-driven news sentiment and analytics across India
          </p>
        </div>
        <Button 
          onClick={handleRefresh} 
          disabled={refreshing}
          variant="outline"
          className="gap-2"
        >
          <RefreshCw className={`size-4 ${refreshing ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {/* KPI Cards */}
      {kpiMetrics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Positive Narrative Index */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Positive Narrative Index
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-green-600">
                  {kpiMetrics.positiveNarrativeIndex.toFixed(1)}%
                </div>
                <TrendingUp className="size-8 text-green-600" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Based on {kpiMetrics.totalArticles} articles
              </p>
            </CardContent>
          </Card>

          {/* Negative Narrative Index */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Negative Narrative Index
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-red-600">
                  {kpiMetrics.negativeNarrativeIndex.toFixed(1)}%
                </div>
                <TrendingDown className="size-8 text-red-600" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Monitoring negative sentiment
              </p>
            </CardContent>
          </Card>

          {/* Issue Intensity Score */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Issue Intensity Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold">
                  {kpiMetrics.issueIntensityScore.toFixed(1)}/10
                </div>
                <Activity className="size-8 text-orange-600" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Current issue severity level
              </p>
            </CardContent>
          </Card>

          {/* Governance Risk Score */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Governance Risk Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-yellow-600">
                  {kpiMetrics.governanceRiskScore.toFixed(1)}/10
                </div>
                <AlertTriangle className="size-8 text-yellow-600" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Risk assessment index
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Issue Spike Alerts */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="size-5 text-orange-600" />
                  Issue Spike Alerts
                </CardTitle>
                <CardDescription>Real-time trending issues</CardDescription>
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate("emerging-issues")}
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div 
                  key={alert.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold">{alert.issue}</h4>
                      {alert.trend === "up" ? (
                        <ArrowUpRight className="size-4 text-red-600" />
                      ) : (
                        <ArrowDownRight className="size-4 text-green-600" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {alert.articles} articles • Intensity: {alert.intensity.toFixed(1)}
                    </p>
                  </div>
                  <Badge 
                    variant={alert.trend === "up" ? "destructive" : "default"}
                    className="ml-4"
                  >
                    {alert.trend === "up" ? "Rising" : "Declining"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent News */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Newspaper className="size-5 text-blue-600" />
                  Recent News
                </CardTitle>
                <CardDescription>Latest scraped articles</CardDescription>
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate("news-feed")}
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentNews.map((article) => (
                <div 
                  key={article.id}
                  className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h4 className="font-semibold line-clamp-2 text-sm">
                        {article.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs text-muted-foreground">
                          {article.source}
                        </span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(article.publishedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <Badge className={getSentimentBadge(article.sentiment)}>
                      {article.sentiment}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Keywords by Share of Voice */}
      {kpiMetrics && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="size-5 text-purple-600" />
                  Share of Voice
                </CardTitle>
                <CardDescription>Top keywords by mention volume</CardDescription>
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate("kpi-analytics")}
              >
                View Analytics
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(kpiMetrics.shareOfVoice)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 6)
                .map(([keyword, percentage]) => (
                  <div key={keyword} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium capitalize">{keyword}</span>
                      <span className="text-muted-foreground">{percentage}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button 
          variant="outline" 
          className="h-auto py-6 justify-start gap-4"
          onClick={() => onNavigate("sentiment-analysis")}
        >
          <TrendingUp className="size-6" />
          <div className="text-left">
            <div className="font-semibold">Sentiment Analysis</div>
            <div className="text-xs text-muted-foreground">View trends & patterns</div>
          </div>
        </Button>
        <Button 
          variant="outline" 
          className="h-auto py-6 justify-start gap-4"
          onClick={() => onNavigate("heatmap")}
        >
          <BarChart3 className="size-6" />
          <div className="text-left">
            <div className="font-semibold">District Heatmap</div>
            <div className="text-xs text-muted-foreground">Geographic sentiment</div>
          </div>
        </Button>
        <Button 
          variant="outline" 
          className="h-auto py-6 justify-start gap-4"
          onClick={() => onNavigate("keywords")}
        >
          <Activity className="size-6" />
          <div className="text-left">
            <div className="font-semibold">Manage Keywords</div>
            <div className="text-xs text-muted-foreground">Configure monitoring</div>
          </div>
        </Button>
      </div>
    </div>
  );
}
