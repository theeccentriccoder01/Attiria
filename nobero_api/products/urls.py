from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import products_json_view, ProductViewSet

router = DefaultRouter()
router.register(r'products', ProductViewSet, basename='product')

urlpatterns = [
    path('products-json/', products_json_view, name='products_json'),
    path('', include(router.urls)),
]
