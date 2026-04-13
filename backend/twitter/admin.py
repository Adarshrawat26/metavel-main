from django.contrib import admin
from .models import Tweet


@admin.register(Tweet)
class TweetAdmin(admin.ModelAdmin):
    list_display = ['username', 'content_preview', 'keyword', 'sentiment', 'published_date', 'likes', 'retweets']
    list_filter = ['sentiment', 'is_verified', 'keyword', 'published_date']
    search_fields = ['username', 'content', 'keyword']
    date_hierarchy = 'published_date'
    readonly_fields = ['scraped_at', 'sentiment']
    
    def content_preview(self, obj):
        return obj.content[:50] + '...' if len(obj.content) > 50 else obj.content
    content_preview.short_description = 'Content'
    
    fieldsets = (
        ('Tweet Info', {
            'fields': ('keyword', 'username', 'display_name', 'content', 'url', 'published_date')
        }),
        ('Engagement', {
            'fields': ('likes', 'retweets', 'replies')
        }),
        ('Analysis', {
            'fields': ('sentiment', 'sentiment_score')
        }),
        ('Metadata', {
            'fields': ('is_verified', 'is_flagged', 'scraped_at')
        }),
    )
