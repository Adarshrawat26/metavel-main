"""
API Views for News scraping and analytics
"""

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.core.cache import cache
from django.utils import timezone
from .models import NewsArticle, Keyword
from .scraper import scrape_google_news
from .analytics import (
    calculate_kpi_metrics,
    get_issue_spike_alerts,
    get_district_sentiment,
    get_word_cloud_data,
    get_emerging_issues,
    get_share_of_voice
)
import logging

logger = logging.getLogger(__name__)


class ScrapeNewsView(APIView):
    """Scrape fresh news articles for a keyword"""
    
    def get(self, request, keyword):
        try:
            logger.info(f"Starting news scrape for keyword: {keyword}")
            
            # Scrape news
            articles_data = scrape_google_news(keyword, max_articles=15)
            
            if not articles_data:
                return Response({
                    'message': f'No articles found for keyword: {keyword}',
                    'articles_scraped': 0
                }, status=status.HTTP_404_NOT_FOUND)
            
            # Save to database
            saved_count = 0
            for article_data in articles_data:
                try:
                    # Check if article already exists (by URL)
                    if not NewsArticle.objects.filter(url=article_data['url']).exists():
                        NewsArticle.objects.create(**article_data)
                        saved_count += 1
                except Exception as e:
                    logger.error(f"Error saving article: {str(e)}")
                    continue
            
            # Update keyword tracking
            keyword_obj, created = Keyword.objects.get_or_create(keyword=keyword)
            keyword_obj.last_scraped = timezone.now()
            keyword_obj.scrape_count += 1
            keyword_obj.save()
            
            # Clear cache for this keyword
            cache.delete(f'news_view_{keyword}')
            cache.delete('dashboard_data')
            
            logger.info(f"Scrape complete: {saved_count} new articles saved")
            
            return Response({
                'message': f'Successfully scraped news for: {keyword}',
                'articles_scraped': len(articles_data),
                'articles_saved': saved_count,
                'keyword': keyword
            }, status=status.HTTP_200_OK)
            
        except Exception as e:
            logger.error(f"Error in ScrapeNewsView: {str(e)}")
            return Response({
                'error': str(e)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class ViewNewsView(APIView):
    """View stored news articles (instant, reads from database)"""
    
    def get(self, request, keyword):
        try:
            # Check cache first
            cache_key = f'news_view_{keyword}'
            cached_data = cache.get(cache_key)
            
            if cached_data:
                logger.info(f"Returning cached data for keyword: {keyword}")
                return Response(cached_data)
            
            # Get articles from database
            articles = NewsArticle.objects.filter(keyword=keyword).order_by('-published_date')
            
            if not articles.exists():
                return Response({
                    'message': f'No articles found for keyword: {keyword}. Try scraping first.',
                    'keyword': keyword,
                    'articles': [],
                    'kpis': {}
                }, status=status.HTTP_404_NOT_FOUND)
            
            # Serialize articles
            articles_data = []
            for article in articles:
                articles_data.append({
                    'id': article.id,
                    'title': article.title,
                    'content': article.content[:500],  # Preview
                    'url': article.url,
                    'source': article.source,
                    'published_date': article.published_date.isoformat(),
                    'sentiment': article.sentiment,
                    'sentiment_score': article.sentiment_score,
                    'category': article.category,
                    'engagement_score': article.engagement_score,
                })
            
            # Calculate KPIs
            kpis = calculate_kpi_metrics(NewsArticle, keyword=keyword)
            
            response_data = {
                'keyword': keyword,
                'articles': articles_data,
                'kpis': kpis,
                'total_articles': len(articles_data)
            }
            
            # Cache for 5 minutes
            cache.set(cache_key, response_data, 300)
            
            logger.info(f"Returning {len(articles_data)} articles for keyword: {keyword}")
            
            return Response(response_data)
            
        except Exception as e:
            logger.error(f"Error in ViewNewsView: {str(e)}")
            return Response({
                'error': str(e)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class KPIView(APIView):
    """Get KPI metrics only"""
    
    def get(self, request, keyword=None):
        try:
            kpis = calculate_kpi_metrics(NewsArticle, keyword=keyword)
            return Response({'kpis': kpis})
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class DashboardView(APIView):
    """Get complete dashboard data for multiple keywords"""
    
    def post(self, request):
        try:
            keywords = request.data.get('keywords', [])
            
            if not keywords:
                keywords = list(Keyword.objects.filter(is_active=True).values_list('keyword', flat=True))
            
            # Check cache
            cache_key = 'dashboard_data'
            cached_data = cache.get(cache_key)
            
            if cached_data:
                return Response(cached_data)
            
            # Calculate overall KPIs
            overall_kpis = calculate_kpi_metrics(NewsArticle)
            
            # Get issue spike alerts
            spike_alerts = get_issue_spike_alerts(NewsArticle)
            
            # Get recent news (all keywords)
            recent_news = NewsArticle.objects.all().order_by('-published_date')[:20]
            recent_news_data = [{
                'id': article.id,
                'title': article.title,
                'keyword': article.keyword,
                'source': article.source,
                'published_date': article.published_date.isoformat(),
                'sentiment': article.sentiment,
                'url': article.url,
            } for article in recent_news]
            
            # Get share of voice
            share_of_voice = get_share_of_voice(NewsArticle)
            
            response_data = {
                'kpis': overall_kpis,
                'spike_alerts': spike_alerts,
                'recent_news': recent_news_data,
                'share_of_voice': share_of_voice,
                'keywords': keywords,
            }
            
            # Cache for 5 minutes
            cache.set(cache_key, response_data, 300)
            
            return Response(response_data)
            
        except Exception as e:
            logger.error(f"Error in DashboardView: {str(e)}")
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class DistrictHeatmapView(APIView):
    """Get district-wise sentiment heatmap"""
    
    def get(self, request):
        try:
            cache_key = 'district_heatmap'
            cached_data = cache.get(cache_key)
            
            if cached_data:
                return Response(cached_data)
            
            district_data = get_district_sentiment(NewsArticle)
            
            # Cache for 10 minutes
            cache.set(cache_key, district_data, 600)
            
            return Response({'districts': district_data})
            
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class WordCloudView(APIView):
    """Get word cloud data"""
    
    def get(self, request):
        try:
            keyword = request.query_params.get('keyword', None)
            
            cache_key = f'word_cloud_{keyword}' if keyword else 'word_cloud_all'
            cached_data = cache.get(cache_key)
            
            if cached_data:
                return Response(cached_data)
            
            word_cloud = get_word_cloud_data(NewsArticle, keyword=keyword)
            
            response_data = {'words': word_cloud}
            
            # Cache for 15 minutes
            cache.set(cache_key, response_data, 900)
            
            return Response(response_data)
            
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class EmergingIssuesView(APIView):
    """Get emerging issues"""
    
    def get(self, request):
        try:
            cache_key = 'emerging_issues'
            cached_data = cache.get(cache_key)
            
            if cached_data:
                return Response(cached_data)
            
            issues = get_emerging_issues(NewsArticle)
            
            response_data = {'issues': issues}
            
            # Cache for 10 minutes
            cache.set(cache_key, response_data, 600)
            
            return Response(response_data)
            
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class KeywordManagementView(APIView):
    """Manage keywords for scraping"""
    
    def get(self, request):
        """List all keywords"""
        keywords = Keyword.objects.all()
        data = [{
            'keyword': k.keyword,
            'is_active': k.is_active,
            'last_scraped': k.last_scraped.isoformat() if k.last_scraped else None,
            'scrape_count': k.scrape_count,
        } for k in keywords]
        return Response({'keywords': data})
    
    def post(self, request):
        """Add a new keyword"""
        keyword = request.data.get('keyword', '').strip()
        
        if not keyword:
            return Response({'error': 'Keyword is required'}, status=status.HTTP_400_BAD_REQUEST)
        
        keyword_obj, created = Keyword.objects.get_or_create(keyword=keyword)
        
        if created:
            return Response({
                'message': f'Keyword "{keyword}" added successfully',
                'keyword': keyword
            }, status=status.HTTP_201_CREATED)
        else:
            return Response({
                'message': f'Keyword "{keyword}" already exists',
                'keyword': keyword
            }, status=status.HTTP_200_OK)
    
    def delete(self, request):
        """Delete a keyword"""
        keyword = request.data.get('keyword', '').strip()
        
        try:
            keyword_obj = Keyword.objects.get(keyword=keyword)
            keyword_obj.delete()
            return Response({'message': f'Keyword "{keyword}" deleted successfully'})
        except Keyword.DoesNotExist:
            return Response({'error': 'Keyword not found'}, status=status.HTTP_404_NOT_FOUND)
