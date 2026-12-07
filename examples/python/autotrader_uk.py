import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {
    "postcode": "SW1A 1AA",
    "radiusMiles": 15,
    "make": "BMW",
    "enrichVehicleDetails": True,
    "enablePricePartitioning": False,
    "maxPagesPerPartition": 2,
    "maxVehicles": 30,
}

run = client.actor("Northfield_Software/autotrader-uk-vehicle-intelligence").call(run_input=run_input)
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())

print(f"Fetched {len(items)} AutoTrader UK vehicles (run_id={run['id']})")
for car in items[:5]:
    print(f"- {car.get('year')} {car.get('title')} | £{car.get('priceGbp')} ({car.get('priceIndicator')}) | {car.get('dealerName')}")
