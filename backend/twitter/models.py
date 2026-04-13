from django.db import models
from django.utils import timezone


class Tweet(models.Model):
    """Tweet scraped from Twitter/X"""
    
    SENTIMENT_CHOICES = [
        ('positive', 'Positive'),
        ('negative', 'Negative'),
        ('neutral', 'Neutral'),
    ]
    
    keyword = models.CharField(max_length=200, db_index=True)
    username = models.CharField(max_length=100)
    display_name = models.CharField(max_length=200)
    content = models.TextField()
    url = models.URLField(max_length=500)
    published_date = models.DateTimeField()
    scraped_at = models.DateTimeField(default=timezone.now)
    
    # Engagement metrics
    likes = models.IntegerField(default=0)
    retweets = models.IntegerField(default=0)
    replies = models.IntegerField(default=0)
    
    # Sentiment Analysis
    sentiment = models.CharField(max_length=20, choices=SENTIMENT_CHOICES)
    sentiment_score = models.FloatField(help_text="VADER compound score (-1 to 1)")
    
    # Metadata
    is_verified = models.BooleanField(default=False)
    is_flagged = models.BooleanField(default=False, help_text="Flagged for review")
    
    class Meta:
        ordering = ['-published_date']
        indexes = [
            models.Index(fields=['keyword', '-published_date']),
            models.Index(fields=['sentiment', '-published_date']),
        ]
    
    def __str__(self):
        return f"@{self.username}: {self.content[:50]}"
    
    def save(self, *args, **kwargs):
        # Auto-determine sentiment category from score
        if self.sentiment_score >= 0.05:
            self.sentiment = 'positive'
        elif self.sentiment_score <= -0.05:
            self.sentiment = 'negative'
        else:
            self.sentiment = 'neutral'
        super().save(*args, **kwargs)
