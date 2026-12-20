from django.shortcuts import render
from rest_framework import generics, filters
from .models import Product
from .serializers import ProductSerializer

#this handles GET /api/products logic with REST framework's generic views
#so we dont need to handle GET requests logic manually
class ProductListView(generics.ListAPIView):
    queryset = Product.objects.filter(is_available=True)
    serializer_class = ProductSerializer

    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'description', 'category']


class ProductDetailView(generics.RetrieveAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer