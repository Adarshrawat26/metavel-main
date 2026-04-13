import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Plus, RefreshCw, Trash2, Hash, Calendar } from "lucide-react";
import type { KeywordConfig } from "../../types";
import { fetchKeywords, addKeyword, scrapeKeyword } from "../../services/mockData";

export function KeywordsModule() {
  const [keywords, setKeywords] = useState<KeywordConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newKeyword, setNewKeyword] = useState("");
  const [scraping, setScraping] = useState(false);

  useEffect(() => {
    loadKeywords();
  }, []);

  const loadKeywords = async () => {
    try {
      const data = await fetchKeywords();
      setKeywords(data);
    } catch (error) {
      console.error("Error loading keywords:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddKeyword = async () => {
    if (!newKeyword.trim()) return;

    const keyword = newKeyword.trim().toLowerCase();
    
    try {
      setScraping(true);
      console.log(`🔍 Adding keyword: ${keyword}`);
      
      // Add keyword to backend
      await addKeyword(keyword);
      console.log(`✅ Keyword added: ${keyword}`);
      
      // Automatically scrape data for this keyword
      console.log(`🌐 Starting scrape for: ${keyword}`);
      await scrapeKeyword(keyword);
      console.log(`✅ Scraping completed for: ${keyword}`);
      
      // Reload keywords list to get updated data
      await loadKeywords();
      
      setNewKeyword("");
      setDialogOpen(false);
      
      alert(`✅ Keyword "${keyword}" added and scraped successfully! Check the News Feed to see the articles.`);
    } catch (error) {
      console.error("Error adding/scraping keyword:", error);
      alert(`Failed to add keyword "${keyword}". Check console for details.`);
    } finally {
      setScraping(false);
    }
  };

  const handleToggleKeyword = (id: string) => {
    setKeywords(keywords.map(kw => 
      kw.id === id ? { ...kw, active: !kw.active } : kw
    ));
  };

  const handleDeleteKeyword = (id: string) => {
    setKeywords(keywords.filter(kw => kw.id !== id));
  };

  const handleScrapeNow = async (id: string) => {
    const keyword = keywords.find(kw => kw.id === id);
    if (!keyword) return;
    
    try {
      setScraping(true);
      console.log(`🌐 Starting scrape for: ${keyword.keyword}`);
      await scrapeKeyword(keyword.keyword);
      console.log(`✅ Scraping completed for: ${keyword.keyword}`);
      
      // Reload keywords to update counts
      await loadKeywords();
      
      alert(`✅ Scraped "${keyword.keyword}" successfully! Check the News Feed for new articles.`);
    } catch (error) {
      console.error("Error scraping keyword:", error);
      alert(`Failed to scrape "${keyword.keyword}". Check console for details.`);
    } finally {
      setScraping(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const activeCount = keywords.filter(kw => kw.active).length;
  const totalArticles = keywords.reduce((sum, kw) => sum + kw.articleCount, 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="size-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading keywords...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-1000">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Keywords Management</h1>
          <p className="text-muted-foreground mt-2">
            Configure hashtags and keywords for news monitoring
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="size-4" />
              Add Keyword
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Keyword</DialogTitle>
              <DialogDescription>
                Add a new keyword or hashtag to monitor. We'll automatically scrape news articles for this keyword!
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="keyword">Keyword</Label>
                <Input
                  id="keyword"
                  placeholder="e.g., healthcare, education"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddKeyword()}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={scraping}>
                Cancel
              </Button>
              <Button onClick={handleAddKeyword} disabled={!newKeyword.trim() || scraping}>
                {scraping ? (
                  <>
                    <RefreshCw className="size-4 mr-2 animate-spin" />
                    Scraping...
                  </>
                ) : (
                  'Add & Scrape'
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Keywords
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{keywords.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Configured for monitoring
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Keywords
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{activeCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Currently scraping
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
            <div className="text-3xl font-bold text-blue-600">{totalArticles}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Scraped across all keywords
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Keywords List */}
      <Card>
        <CardHeader>
          <CardTitle>Keywords List</CardTitle>
          <CardDescription>Manage your monitored keywords and hashtags</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {keywords.map((keyword) => (
              <div
                key={keyword.id}
                className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <Hash className="size-5 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-lg">{keyword.keyword}</h4>
                      {keyword.active ? (
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          Active
                        </Badge>
                      ) : (
                        <Badge variant="secondary">Inactive</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="size-3" />
                        Created: {formatDate(keyword.createdAt)}
                      </div>
                      <div>•</div>
                      <div>Articles: {keyword.articleCount}</div>
                      <div>•</div>
                      <div>Last scraped: {formatDate(keyword.lastScraped)}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Label htmlFor={`toggle-${keyword.id}`} className="text-sm sr-only">
                      Toggle {keyword.keyword}
                    </Label>
                    <Switch
                      id={`toggle-${keyword.id}`}
                      checked={keyword.active}
                      onCheckedChange={() => handleToggleKeyword(keyword.id)}
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleScrapeNow(keyword.id)}
                    disabled={!keyword.active || scraping}
                    className="gap-2"
                  >
                    <RefreshCw className={`size-3 ${scraping ? 'animate-spin' : ''}`} />
                    {scraping ? 'Scraping...' : 'Scrape Now'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteKeyword(keyword.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            ))}

            {keywords.length === 0 && (
              <div className="text-center py-12">
                <Hash className="size-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No keywords configured yet</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Add your first keyword to start monitoring news
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
