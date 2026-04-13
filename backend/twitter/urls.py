"""
URL configuration for twitter app
"""

from django.urls import path
from .views import (
    ScrapeTwitterView,
    ViewTwitterView,
    RealTimeSearchView,
)

urlpatterns = [
    # Scraping endpoints
    path('scrape/<str:keyword>/', ScrapeTwitterView.as_view(), name='scrape-twitter'),
    path('view/<str:keyword>/', ViewTwitterView.as_view(), name='view-twitter'),
    
    # Real-time search
    path('realtime/', RealTimeSearchView.as_view(), name='realtime-search'),
]
