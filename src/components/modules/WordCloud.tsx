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
import { Cloud, RefreshCw, TrendingUp, Hash } from "lucide-react";
import type { WordCloudData, SentimentType } from "../../types";
import { fetchWordCloudData } from "../../services/mockData";

export function WordCloud() {
  const [words, setWords] = useState<WordCloudData[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterSentiment, setFilterSentiment] = useState<string>("all");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await fetchWordCloudData();
      setWords(data);
    } catch (error) {
      console.error("Error loading word cloud data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentColor = (sentiment: SentimentType) => {
    switch (sentiment) {
      case "positive": return "text-green-600 bg-green-100 dark:bg-green-900/30";
      case "negative": return "text-red-600 bg-red-100 dark:bg-red-900/30";
      default: return "text-gray-600 bg-gray-100 dark:bg-gray-800";
    }
  };

  const getSentimentBorderColor = (sentiment: SentimentType) => {
    switch (sentiment) {
      case "positive": return "border-green-600";
      case "negative": return "border-red-600";
      default: return "border-gray-600";
    }
  };

  const getWordSize = (value: number) => {
    const minSize = 14;
    const maxSize = 48;
    const minValue = Math.min(...words.map(w => w.value));
    const maxValue = Math.max(...words.map(w => w.value));
    const normalized = (value - minValue) / (maxValue - minValue);
    return minSize + (normalized * (maxSize - minSize));
  };

  const filteredWords = filterSentiment === "all" 
    ? words 
    : words.filter(w => w.sentiment === filterSentiment);

  // Statistics
  const positiveWords = words.filter(w => w.sentiment === "positive").length;
  const negativeWords = words.filter(w => w.sentiment === "negative").length;
  const neutralWords = words.filter(w => w.sentiment === "neutral").length;
  const totalMentions = words.reduce((sum, w) => sum + w.value, 0);
  const topWord = [...words].sort((a, b) => b.value - a.value)[0];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="size-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading word cloud...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-1000">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Word Cloud</h1>
          <p className="text-muted-foreground mt-2">
            Most frequently mentioned terms with sentiment analysis
          </p>
        </div>
        <Select value={filterSentiment} onValueChange={setFilterSentiment}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sentiments</SelectItem>
            <SelectItem value="positive">Positive Only</SelectItem>
            <SelectItem value="negative">Negative Only</SelectItem>
            <SelectItem value="neutral">Neutral Only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Words
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{words.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Unique terms tracked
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
            <div className="text-3xl font-bold text-blue-600">{totalMentions}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Across all articles
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Top Word
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold capitalize">{topWord?.text}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {topWord?.value} mentions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Sentiment Split
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-green-600 font-bold">{positiveWords}</span>
              <span className="text-muted-foreground">/</span>
              <span className="text-red-600 font-bold">{negativeWords}</span>
              <span className="text-muted-foreground">/</span>
              <span className="text-gray-600 font-bold">{neutralWords}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Positive / Negative / Neutral
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Word Cloud Visualization */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="size-5" />
            Interactive Word Cloud
          </CardTitle>
          <CardDescription>
            Size indicates frequency, color indicates sentiment
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="min-h-[500px] bg-muted/20 rounded-lg p-8 flex flex-wrap items-center justify-center gap-4">
            {filteredWords.map((word, index) => {
              const fontSize = getWordSize(word.value);
              const rotation = Math.random() > 0.7 ? -15 + Math.random() * 30 : 0;
              
              return (
                <div
                  key={index}
                  className={`
                    px-4 py-2 rounded-lg font-bold cursor-pointer
                    transition-all hover:scale-110 hover:shadow-lg
                    ${getSentimentColor(word.sentiment)}
                    border-2 ${getSentimentBorderColor(word.sentiment)}
                  `}
                  style={{
                    fontSize: `${fontSize}px`,
                    transform: `rotate(${rotation}deg)`,
                  }}
                  title={`${word.text}: ${word.value} mentions (${word.sentiment})`}
                >
                  {word.text}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Top Keywords by Sentiment */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Positive Keywords */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-600">
              <TrendingUp className="size-5" />
              Positive Keywords
            </CardTitle>
            <CardDescription>Most frequent positive terms</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {words
                .filter(w => w.sentiment === "positive")
                .sort((a, b) => b.value - a.value)
                .slice(0, 8)
                .map((word, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-muted-foreground">
                        {index + 1}
                      </span>
                      <span className="font-semibold capitalize">{word.text}</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30">
                      {word.value}
                    </Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Negative Keywords */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <TrendingUp className="size-5 rotate-180" />
              Negative Keywords
            </CardTitle>
            <CardDescription>Most frequent negative terms</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {words
                .filter(w => w.sentiment === "negative")
                .sort((a, b) => b.value - a.value)
                .slice(0, 8)
                .map((word, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-muted-foreground">
                        {index + 1}
                      </span>
                      <span className="font-semibold capitalize">{word.text}</span>
                    </div>
                    <Badge className="bg-red-100 text-red-800 dark:bg-red-900/30">
                      {word.value}
                    </Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Neutral Keywords */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-600">
              <Hash className="size-5" />
              Neutral Keywords
            </CardTitle>
            <CardDescription>Most frequent neutral terms</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {words
                .filter(w => w.sentiment === "neutral")
                .sort((a, b) => b.value - a.value)
                .slice(0, 8)
                .map((word, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-muted-foreground">
                        {index + 1}
                      </span>
                      <span className="font-semibold capitalize">{word.text}</span>
                    </div>
                    <Badge variant="secondary">
                      {word.value}
                    </Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Complete Word List Table */}
      <Card>
        <CardHeader>
          <CardTitle>Complete Word List</CardTitle>
          <CardDescription>All tracked keywords with detailed metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-bold">Rank</th>
                  <th className="text-left p-3 font-bold">Keyword</th>
                  <th className="text-left p-3 font-bold">Mentions</th>
                  <th className="text-left p-3 font-bold">Sentiment</th>
                  <th className="text-left p-3 font-bold">Percentage</th>
                </tr>
              </thead>
              <tbody>
                {filteredWords
                  .sort((a, b) => b.value - a.value)
                  .map((word, index) => (
                    <tr key={index} className="border-b hover:bg-muted/50">
                      <td className="p-3 font-bold text-muted-foreground">
                        #{index + 1}
                      </td>
                      <td className="p-3 font-semibold capitalize">{word.text}</td>
                      <td className="p-3 font-bold">{word.value}</td>
                      <td className="p-3">
                        <Badge className={getSentimentColor(word.sentiment)}>
                          {word.sentiment}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden max-w-[100px]">
                            <div
                              className={`h-full ${getSentimentColor(word.sentiment).split(' ')[1]}`}
                              style={{ width: `${(word.value / topWord.value) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {((word.value / totalMentions) * 100).toFixed(1)}%
                          </span>
                        </div>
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
