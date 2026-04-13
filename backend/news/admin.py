from django.contrib import admin
from .models import NewsArticle, Keyword


@admin.register(NewsArticle)
class NewsArticleAdmin(admin.ModelAdmin):
    list_display = ['title', 'keyword', 'source', 'sentiment', 'published_date', 'scraped_at']
    list_filter = ['sentiment', 'category', 'keyword', 'published_date']
    search_fields = ['title', 'content', 'keyword']
    date_hierarchy = 'published_date'
    readonly_fields = ['scraped_at', 'sentiment']
    
    fieldsets = (
        ('Article Info', {
            'fields': ('keyword', 'title', 'content', 'url', 'source', 'published_date')
        }),
        ('Analysis', {
            'fields': ('sentiment', 'sentiment_score', 'category', 'engagement_score')
        }),
        ('Metadata', {
            'fields': ('is_flagged', 'scraped_at')
        }),
    )


@admin.register(Keyword)
class KeywordAdmin(admin.ModelAdmin):
    list_display = ['keyword', 'is_active', 'scrape_count', 'last_scraped', 'created_at']
    list_filter = ['is_active', 'last_scraped']
    search_fields = ['keyword']
    date_hierarchy = 'created_at'
