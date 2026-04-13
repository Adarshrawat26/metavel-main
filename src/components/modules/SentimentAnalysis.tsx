import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { 
  LineChart, 
  Line, 
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from "recharts";
import { TrendingUp, TrendingDown, Activity, RefreshCw } from "lucide-react";
import type { NewsArticle } from "../../types";
import { fetchNewsArticles } from "../../services/mockData";

export function SentimentAnalysis() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await fetchNewsArticles();
      setArticles(data);
    } catch (error) {
      console.error("Error loading sentiment data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate sentiment distribution
  const sentimentDistribution = [
    {
      name: "Positive",
      value: articles.filter(a => a.sentiment === "positive").length,
      percentage: ((articles.filter(a => a.sentiment === "positive").length / articles.length) * 100).toFixed(1)
    },
    {
      name: "Negative",
      value: articles.filter(a => a.sentiment === "negative").length,
      percentage: ((articles.filter(a => a.sentiment === "negative").length / articles.length) * 100).toFixed(1)
    },
    {
      name: "Neutral",
      value: articles.filter(a => a.sentiment === "neutral").length,
      percentage: ((articles.filter(a => a.sentiment === "neutral").length / articles.length) * 100).toFixed(1)
    }
  ];

  // Sentiment trend over time (last 7 days)
  const sentimentTrend = (() => {
    const days = 7;
    const trend = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      
      trend.push({
        date: dateStr,
        positive: Math.floor(Math.random() * 20) + 10,
        negative: Math.floor(Math.random() * 15) + 5,
        neutral: Math.floor(Math.random() * 10) + 2
      });
    }
    return trend;
  })();

  // Sentiment by category
  const sentimentByCategory = (() => {
    const categories = Array.from(new Set(articles.map(a => a.category).filter(Boolean)));
    return categories.map(category => {
      const categoryArticles = articles.filter(a => a.category === category);
      return {
        category,
        positive: categoryArticles.filter(a => a.sentiment === "positive").length,
        negative: categoryArticles.filter(a => a.sentiment === "negative").length,
        neutral: categoryArticles.filter(a => a.sentiment === "neutral").length
      };
    });
  })();

  // Average sentiment score trend
  const avgSentimentTrend = sentimentTrend.map(day => ({
    date: day.date,
    score: ((day.positive - day.negative) / (day.positive + day.negative + day.neutral) * 100).toFixed(1)
  }));

  const COLORS = {
    positive: "#10b981",
    negative: "#ef4444",
    neutral: "#6b7280"
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="size-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading sentiment analysis...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-1000">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Sentiment Analysis</h1>
        <p className="text-muted-foreground mt-2">
          Comprehensive sentiment trends and patterns across news articles
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Positive Articles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-green-600">
                  {sentimentDistribution[0].value}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {sentimentDistribution[0].percentage}% of total
                </p>
              </div>
              <TrendingUp className="size-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Negative Articles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-red-600">
                  {sentimentDistribution[1].value}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {sentimentDistribution[1].percentage}% of total
                </p>
              </div>
              <TrendingDown className="size-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Neutral Articles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-gray-600">
                  {sentimentDistribution[2].value}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {sentimentDistribution[2].percentage}% of total
                </p>
              </div>
              <Activity className="size-8 text-gray-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sentiment Distribution Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Sentiment Distribution</CardTitle>
            <CardDescription>Overall sentiment breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sentimentDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sentimentDistribution.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[entry.name.toLowerCase() as keyof typeof COLORS]} 
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Average Sentiment Score Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Sentiment Score Trend</CardTitle>
            <CardDescription>Average sentiment score over last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={avgSentimentTrend}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#10b981" 
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 gap-6">
        {/* Sentiment Trend Over Time */}
        <Card>
          <CardHeader>
            <CardTitle>Sentiment Trend Over Time</CardTitle>
            <CardDescription>Daily sentiment distribution (last 7 days)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={sentimentTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="positive" 
                  stroke={COLORS.positive} 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="negative" 
                  stroke={COLORS.negative} 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="neutral" 
                  stroke={COLORS.neutral} 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Sentiment by Category */}
        <Card>
          <CardHeader>
            <CardTitle>Sentiment by Category</CardTitle>
            <CardDescription>Sentiment distribution across different news categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={sentimentByCategory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="positive" fill={COLORS.positive} />
                <Bar dataKey="negative" fill={COLORS.negative} />
                <Bar dataKey="neutral" fill={COLORS.neutral} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
