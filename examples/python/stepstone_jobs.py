import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {
    "country": "de",
    "query": "software engineer",
    "location": "Berlin",
    "radiusKm": 30,
    "workMode": "any",
    "maxItems": 50,
    "maxPages": 3,
    "includeDetails": True,
}

run = client.actor("Northfield_Software/stepstone-jobs-scraper").call(run_input=run_input)
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())

print(f"Fetched {len(items)} StepStone jobs (run_id={run['id']})")
for job in items[:5]:
    print(f"- {job.get('companyName')} | {job.get('title')} | {job.get('salaryRaw')} | {job.get('jobUrl')}")
