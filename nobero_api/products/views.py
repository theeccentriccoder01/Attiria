from rest_framework import viewsets
from .models import Product
from .serializers import ProductSerializer
from django.http import JsonResponse
import json

class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

def products_json_view(request):
    with open('path/to/products.json', 'r') as file:  # Adjust the path
        data = json.load(file)
    return JsonResponse(data, safe=False)
