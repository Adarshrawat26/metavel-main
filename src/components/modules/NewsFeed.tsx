import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { 
  ExternalLink, 
  Search, 
  Filter,
  TrendingUp,
  TrendingDown,
  Minus,
  RefreshCw
} from "lucide-react";
import type { NewsArticle, SentimentType } from "../../types";
import { fetchNewsArticles } from "../../services/mockData";

export function NewsFeed() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sentimentFilter, setSentimentFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  useEffect(() => {
    loadArticles();
  }, []);

  useEffect(() => {
    filterArticles();
  }, [articles, searchQuery, sentimentFilter, categoryFilter]);

  const loadArticles = async () => {
    setLoading(true);
    try {
      console.log('🔄 Fetching articles from backend...');
      const data = await fetchNewsArticles();
      console.log('✅ Received articles:', data.length);
      if (data && data.length > 0) {
        console.log('📰 First article:', data[0].title);
        console.log('🔗 First URL:', data[0].url);
      }
      setArticles(data);
    } catch (error) {
      console.error("❌ Error loading articles:", error);
      // Show error to user
      alert('Failed to load articles from backend. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  const filterArticles = () => {
    let filtered = [...articles];

    if (searchQuery) {
      filtered = filtered.filter(article => 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.keywords.some(kw => kw.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (sentimentFilter !== "all") {
      filtered = filtered.filter(article => article.sentiment === sentimentFilter);
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter(article => article.category === categoryFilter);
    }

    setFilteredArticles(filtered);
  };

  const getSentimentIcon = (sentiment: SentimentType) => {
    switch (sentiment) {
      case "positive":
        return <TrendingUp className="size-4 text-green-600" />;
      case "negative":
        return <TrendingDown className="size-4 text-red-600" />;
      default:
        return <Minus className="size-4 text-gray-600" />;
    }
  };

  const getSentimentBadge = (sentiment: SentimentType) => {
    switch (sentiment) {
      case "positive":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "negative":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400";
    }
  };

  const getSentimentScore = (score: number) => {
    return (score * 100).toFixed(0);
  };

  const categories = ["all", ...Array.from(new Set(articles.map(a => a.category).filter(Boolean)))];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="size-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading news feed...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-1000">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight">News Feed</h1>
        <p className="text-muted-foreground mt-2">
          Latest news articles scraped from Google News with sentiment analysis
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Filter className="size-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Sentiment Filter */}
            <Select value={sentimentFilter} onValueChange={setSentimentFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Sentiment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sentiments</SelectItem>
                <SelectItem value="positive">Positive</SelectItem>
                <SelectItem value="negative">Negative</SelectItem>
                <SelectItem value="neutral">Neutral</SelectItem>
              </SelectContent>
            </Select>

            {/* Category Filter */}
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>
                    {cat === "all" ? "All Categories" : cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              Showing {filteredArticles.length} of {articles.length} articles
            </p>
            {(searchQuery || sentimentFilter !== "all" || categoryFilter !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSentimentFilter("all");
                  setCategoryFilter("all");
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredArticles.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No articles found matching your filters</p>
            </CardContent>
          </Card>
        ) : (
          filteredArticles.map((article) => (
            <Card key={article.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 line-clamp-2">
                        {article.title}
                      </h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="outline" className="text-xs">
                          {article.source}
                        </Badge>
                        {article.category && (
                          <Badge variant="outline" className="text-xs">
                            {article.category}
                          </Badge>
                        )}
                        {article.district && (
                          <Badge variant="outline" className="text-xs">
                            {article.district}
                          </Badge>
                        )}
                        <span className="text-xs text-muted-foreground">
                          {new Date(article.publishedAt).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={getSentimentBadge(article.sentiment)}>
                        <span className="flex items-center gap-1">
                          {getSentimentIcon(article.sentiment)}
                          {article.sentiment}
                        </span>
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        Score: {getSentimentScore(article.sentimentScore)}%
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {article.content}
                  </p>

                  {/* Keywords */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-muted-foreground">Keywords:</span>
                    {article.keywords.map((keyword, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        #{keyword}
                      </Badge>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="flex items-center gap-2">
                      {article.sentiment === "positive" && (
                        <div className="text-sm text-green-600 font-medium">
                          ↑ Positive sentiment
                        </div>
                      )}
                      {article.sentiment === "negative" && (
                        <div className="text-sm text-red-600 font-medium">
                          ↓ Negative sentiment
                        </div>
                      )}
                      {article.sentiment === "neutral" && (
                        <div className="text-sm text-gray-600 font-medium">
                          → Neutral sentiment
                        </div>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-2"
                      onClick={() => window.open(article.url, "_blank")}
                    >
                      Read More
                      <ExternalLink className="size-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
