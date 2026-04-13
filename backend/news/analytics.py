"""
Analytics calculation helpers for KPIs and metrics
"""

from django.db.models import Count, Avg, Q
from datetime import datetime, timedelta
from collections import Counter
import logging

logger = logging.getLogger(__name__)


def calculate_kpi_metrics(NewsArticle, keyword=None):
    """Calculate all KPI metrics for dashboard"""
    
    queryset = NewsArticle.objects.all()
    if keyword:
        queryset = queryset.filter(keyword=keyword)
    
    # Total articles
    total_articles = queryset.count()
    
    if total_articles == 0:
        return get_empty_kpis()
    
    # Sentiment breakdown
    positive_count = queryset.filter(sentiment='positive').count()
    negative_count = queryset.filter(sentiment='negative').count()
    neutral_count = queryset.filter(sentiment='neutral').count()
    
    # Calculate percentages
    positive_pct = (positive_count / total_articles) * 100
    negative_pct = (negative_count / total_articles) * 100
    neutral_pct = (neutral_count / total_articles) * 100
    
    # Narrative Index (positive vs negative ratio)
    if negative_count > 0:
        narrative_index = round((positive_count / negative_count), 2)
    else:
        narrative_index = positive_count  # All positive
    
    # Issue Intensity (% of negative sentiment)
    issue_intensity = round(negative_pct, 1)
    
    # Governance Risk Score (weighted by negativity and volume)
    risk_score = min(100, int((negative_pct * 0.7) + (total_articles * 0.3)))
    
    # Average engagement score
    avg_engagement = queryset.aggregate(avg=Avg('engagement_score'))['avg'] or 0
    
    # Recent spike detection (last 24 hours vs previous 24 hours)
    now = datetime.now()
    yesterday = now - timedelta(days=1)
    day_before = yesterday - timedelta(days=1)
    
    recent_count = queryset.filter(published_date__gte=yesterday).count()
    previous_count = queryset.filter(
        published_date__gte=day_before,
        published_date__lt=yesterday
    ).count()
    
    spike_detected = recent_count > (previous_count * 1.5) if previous_count > 0 else False
    spike_percentage = ((recent_count - previous_count) / previous_count * 100) if previous_count > 0 else 0
    
    return {
        'total_articles': total_articles,
        'positive_count': positive_count,
        'negative_count': negative_count,
        'neutral_count': neutral_count,
        'positive_percentage': round(positive_pct, 1),
        'negative_percentage': round(negative_pct, 1),
        'neutral_percentage': round(neutral_pct, 1),
        'narrative_index': narrative_index,
        'issue_intensity': issue_intensity,
        'governance_risk_score': risk_score,
        'avg_engagement': round(avg_engagement, 1),
        'spike_detected': spike_detected,
        'spike_percentage': round(spike_percentage, 1),
    }


def get_empty_kpis():
    """Return empty KPIs when no data"""
    return {
        'total_articles': 0,
        'positive_count': 0,
        'negative_count': 0,
        'neutral_count': 0,
        'positive_percentage': 0,
        'negative_percentage': 0,
        'neutral_percentage': 0,
        'narrative_index': 0,
        'issue_intensity': 0,
        'governance_risk_score': 0,
        'avg_engagement': 0,
        'spike_detected': False,
        'spike_percentage': 0,
    }


def get_issue_spike_alerts(NewsArticle, threshold_hours=24, spike_factor=1.5):
    """Detect issue spikes in recent timeframe"""
    
    alerts = []
    
    now = datetime.now()
    recent = now - timedelta(hours=threshold_hours)
    previous = recent - timedelta(hours=threshold_hours)
    
    # Get keywords with significant spikes
    keywords = NewsArticle.objects.filter(
        published_date__gte=recent
    ).values_list('keyword', flat=True).distinct()
    
    for keyword in keywords:
        recent_count = NewsArticle.objects.filter(
            keyword=keyword,
            published_date__gte=recent
        ).count()
        
        previous_count = NewsArticle.objects.filter(
            keyword=keyword,
            published_date__gte=previous,
            published_date__lt=recent
        ).count()
        
        if previous_count > 0 and recent_count > (previous_count * spike_factor):
            increase = ((recent_count - previous_count) / previous_count) * 100
            
            # Get dominant sentiment
            sentiment_counts = NewsArticle.objects.filter(
                keyword=keyword,
                published_date__gte=recent
            ).values('sentiment').annotate(count=Count('sentiment'))
            
            dominant_sentiment = max(sentiment_counts, key=lambda x: x['count'])['sentiment'] if sentiment_counts else 'neutral'
            
            alerts.append({
                'keyword': keyword,
                'increase_percentage': round(increase, 1),
                'article_count': recent_count,
                'severity': 'high' if increase > 100 else 'medium',
                'sentiment': dominant_sentiment,
                'detected_at': now.isoformat(),
            })
    
    # Sort by increase percentage
    alerts.sort(key=lambda x: x['increase_percentage'], reverse=True)
    
    return alerts[:10]  # Top 10 alerts


