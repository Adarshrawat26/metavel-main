"""
URL configuration for cg_social project.
"""
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/dashboard/', include('dashboard.urls')),
    path('api/news/', include('news.urls')),
    path('api/twitter/', include('twitter.urls')),
    path('api/chatbot/', include('chatbot.urls')),
]
