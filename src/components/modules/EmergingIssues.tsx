import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  ExternalLink
} from "lucide-react";
import type { EmergingIssue } from "../../types";
import { fetchEmergingIssues } from "../../services/mockData";

export function EmergingIssues() {
  const [issues, setIssues] = useState<EmergingIssue[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIssue, setSelectedIssue] = useState<EmergingIssue | null>(null);

  useEffect(() => {
    loadIssues();
  }, []);

  const loadIssues = async () => {
    try {
      const data = await fetchEmergingIssues();
      setIssues(data);
      if (data.length > 0) {
        setSelectedIssue(data[0]);
      }
    } catch (error) {
      console.error("Error loading emerging issues:", error);
    } finally {
      setLoading(false);
    }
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

  const getTrendIcon = (trend: number) => {
    if (trend > 10) {
      return <ArrowUpRight className="size-4 text-red-600" />;
    } else if (trend < -10) {
      return <ArrowDownRight className="size-4 text-green-600" />;
    }
    return <TrendingUp className="size-4 text-yellow-600" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="size-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading emerging issues...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-1000">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Emerging Issues</h1>
        <p className="text-muted-foreground mt-2">
          Track trending topics and emerging concerns in real-time
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Issues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{issues.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Actively monitored
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Rising Issues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">
              {issues.filter(i => i.trend > 10).length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Increasing mentions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Mentions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              {issues.reduce((sum, i) => sum + i.mentions, 0)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Across all issues
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Critical Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">
              {issues.filter(i => i.sentiment === "negative" && i.trend > 15).length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Require attention
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Issues List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Top Issues</CardTitle>
            <CardDescription>Sorted by trending intensity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {issues.map((issue) => (
                <button
                  key={issue.id}
                  onClick={() => setSelectedIssue(issue)}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    selectedIssue?.id === issue.id
                      ? "bg-primary/10 border-primary"
                      : "hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertTriangle className="size-4 flex-shrink-0 text-orange-600" />
                        <h4 className="font-semibold text-sm truncate">
                          {issue.issue}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{issue.mentions} mentions</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          {getTrendIcon(issue.trend)}
                          {issue.trend > 0 ? "+" : ""}{issue.trend.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <Badge className={getSentimentBadge(issue.sentiment)}>
                      {issue.sentiment}
                    </Badge>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Issue Details */}
        {selectedIssue && (
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-2xl">{selectedIssue.issue}</CardTitle>
                  <CardDescription className="mt-2">
                    Detailed analysis and related articles
                  </CardDescription>
                </div>
                <Badge className={getSentimentBadge(selectedIssue.sentiment)}>
                  {selectedIssue.sentiment}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <div className="text-sm text-muted-foreground mb-1">Total Mentions</div>
                  <div className="text-2xl font-bold">{selectedIssue.mentions}</div>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <div className="text-sm text-muted-foreground mb-1">Trend</div>
                  <div className={`text-2xl font-bold flex items-center gap-2 ${
                    selectedIssue.trend > 0 ? "text-red-600" : "text-green-600"
                  }`}>
                    {getTrendIcon(selectedIssue.trend)}
                    {selectedIssue.trend > 0 ? "+" : ""}{selectedIssue.trend.toFixed(1)}%
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <div className="text-sm text-muted-foreground mb-1">Articles</div>
                  <div className="text-2xl font-bold">{selectedIssue.articles.length}</div>
                </div>
              </div>

              {/* Related Articles */}
              <div>
                <h3 className="font-semibold mb-3">Related Articles</h3>
                <div className="space-y-3">
                  {selectedIssue.articles.slice(0, 5).map((article) => (
                    <div
                      key={article.id}
                      className="p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm line-clamp-2 mb-2">
                            {article.title}
                          </h4>
                          <div className="flex items-center gap-2 flex-wrap text-xs text-muted-foreground">
                            <span>{article.source}</span>
                            <span>•</span>
                            <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                            {article.district && (
                              <>
                                <span>•</span>
                                <span>{article.district}</span>
                              </>
                            )}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => window.open(article.url, "_blank")}
                        >
                          <ExternalLink className="size-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
