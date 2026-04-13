"""
API Views for Twitter scraping
"""

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.core.cache import cache
from django.utils import timezone
from .models import Tweet
from .scraper import scrape_twitter
import logging

logger = logging.getLogger(__name__)


class ScrapeTwitterView(APIView):
    """Scrape fresh tweets for a keyword"""
    
    def get(self, request, keyword):
        try:
            logger.info(f"Starting Twitter scrape for keyword: {keyword}")
            
            # Scrape tweets
            tweets_data = scrape_twitter(keyword, max_tweets=20)
            
            if not tweets_data:
                return Response({
                    'message': f'No tweets found for keyword: {keyword}',
                    'tweets_scraped': 0
                }, status=status.HTTP_404_NOT_FOUND)
            
            # Save to database
            saved_count = 0
            for tweet_data in tweets_data:
                try:
                    # Check if tweet already exists (by URL)
                    if not Tweet.objects.filter(url=tweet_data['url']).exists():
                        Tweet.objects.create(**tweet_data)
                        saved_count += 1
                except Exception as e:
                    logger.error(f"Error saving tweet: {str(e)}")
                    continue
            
            # Clear cache for this keyword
            cache.delete(f'twitter_view_{keyword}')
            
            logger.info(f"Scrape complete: {saved_count} new tweets saved")
            
            return Response({
                'message': f'Successfully scraped tweets for: {keyword}',
                'tweets_scraped': len(tweets_data),
                'tweets_saved': saved_count,
                'keyword': keyword
            }, status=status.HTTP_200_OK)
            
        except Exception as e:
            logger.error(f"Error in ScrapeTwitterView: {str(e)}")
            return Response({
                'error': str(e)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class ViewTwitterView(APIView):
    """View stored tweets (instant, reads from database)"""
    
    def get(self, request, keyword):
        try:
            # Check cache first
            cache_key = f'twitter_view_{keyword}'
            cached_data = cache.get(cache_key)
            
            if cached_data:
                logger.info(f"Returning cached Twitter data for keyword: {keyword}")
                return Response(cached_data)
            
            # Get tweets from database
            tweets = Tweet.objects.filter(keyword=keyword).order_by('-published_date')
            
            if not tweets.exists():
                return Response({
                    'message': f'No tweets found for keyword: {keyword}. Try scraping first.',
                    'keyword': keyword,
                    'tweets': []
                }, status=status.HTTP_404_NOT_FOUND)
            
            # Serialize tweets
            tweets_data = []
            for tweet in tweets:
                tweets_data.append({
                    'id': tweet.id,
                    'username': tweet.username,
                    'display_name': tweet.display_name,
                    'content': tweet.content,
                    'url': tweet.url,
                    'published_date': tweet.published_date.isoformat(),
                    'sentiment': tweet.sentiment,
                    'sentiment_score': tweet.sentiment_score,
                    'likes': tweet.likes,
                    'retweets': tweet.retweets,
                    'replies': tweet.replies,
                    'is_verified': tweet.is_verified,
                })
            
            response_data = {
                'keyword': keyword,
                'tweets': tweets_data,
                'total_tweets': len(tweets_data)
            }
            
            # Cache for 5 minutes
            cache.set(cache_key, response_data, 300)
            
            logger.info(f"Returning {len(tweets_data)} tweets for keyword: {keyword}")
            
            return Response(response_data)
            
        except Exception as e:
            logger.error(f"Error in ViewTwitterView: {str(e)}")
            return Response({
                'error': str(e)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class RealTimeSearchView(APIView):
    """Real-time search combining Twitter and News - Auto-scrapes if needed"""
    
    def post(self, request):
        try:
            keyword = request.data.get('keyword', '').strip()
            
            if not keyword:
                return Response({
                    'error': 'Keyword is required'
                }, status=status.HTTP_400_BAD_REQUEST)
            
            logger.info(f"🔍 Real-time search for keyword: {keyword}")
            
            # Get cached data if available
            cache_key = f'realtime_{keyword}'
            cached_data = cache.get(cache_key)
            
            if cached_data:
                logger.info(f"✅ Returning cached real-time data for: {keyword}")
                return Response(cached_data)
            
            # Get recent news (from database)
            from news.models import NewsArticle
            from news.scraper import scrape_google_news
            
            # First, try to find existing articles
            all_news = NewsArticle.objects.all().order_by('-published_date')[:100]
            news_filtered = [n for n in all_news if keyword.lower() in n.title.lower() or keyword.lower() in n.content.lower()][:15]
            
            # If no news found, scrape fresh data
            if len(news_filtered) < 5:
                logger.info(f"🌐 Not enough data found, scraping fresh news for: {keyword}")
                try:
                    # Scrape news for this keyword
                    articles_data = scrape_google_news(keyword, max_articles=15)
                    
                    # Save to database
                    for article_data in articles_data:
                        try:
                            if not NewsArticle.objects.filter(url=article_data['url']).exists():
                                NewsArticle.objects.create(**article_data)
                        except Exception as e:
                            logger.error(f"Error saving article: {str(e)}")
                            continue
                    
                    # Fetch the newly scraped articles
                    news_filtered = list(NewsArticle.objects.filter(keyword=keyword).order_by('-published_date')[:15])
                    logger.info(f"✅ Scraped and saved {len(articles_data)} new articles for: {keyword}")
                    
                except Exception as scrape_error:
                    logger.error(f"Error scraping news: {str(scrape_error)}")
            
            # Prepare news data for response
            news_data = [{
                'title': n.title,
                'source': n.source,
                'sentiment': n.sentiment,
                'published_date': n.published_date.isoformat(),
                'url': n.url,
                'content': n.content[:200] + '...' if len(n.content) > 200 else n.content,
            } for n in news_filtered]
            
            # Get recent tweets (from database) - may be empty if Twitter API not configured
            tweets = Tweet.objects.all().order_by('-published_date')[:50]
            tweets_filtered = [t for t in tweets if keyword.lower() in t.content.lower()][:20]
            
            tweets_data = [{
                'id': t.id,
                'username': t.username,
                'content': t.content,
                'sentiment': t.sentiment,
                'published_date': t.published_date.isoformat(),
                'engagement': t.likes + t.retweets,
                'likes': t.likes,
                'retweets': t.retweets,
            } for t in tweets_filtered]
            
            # Calculate real-time analytics
            total_volume = len(news_filtered) + len(tweets_filtered)
            
            # Sentiment breakdown for news
            positive_news = sum(1 for n in news_filtered if n.sentiment == 'positive')
            negative_news = sum(1 for n in news_filtered if n.sentiment == 'negative')
            neutral_news = len(news_filtered) - positive_news - negative_news
            
            # Sentiment breakdown for tweets
            positive_tweets = sum(1 for t in tweets_filtered if t.sentiment == 'positive')
            negative_tweets = sum(1 for t in tweets_filtered if t.sentiment == 'negative')
            neutral_tweets = len(tweets_filtered) - positive_tweets - negative_tweets
            
            # Combined sentiment
            total_positive = positive_news + positive_tweets
            total_negative = negative_news + negative_tweets
            total_neutral = neutral_news + neutral_tweets
            
            # At-risk conversations (negative items)
            at_risk = total_negative
            
            # Average engagement (from tweets)
            avg_engagement = sum(t.likes + t.retweets for t in tweets_filtered) / len(tweets_filtered) if len(tweets_filtered) > 0 else 0
            
            # Gap ratio (news vs twitter volume)
            gap_ratio = (len(news_filtered) / len(tweets_filtered)) if len(tweets_filtered) > 0 else len(news_filtered)
            
            analytics = {
                'total_volume': total_volume,
                'at_risk_conversations': at_risk,
                'avg_engagement': round(avg_engagement, 1),
                'gap_ratio': round(gap_ratio, 2),
                'sentiment_breakdown': {
                    'positive': total_positive,
                    'negative': total_negative,
                    'neutral': total_neutral,
                }
            }
            
            response_data = {
                'keyword': keyword,
                'analytics': analytics,
                'tweets': tweets_data,
                'news': news_data,
                'scraped_fresh': len(news_filtered) >= 5  # Indicates if fresh data was scraped
            }
            
            logger.info(f"✅ Real-time search complete: {total_volume} items ({len(news_filtered)} news, {len(tweets_filtered)} tweets) for '{keyword}'")
            
            # Cache for 5 minutes (longer if fresh data was scraped)
            cache_time = 300 if len(news_filtered) >= 5 else 120
            cache.set(cache_key, response_data, cache_time)
            
            return Response(response_data)
            
        except Exception as e:
            logger.error(f"❌ Error in RealTimeSearchView: {str(e)}", exc_info=True)
            # Return empty data instead of error to prevent frontend crash
            return Response({
                'keyword': keyword if 'keyword' in locals() else '',
                'analytics': {
                    'total_volume': 0,
                    'at_risk_conversations': 0,
                    'avg_engagement': 0,
                    'gap_ratio': 0,
                    'sentiment_breakdown': {
                        'positive': 0,
                        'negative': 0,
                        'neutral': 0,
                    }
                },
                'tweets': [],
                'news': [],
                'error': str(e)
            }, status=status.HTTP_200_OK)
