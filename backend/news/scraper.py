"""
Google News Scraper using RSS + Newspaper3k
"""

import feedparser
from newspaper import Article
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
from datetime import datetime
import time
import logging

logger = logging.getLogger(__name__)


class GoogleNewsScraper:
    """Scrape news articles from Google News RSS feed"""
    
    def __init__(self):
        self.analyzer = SentimentIntensityAnalyzer()
    
    def scrape(self, keyword, max_articles=15, language='en', region='IN'):
        """
        Scrape news articles for a given keyword
        
        Args:
            keyword: Search keyword
            max_articles: Maximum number of articles to scrape
            language: Language code (default: 'en')
            region: Region code (default: 'IN' for India)
        
        Returns:
            List of article dictionaries
        """
        articles = []
        
        try:
            # Google News RSS feed URL
            url = f'https://news.google.com/rss/search?q={keyword}&hl={language}-{region}&gl={region}&ceid={region}:{language}'
            
            logger.info(f"Fetching RSS feed for keyword: {keyword}")
            feed = feedparser.parse(url)
            
            logger.info(f"Found {len(feed.entries)} articles in RSS feed")
            
            for entry in feed.entries[:max_articles]:
                try:
                    article_data = self._extract_article(entry, keyword)
                    if article_data:
                        articles.append(article_data)
                        logger.info(f"Scraped article: {article_data['title'][:50]}...")
                    
                    # Be polite - don't hammer the server
                    time.sleep(1)
                    
                except Exception as e:
                    logger.error(f"Error extracting article: {str(e)}")
                    continue
            
            logger.info(f"Successfully scraped {len(articles)} articles for '{keyword}'")
            
        except Exception as e:
            logger.error(f"Error scraping Google News: {str(e)}")
        
        return articles
    
    def _extract_article(self, entry, keyword):
        """Extract article data from RSS entry"""
        
        try:
            # Google News RSS URLs are redirect URLs
            # entry.link = Google News redirect URL (clickable)
            google_news_url = entry.link
            
            # Try to parse the article for content extraction
            # Newspaper3k will follow redirects to get actual article
            article = Article(entry.link)
            article.download()
            article.parse()
            
            # Get the final URL after redirect (actual article URL)
            actual_article_url = article.url if article.url else entry.link
            
            # Get article text
            content = article.text if article.text else entry.get('summary', '')
            
            if not content or len(content) < 50:
                logger.warning(f"Article content too short, skipping: {entry.link}")
                return None
            
            # Analyze sentiment
            sentiment_scores = self.analyzer.polarity_scores(content)
            compound_score = sentiment_scores['compound']
            
            # Determine sentiment category
            if compound_score >= 0.05:
                sentiment = 'positive'
            elif compound_score <= -0.05:
                sentiment = 'negative'
            else:
                sentiment = 'neutral'
            
            # Extract publish date
            published_date = entry.get('published_parsed')
            if published_date:
                published_date = datetime(*published_date[:6])
            else:
                published_date = datetime.now()
            
            # Extract source from entry (more reliable than URL parsing)
            source = entry.get('source', {}).get('title', 'Unknown')
            if not source or source == 'Unknown':
                # Try to extract from actual article URL
                from urllib.parse import urlparse
                parsed_url = urlparse(actual_article_url)
                source = parsed_url.netloc.replace('www.', '').replace('.com', '').title()
            
            # Auto-categorize article
            category = self._categorize_article(content, keyword)
            
            return {
                'keyword': keyword,
                'title': entry.title,
                'content': content[:5000],  # Limit content length
                'url': actual_article_url,  # Use actual article URL (after redirect)
                'source': source,
                'published_date': published_date,
                'sentiment': sentiment,
                'sentiment_score': compound_score,
                'category': category,
                'engagement_score': self._calculate_engagement(sentiment_scores),
            }
            
        except Exception as e:
            logger.error(f"Error parsing article {entry.link}: {str(e)}")
            return None
    
    def _categorize_article(self, content, keyword):
        """Auto-categorize article based on content and keyword"""
        
        content_lower = content.lower()
        keyword_lower = keyword.lower()
        
        categories = {
            'governance': ['government', 'policy', 'minister', 'election', 'governance', 'administration'],
            'poverty': ['poverty', 'poor', 'unemployment', 'welfare', 'subsidy', 'ration'],
            'education': ['education', 'school', 'student', 'teacher', 'university', 'literacy'],
            'healthcare': ['health', 'hospital', 'doctor', 'medical', 'disease', 'treatment'],
            'agriculture': ['farmer', 'agriculture', 'crop', 'irrigation', 'farming', 'harvest'],
            'infrastructure': ['infrastructure', 'road', 'bridge', 'construction', 'development'],
        }
        
        # Check keyword first
        for category, keywords in categories.items():
            if keyword_lower in keywords:
                return category
        
        # Check content
        category_scores = {}
        for category, keywords in categories.items():
            score = sum(1 for kw in keywords if kw in content_lower)
            category_scores[category] = score
        
        # Return category with highest score
        if max(category_scores.values()) > 0:
            return max(category_scores, key=category_scores.get)
        
        return 'other'
    
    def _calculate_engagement(self, sentiment_scores):
        """Calculate engagement score based on sentiment intensity"""
        
        # Higher absolute values = more engaging content
        pos = sentiment_scores['pos']
        neg = sentiment_scores['neg']
        
        engagement = int((pos + neg) * 100)
        return min(engagement, 100)  # Cap at 100


# Convenience function
def scrape_google_news(keyword, max_articles=15):
    """Scrape Google News for a keyword"""
    scraper = GoogleNewsScraper()
    return scraper.scrape(keyword, max_articles)
