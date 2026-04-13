"""
Twitter Scraper using TwitterAPI.io
"""

import requests
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
from datetime import datetime
from django.conf import settings
import logging

logger = logging.getLogger(__name__)


class TwitterScraper:
    """Scrape tweets using TwitterAPI.io"""
    
    def __init__(self):
        self.api_key = settings.TWITTER_API_KEY
        self.base_url = "https://api.twitterapi.io"  # Correct base URL
        self.analyzer = SentimentIntensityAnalyzer()
    
    def scrape(self, keyword, max_tweets=20):
        """
        Scrape tweets for a given keyword
        
        Args:
            keyword: Search keyword or hashtag
            max_tweets: Maximum number of tweets to scrape
        
        Returns:
            List of tweet dictionaries
        """
        tweets = []
        
        if not self.api_key:
            logger.error("Twitter API key not configured")
            return tweets
        
        try:
            # Prepare request
            headers = {
                "x-api-key": self.api_key,  # TwitterAPI.io uses x-api-key header
                "Content-Type": "application/json"
            }
            
            params = {
                "query": keyword,
                "max_results": max_tweets,
                "tweet_fields": "created_at,public_metrics,author_id",
                "user_fields": "username,name,verified"
            }
            
            logger.info(f"Fetching tweets for keyword: {keyword}")
            
            response = requests.get(
                f"{self.base_url}/search",  # Simplified endpoint
                headers=headers,
                params=params,
                timeout=30
            )
            
            if response.status_code != 200:
                logger.error(f"Twitter API error: {response.status_code} - {response.text}")
                return tweets
            
            data = response.json()
            
            if 'data' not in data:
                logger.warning(f"No tweets found for keyword: {keyword}")
                return tweets
            
            # Extract tweets
            for tweet_data in data['data']:
                try:
                    tweet = self._extract_tweet(tweet_data, keyword)
                    if tweet:
                        tweets.append(tweet)
                        logger.info(f"Scraped tweet from @{tweet['username']}")
                        
                except Exception as e:
                    logger.error(f"Error extracting tweet: {str(e)}")
                    continue
            
            logger.info(f"Successfully scraped {len(tweets)} tweets for '{keyword}'")
            
        except Exception as e:
            logger.error(f"Error scraping Twitter: {str(e)}")
        
        return tweets
    
    def _extract_tweet(self, tweet_data, keyword):
        """Extract tweet data from API response"""
        
        try:
            content = tweet_data.get('text', '')
            
            if not content or len(content) < 10:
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
            created_at = tweet_data.get('created_at')
            if created_at:
                published_date = datetime.strptime(created_at, '%Y-%m-%dT%H:%M:%S.%fZ')
            else:
                published_date = datetime.now()
            
            # Extract user info
            author = tweet_data.get('author', {})
            username = author.get('username', 'unknown')
            display_name = author.get('name', username)
            is_verified = author.get('verified', False)
            
            # Extract engagement metrics
            metrics = tweet_data.get('public_metrics', {})
            likes = metrics.get('like_count', 0)
            retweets = metrics.get('retweet_count', 0)
            replies = metrics.get('reply_count', 0)
            
            # Construct tweet URL
            tweet_id = tweet_data.get('id')
            url = f"https://twitter.com/{username}/status/{tweet_id}" if tweet_id else ""
            
            return {
                'keyword': keyword,
                'username': username,
                'display_name': display_name,
                'content': content,
                'url': url,
                'published_date': published_date,
                'sentiment': sentiment,
                'sentiment_score': compound_score,
                'likes': likes,
                'retweets': retweets,
                'replies': replies,
                'is_verified': is_verified,
            }
            
        except Exception as e:
            logger.error(f"Error parsing tweet: {str(e)}")
            return None


# Convenience function
def scrape_twitter(keyword, max_tweets=20):
    """Scrape Twitter for a keyword"""
    scraper = TwitterScraper()
    return scraper.scrape(keyword, max_tweets)
