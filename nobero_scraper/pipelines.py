# pipelines.py

# Set up Django environment
import os
import sys

# Append the Django project path to sys.path
sys.path.append(r'D:\My Space\Software Development\Software Development\Attiria\nobero_api')

# Set Django settings module
os.environ['DJANGO_SETTINGS_MODULE'] = 'nobero_api.settings'

# Initialize Django
import django
django.setup()

# Now, import the Django model
from products.models import Product
from itemadapter import ItemAdapter

class NoberoScraperPipeline:
    def process_item(self, item, spider):
        # Convert item to an adapter for easy access
        adapter = ItemAdapter(item)

        # Create or update a Product instance with the scraped data
        product, created = Product.objects.update_or_create(
            url=adapter.get('url'),
            defaults={
                'category': adapter.get('category', []),
                'title': adapter.get('title', ''),
                'image_url': adapter.get('image_url'),
                'category_image_url': adapter.get('category_image_url'),
                'price': adapter.get('price', '0'),
                'mrp': adapter.get('mrp', '0'),
                'last_7_day_sale': adapter.get('last_7_day_sale'),
                'available_skus': adapter.get('available_skus', {}),
                'fit': adapter.get('fit', ''),
                'fabric': adapter.get('fabric', ''),
                'neck': adapter.get('neck', ''),
                'sleeve': adapter.get('sleeve', ''),
                'pattern': adapter.get('pattern', ''),
                'length': adapter.get('length', ''),
                'description': adapter.get('description', ''),
            }
        )

        # Optionally, log the result of the operation
        if created:
            spider.logger.info(f'Created new product: {product.title}')
        else:
            spider.logger.info(f'Updated existing product: {product.title}')

        # Return the item for further processing (if any)
        return item
