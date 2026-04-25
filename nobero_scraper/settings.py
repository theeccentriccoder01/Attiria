BOT_NAME = "nobero_scraper"
SPIDER_MODULES = ["nobero_scraper.spiders"]
NEWSPIDER_MODULE = "nobero_scraper.spiders"
ROBOTSTXT_OBEY = True
REQUEST_FINGERPRINTER_IMPLEMENTATION = "2.7"
TWISTED_REACTOR = "twisted.internet.asyncioreactor.AsyncioSelectorReactor"
FEED_EXPORT_ENCODING = "utf-8"
ITEM_PIPELINES = {
    'nobero_scraper.pipelines.NoberoScraperPipeline': 300,
}
