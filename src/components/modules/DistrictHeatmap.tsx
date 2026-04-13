import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Map, RefreshCw, TrendingUp, TrendingDown } from "lucide-react";
import type { DistrictSentiment } from "../../types";
import { fetchDistrictSentiment } from "../../services/mockData";

export function DistrictHeatmap() {
  const [districts, setDistricts] = useState<DistrictSentiment[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<"sentiment" | "articles">("sentiment");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await fetchDistrictSentiment();
      setDistricts(data);
    } catch (error) {
      console.error("Error loading district sentiment:", error);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentColor = (sentiment: number) => {
    if (sentiment > 0.4) return "bg-emerald-50 dark:bg-emerald-950/20";
    if (sentiment > 0.2) return "bg-green-50 dark:bg-green-950/20";
    if (sentiment > 0) return "bg-teal-50 dark:bg-teal-950/20";
    if (sentiment > -0.2) return "bg-amber-50 dark:bg-amber-950/20";
    if (sentiment > -0.4) return "bg-orange-50 dark:bg-orange-950/20";
    return "bg-rose-50 dark:bg-rose-950/20";
  };

  const getSentimentBorderColor = (sentiment: number) => {
    if (sentiment > 0.4) return "border-emerald-200 dark:border-emerald-800";
    if (sentiment > 0.2) return "border-green-200 dark:border-green-800";
    if (sentiment > 0) return "border-teal-200 dark:border-teal-800";
    if (sentiment > -0.2) return "border-amber-200 dark:border-amber-800";
    if (sentiment > -0.4) return "border-orange-200 dark:border-orange-800";
    return "border-rose-200 dark:border-rose-800";
  };

  const getSentimentTextColor = (sentiment: number) => {
    if (sentiment > 0.4) return "text-emerald-700 dark:text-emerald-400";
    if (sentiment > 0.2) return "text-green-700 dark:text-green-400";
    if (sentiment > 0) return "text-teal-700 dark:text-teal-400";
    if (sentiment > -0.2) return "text-amber-700 dark:text-amber-400";
    if (sentiment > -0.4) return "text-orange-700 dark:text-orange-400";
    return "text-rose-700 dark:text-rose-400";
  };

  const getSentimentAccentColor = (sentiment: number) => {
    if (sentiment > 0.4) return "bg-emerald-500";
    if (sentiment > 0.2) return "bg-green-500";
    if (sentiment > 0) return "bg-teal-500";
    if (sentiment > -0.2) return "bg-amber-500";
    if (sentiment > -0.4) return "bg-orange-500";
    return "bg-rose-500";
  };

  const getSentimentLabel = (sentiment: number) => {
    if (sentiment > 0.4) return "Very Positive";
    if (sentiment > 0.2) return "Positive";
    if (sentiment > 0) return "Slightly Positive";
    if (sentiment > -0.2) return "Neutral";
    if (sentiment > -0.4) return "Slightly Negative";
    return "Very Negative";
  };

  const getSentimentIcon = (sentiment: number) => {
    if (sentiment > 0) {
      return <TrendingUp className="size-4" />;
    }
    return <TrendingDown className="size-4" />;
  };

  const sortedDistricts = [...districts].sort((a, b) => {
    if (sortBy === "sentiment") {
      return b.sentiment - a.sentiment;
    }
    return b.articles - a.articles;
  });

  // Calculate statistics
  const avgSentiment = districts.reduce((sum, d) => sum + d.sentiment, 0) / districts.length;
  const totalArticles = districts.reduce((sum, d) => sum + d.articles, 0);
  const positiveDistricts = districts.filter(d => d.sentiment > 0).length;
  const negativeDistricts = districts.filter(d => d.sentiment < 0).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="size-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading district data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-1000">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">District Sentiment Heatmap</h1>
          <p className="text-muted-foreground mt-2">
            Geographic sentiment distribution across monitored districts
          </p>
        </div>
        <Select value={sortBy} onValueChange={(v) => setSortBy(v as any)}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sentiment">Sort by Sentiment</SelectItem>
            <SelectItem value="articles">Sort by Articles</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average Sentiment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${getSentimentTextColor(avgSentiment)}`}>
              {(avgSentiment * 100).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Across all districts
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Articles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              {totalArticles}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Geographic coverage
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Positive Districts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {positiveDistricts}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Above neutral sentiment
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Negative Districts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">
              {negativeDistricts}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Below neutral sentiment
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Sentiment Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Sentiment Scale</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-lg" />
              <span className="text-sm text-muted-foreground">Very Positive</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg" />
              <span className="text-sm text-muted-foreground">Positive</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-teal-50 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-800 rounded-lg" />
              <span className="text-sm text-muted-foreground">Slightly Positive</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg" />
              <span className="text-sm text-muted-foreground">Neutral</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg" />
              <span className="text-sm text-muted-foreground">Slightly Negative</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800 rounded-lg" />
              <span className="text-sm text-muted-foreground">Very Negative</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Heatmap Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Map className="size-5" />
            District Heatmap
          </CardTitle>
          <CardDescription>
            Visual representation of sentiment across districts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedDistricts.map((district) => (
              <div
                key={district.district}
                className={`
                  group relative p-6 rounded-xl 
                  ${getSentimentColor(district.sentiment)} 
                  border ${getSentimentBorderColor(district.sentiment)}
                  hover:shadow-lg hover:-translate-y-1
                  transition-all duration-300 cursor-pointer
                `}
              >
                {/* Accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${getSentimentAccentColor(district.sentiment)} rounded-t-xl`} />
                
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {district.district}
                    </h3>
                    <div className={`flex items-center gap-2 text-sm ${getSentimentTextColor(district.sentiment)}`}>
                      {getSentimentIcon(district.sentiment)}
                      <span className="font-medium">
                        {getSentimentLabel(district.sentiment)}
                      </span>
                    </div>
                  </div>
                  <div className={`
                    px-3 py-1.5 rounded-lg font-bold text-sm
                    ${getSentimentColor(district.sentiment)}
                    ${getSentimentTextColor(district.sentiment)}
                    border ${getSentimentBorderColor(district.sentiment)}
                  `}>
                    {(district.sentiment * 100).toFixed(0)}%
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Total Articles</span>
                    <span className="font-semibold text-foreground">{district.articles}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="text-center p-2 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-200/50 dark:border-emerald-800/50">
                      <div className="font-bold text-emerald-700 dark:text-emerald-400">
                        {district.positiveCount}
                      </div>
                      <div className="text-muted-foreground mt-0.5">Positive</div>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-rose-50/50 dark:bg-rose-950/10 border border-rose-200/50 dark:border-rose-800/50">
                      <div className="font-bold text-rose-700 dark:text-rose-400">
                        {district.negativeCount}
                      </div>
                      <div className="text-muted-foreground mt-0.5">Negative</div>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-slate-50 dark:bg-slate-950/10 border border-slate-200 dark:border-slate-800">
                      <div className="font-bold text-slate-700 dark:text-slate-400">
                        {district.neutralCount}
                      </div>
                      <div className="text-muted-foreground mt-0.5">Neutral</div>
                    </div>
                  </div>
                </div>

                {/* Minimal progress bar */}
                <div className="relative h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="absolute inset-0 flex">
                    <div 
                      className="bg-emerald-500/80"
                      style={{ width: `${(district.positiveCount / district.articles) * 100}%` }}
                    />
                    <div 
                      className="bg-rose-500/80"
                      style={{ width: `${(district.negativeCount / district.articles) * 100}%` }}
                    />
                    <div 
                      className="bg-slate-400/50"
                      style={{ width: `${(district.neutralCount / district.articles) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Table */}
      <Card>
        <CardHeader>
          <CardTitle>District Details</CardTitle>
          <CardDescription>Comprehensive breakdown of sentiment metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-bold">District</th>
                  <th className="text-left p-3 font-bold">Sentiment Score</th>
                  <th className="text-left p-3 font-bold">Articles</th>
                  <th className="text-left p-3 font-bold">Positive</th>
                  <th className="text-left p-3 font-bold">Negative</th>
                  <th className="text-left p-3 font-bold">Neutral</th>
                  <th className="text-left p-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody>
                {sortedDistricts.map((district) => (
                  <tr key={district.district} className="border-b hover:bg-muted/50">
                    <td className="p-3 font-semibold">{district.district}</td>
                    <td className="p-3">
                      <span className={`font-bold ${getSentimentTextColor(district.sentiment)}`}>
                        {(district.sentiment * 100).toFixed(1)}%
                      </span>
                    </td>
                    <td className="p-3">{district.articles}</td>
                    <td className="p-3 text-green-600 font-semibold">{district.positiveCount}</td>
                    <td className="p-3 text-red-600 font-semibold">{district.negativeCount}</td>
                    <td className="p-3 text-gray-600 font-semibold">{district.neutralCount}</td>
                    <td className="p-3">
                      <Badge variant={district.sentiment > 0 ? "default" : "destructive"}>
                        {getSentimentLabel(district.sentiment)}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
