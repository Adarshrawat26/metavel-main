"""
Dashboard views for strategic analytics
"""

from rest_framework.views import APIView
from rest_framework.response import Response
from django.core.cache import cache
from news.models import NewsArticle
from twitter.models import Tweet
from news.analytics import (
    calculate_kpi_metrics,
    get_issue_spike_alerts,
    get_district_sentiment,
    get_emerging_issues,
    get_share_of_voice
)
import logging

logger = logging.getLogger(__name__)


class StrategicAnalyticsView(APIView):
    """Strategic analytics dashboard data"""
    
    def get(self, request):
        try:
            cache_key = 'strategic_analytics'
            cached_data = cache.get(cache_key)
            
            if cached_data:
                return Response(cached_data)
            
            # Overall KPIs
            kpis = calculate_kpi_metrics(NewsArticle)
            
            # Issue spike alerts
            spike_alerts = get_issue_spike_alerts(NewsArticle)
            
            # Emerging issues
            emerging_issues = get_emerging_issues(NewsArticle, days=7)
            
            # Recent news
            recent_news = NewsArticle.objects.all().order_by('-published_date')[:15]
            news_data = [{
                'title': n.title,
                'keyword': n.keyword,
                'source': n.source,
                'sentiment': n.sentiment,
                'published_date': n.published_date.isoformat(),
                'url': n.url,
            } for n in recent_news]
            
            # Share of voice
            share_of_voice = get_share_of_voice(NewsArticle)
            
            response_data = {
                'kpis': kpis,
                'spike_alerts': spike_alerts[:5],  # Top 5
                'emerging_issues': emerging_issues[:5],  # Top 5
                'recent_news': news_data,
                'share_of_voice': share_of_voice,
            }
            
            # Cache for 5 minutes
            cache.set(cache_key, response_data, 300)
            
            return Response(response_data)
            
        except Exception as e:
            logger.error(f"Error in StrategicAnalyticsView: {str(e)}")
            return Response({'error': str(e)}, status=500)
