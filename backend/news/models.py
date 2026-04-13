from django.db import models
from django.utils import timezone


class NewsArticle(models.Model):
    """News article scraped from Google News"""
    
    SENTIMENT_CHOICES = [
        ('positive', 'Positive'),
        ('negative', 'Negative'),
        ('neutral', 'Neutral'),
    ]
    
    CATEGORY_CHOICES = [
        ('governance', 'Governance'),
        ('poverty', 'Poverty'),
        ('education', 'Education'),
        ('healthcare', 'Healthcare'),
        ('agriculture', 'Agriculture'),
        ('infrastructure', 'Infrastructure'),
        ('other', 'Other'),
    ]
    
    keyword = models.CharField(max_length=200, db_index=True)
    title = models.TextField()
    content = models.TextField()
    url = models.URLField(max_length=500)
    source = models.CharField(max_length=200)
    published_date = models.DateTimeField()
    scraped_at = models.DateTimeField(default=timezone.now)
    
    # Sentiment Analysis
    sentiment = models.CharField(max_length=20, choices=SENTIMENT_CHOICES)
    sentiment_score = models.FloatField(help_text="VADER compound score (-1 to 1)")
    
    # Classification
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='other')
    
    # Metadata
    engagement_score = models.IntegerField(default=0, help_text="Calculated engagement metric")
    is_flagged = models.BooleanField(default=False, help_text="Flagged for review")
    
    class Meta:
        ordering = ['-published_date']
        indexes = [
            models.Index(fields=['keyword', '-published_date']),
            models.Index(fields=['sentiment', '-published_date']),
        ]
    
    def __str__(self):
        return f"{self.keyword}: {self.title[:50]}"
    
    def save(self, *args, **kwargs):
        # Auto-determine sentiment category from score
        if self.sentiment_score >= 0.05:
            self.sentiment = 'positive'
        elif self.sentiment_score <= -0.05:
            self.sentiment = 'negative'
        else:
            self.sentiment = 'neutral'
        super().save(*args, **kwargs)


class Keyword(models.Model):
    """Tracked keywords for scraping"""
    
    keyword = models.CharField(max_length=200, unique=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(default=timezone.now)
    last_scraped = models.DateTimeField(null=True, blank=True)
    scrape_count = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['keyword']
    
    def __str__(self):
        return self.keyword
