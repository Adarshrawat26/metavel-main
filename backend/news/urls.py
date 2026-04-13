"""
URL configuration for news app
"""

from django.urls import path
from .views import (
    ScrapeNewsView,
    ViewNewsView,
    KPIView,
    DashboardView,
    DistrictHeatmapView,
    WordCloudView,
    EmergingIssuesView,
    KeywordManagementView,
)

urlpatterns = [
    # Scraping endpoints
    path('scrape/<str:keyword>/', ScrapeNewsView.as_view(), name='scrape-news'),
    path('view/<str:keyword>/', ViewNewsView.as_view(), name='view-news'),
    
    # Analytics endpoints
    path('kpis/', KPIView.as_view(), name='kpis-all'),
    path('kpis/<str:keyword>/', KPIView.as_view(), name='kpis-keyword'),
    path('dashboard/', DashboardView.as_view(), name='dashboard'),
    
    # Visualization endpoints
    path('heatmap/', DistrictHeatmapView.as_view(), name='district-heatmap'),
    path('wordcloud/', WordCloudView.as_view(), name='word-cloud'),
    path('emerging/', EmergingIssuesView.as_view(), name='emerging-issues'),
    
    # Keyword management
    path('keywords/', KeywordManagementView.as_view(), name='keywords'),
]
