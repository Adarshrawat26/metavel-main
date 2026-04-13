"""
URL configuration for chatbot app
"""

from django.urls import path
from .views import ChatBotView, ChatHistoryView

urlpatterns = [
    path('send/', ChatBotView.as_view(), name='chatbot-send'),
    path('history/', ChatHistoryView.as_view(), name='chatbot-history'),
]
