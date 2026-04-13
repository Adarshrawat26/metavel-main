"""
URL configuration for dashboard app
"""

from django.urls import path
from .views import StrategicAnalyticsView

urlpatterns = [
    path('strategic/', StrategicAnalyticsView.as_view(), name='strategic-analytics'),
]