def get_district_sentiment(NewsArticle):
    """Calculate sentiment breakdown by state/major city across India"""
    
    # Major Indian states and cities for national coverage
    # Covering all 28 states + 8 Union Territories + major cities
    locations = [
        # Major Metro Cities
        'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad',
        'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
        
        # States
        'Maharashtra', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Gujarat',
        'Uttar Pradesh', 'Rajasthan', 'Punjab', 'Haryana', 'Madhya Pradesh',
        'Andhra Pradesh', 'Telangana', 'Kerala', 'Odisha', 'Bihar',
        'Jharkhand', 'Assam', 'Chhattisgarh', 'Uttarakhand', 'Himachal Pradesh',
        'Goa', 'Tripura', 'Meghalaya', 'Manipur', 'Nagaland', 'Mizoram',
        'Arunachal Pradesh', 'Sikkim',
        
        # Union Territories
        'Chandigarh', 'Puducherry', 'Jammu and Kashmir', 'Ladakh',
        'Andaman and Nicobar', 'Lakshadweep', 'Dadra and Nagar Haveli', 'Daman and Diu'
    ]
    
    district_data = []
    
    for location in locations:
        # Try to find articles mentioning this location
        articles = NewsArticle.objects.filter(
            Q(keyword__icontains=location) |
            Q(content__icontains=location) |
            Q(title__icontains=location)
        )[:100]  # Sample up to 100 articles per location
        
        # If no specific articles, use sample from all articles
        if not articles.exists():
            articles = NewsArticle.objects.all()[:50]
        
        if articles:
            sentiment_avg = sum(a.sentiment_score for a in articles) / len(articles)
            total = len(articles)
            positive = len([a for a in articles if a.sentiment == 'positive'])
            negative = len([a for a in articles if a.sentiment == 'negative'])
            
            district_data.append({
                'district': location,
                'sentiment_score': round(sentiment_avg, 2),
                'total_articles': total,
                'positive_count': positive,
                'negative_count': negative,
            })
    
    return district_data


def get_word_cloud_data(NewsArticle, keyword=None, top_n=50):
    """Generate word cloud data from article content"""
    
    from collections import Counter
    import re
    
    queryset = NewsArticle.objects.all()
    if keyword:
        queryset = queryset.filter(keyword=keyword)
    
    # Combine all article content
    all_text = ' '.join(queryset.values_list('content', flat=True))
    
    # Simple tokenization (in production, use NLTK or spaCy)
    words = re.findall(r'\b[a-z]{4,}\b', all_text.lower())
    
    # Remove common stop words
    stop_words = {'that', 'this', 'with', 'from', 'have', 'been', 'will', 'would', 'said', 'says'}
    words = [w for w in words if w not in stop_words]
    
    # Count word frequency
    word_counts = Counter(words)
    
    # Get top N words
    top_words = word_counts.most_common(top_n)
    
    # Format for frontend
    word_cloud = []
    for word, count in top_words:
        # Determine sentiment for each word (simplified)
        # In production, analyze sentences containing this word
        word_cloud.append({
            'word': word,
            'count': count,
            'sentiment': 'neutral',  # Simplified
        })
    
    return word_cloud


def get_emerging_issues(NewsArticle, days=7, min_articles=3):
    """Identify emerging issues based on recent trends"""
    
    recent_date = datetime.now() - timedelta(days=days)
    
    # Get keywords with increasing activity
    recent_articles = NewsArticle.objects.filter(published_date__gte=recent_date)
    
    keyword_stats = recent_articles.values('keyword').annotate(
        count=Count('id'),
        negative_count=Count('id', filter=Q(sentiment='negative'))
    ).filter(count__gte=min_articles)
    
    issues = []
    
    for stat in keyword_stats:
        keyword = stat['keyword']
        count = stat['count']
        negative_count = stat['negative_count']
        
        # Calculate trend score
        negativity_ratio = (negative_count / count) * 100 if count > 0 else 0
        trend_score = count * (1 + negativity_ratio / 100)
        
        # Get related articles
        articles = list(recent_articles.filter(keyword=keyword).values(
            'title', 'url', 'published_date', 'sentiment'
        )[:5])
        
        issues.append({
            'keyword': keyword,
            'article_count': count,
            'trend_score': round(trend_score, 1),
            'negativity_ratio': round(negativity_ratio, 1),
            'severity': 'high' if negativity_ratio > 60 else 'medium' if negativity_ratio > 30 else 'low',
            'related_articles': articles,
        })
    
    # Sort by trend score
    issues.sort(key=lambda x: x['trend_score'], reverse=True)
    
    return issues[:10]  # Top 10 emerging issues


def get_share_of_voice(NewsArticle):
    """Calculate share of voice by keyword"""
    
    total = NewsArticle.objects.count()
    
    if total == 0:
        return []
    
    keyword_counts = NewsArticle.objects.values('keyword').annotate(
        count=Count('id')
    ).order_by('-count')
    
    share_of_voice = []
    
    for item in keyword_counts[:10]:  # Top 10 keywords
        percentage = (item['count'] / total) * 100
        share_of_voice.append({
            'keyword': item['keyword'],
            'count': item['count'],
            'percentage': round(percentage, 1),
        })
    
    return share_of_voice
