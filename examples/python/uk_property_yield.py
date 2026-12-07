import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {
    "sources": ["onthemarket", "spareroom"],
    "location": "manchester",
    "listingType": "both",
    "maxPagesPerSource": 2,
    "maxItems": 100,
}

run = client.actor("Northfield_Software/uk-property-rental-intelligence").call(run_input=run_input)
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())

print(f"Fetched {len(items)} UK property listings (run_id={run['id']})")
for prop in items[:5]:
    print(f"- [{prop.get('source')}:{prop.get('listingType')}] {prop.get('title')} | £{prop.get('priceGbp')} | Yield: {prop.get('estimatedGrossYieldPct')}%")
