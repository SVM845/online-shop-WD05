from django.db import models

class Product(models.Model):

    CATEGORY_CHOICES = [
        ('gpu', 'Graphics Card'),
        ('cpu', 'Processor'),
        ('ram', 'RAM'),
        ('monitor', 'Monitor'),
    ]

    name = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=12, decimal_places=2)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    description = models.TextField(blank=True)
    image = models.CharField(max_length=255, blank=True)
    stock = models.PositiveIntegerField(default=0)
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name