import scrapy
import re

class NoberoSpider(scrapy.Spider):
    name = "nobero_spider"
    allowed_domains = ["nobero.com"]
    start_urls = ['https://nobero.com/pages/men']

    def parse(self, response):
        categories = response.css('a[id="image-container"]')
        for category in categories:
            url = category.css('::attr(href)').get(default='').strip()
            image_url = category.css('img::attr(src)').get(default='').strip()
            complete_image_url = response.urljoin(image_url)
            complete_category_url = response.urljoin(url)
            yield scrapy.Request(
                complete_category_url, 
                callback=self.parse_category, 
                meta={
                    'category_image_url': complete_image_url,
                    'category_url': complete_category_url,
                    'category_name': category.css('::text').get(default='').strip()
                }
            )

    def parse_category(self, response):
        category_image_url = response.meta['category_image_url']
        category_url = response.meta['category_url']
        category_name = response.meta.get('category_name', 'Unknown')
        product_links = response.css('a.product_link')
        for link in product_links:
            product_url = link.css('::attr(href)').get(default='').strip()
            discount_info = link.css('span.discount-per::text').get(default='').strip()
            product_image_url = link.css('img::attr(src)').get(default='').strip()
            yield scrapy.Request(
                response.urljoin(product_url), 
                callback=self.parse_product_details, 
                meta={
                    'category_name': category_name,
                    'category_image_url': category_image_url,
                    'category_url': category_url,
                    'discount': discount_info,
                    'product_image_url': response.urljoin(product_image_url)
                }
            )

    def parse_product_details(self, response):
        product_title = response.css('h1.capitalize::text').get(default='').strip()
        listed_price = response.css('h2#variant-price spanclass::text').get(default='').strip()
        original_price = response.css('span.line-through spanclass::text').get(default='').strip()
        cleaned_price = re.sub(r'[^\d.,]', '', listed_price)
        cleaned_mrp = re.sub(r'[^\d.,]', '', original_price)

        details_container = response.css('div#description_content')
        material_info = details_container.css('strong:contains("Material:") + span::text').get(default='').strip()
        neck_style = details_container.css('strong:contains("Neck:") + span::text').get(default='').strip()
        sleeve_type = details_container.css('strong:contains("Sleeves:") + span::text').get(default='').strip()
        feature_list = details_container.css('strong:contains("Features:") + span ~ span::text').getall()
        origin_info = details_container.css('strong:contains("Origin:") + span::text').get(default='').strip()
        care_instructions = details_container.css('strong:contains("Wash Care:") + span::text').get(default='').strip()
        additional_notes = details_container.css('strong:contains("Please Note:") + span::text').get(default='').strip()

        cleaned_features = [feature.strip() for feature in feature_list if feature.strip()]
        feature_text = '\n'.join(cleaned_features)

        description = f"""
            Material: {material_info}
            Neck: {neck_style}
            Sleeves: {sleeve_type}
            Features:\n{feature_text}
            Origin: {origin_info}
            Wash Care: {care_instructions}
            Please Note: {additional_notes}
        """

        categories = [category for category, keywords in {
            "Oversized": ["Oversized"],
            "T-Shirts": ["T-Shirt", "T-Shirts"],
            "Joggers": ["Joggers"],
            "Shorts": ["Shorts"],
            "Plus Size T-Shirts": ["Plus Size T-Shirts"],
            "Co-ord Sets": ["Co-ord"]
        }.items() if any(keyword in product_title for keyword in keywords)] or ["Unknown"]
        
        final_image_url = response.css('figure#image-container img::attr(src)').get(default='').lstrip('//')
        final_image_url = 'https://' + final_image_url if final_image_url else ''
        
        color_details = response.css('span#selected-color-title::text').get(default='').strip()
        if color_details.startswith('-'):
            color_details = color_details[1:].strip()

        sizes_available = response.css('input.size-select-input::attr(value)').getall()
        ordered_sizes = ["S", "M", "L", "XL", "XXL", "XXXL"]
        size_mapping = {size: idx for idx, size in enumerate(ordered_sizes)}
        sorted_sizes = sorted(set(sizes_available), key=lambda size: size_mapping.get(size, float('inf')))
        
        yield {
            "category": categories,
            "url": response.url,
            "image_url": final_image_url,
            "title": product_title,
            "price": cleaned_price,
            "mrp": cleaned_mrp,
            "last_7_day_sale": response.meta.get('discount', listed_price),
            "category_image_url": response.meta.get('category_image_url', ''),
            "available_skus": [{"color": color_details, "size": sorted_sizes}],
            "fit": response.css('div.product-metafields-values p::text').get(default='').strip(),
            "fabric": response.css('div.product-metafields-values:contains("Fabric") p::text').get(default='').strip(),
            "neck": response.css('div.product-metafields-values:contains("Neck") p::text').get(default='').strip(),
            "sleeve": response.css('div.product-metafields-values:contains("Sleeve") p::text').get(default='').strip(),
            "pattern": response.css('div.product-metafields-values:contains("Pattern") p::text').get(default='').strip(),
            "length": response.css('div.product-metafields-values:contains("Length") p::text').get(default='').strip(),
            "description": description.strip(),
        }
