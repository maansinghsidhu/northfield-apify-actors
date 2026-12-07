import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {
    "preset": "ai-startups",
    "query": "staff engineer",
    "remoteOnly": False,
    "maxItems": 50,
}

run = client.actor("Northfield_Software/multi-ats-jobs-aggregator").call(run_input=run_input)
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())

print(f"Fetched {len(items)} live ATS jobs (run_id={run['id']})")
for job in items[:5]:
    print(f"- [{job.get('provider')}] {job.get('companyName')} | {job.get('title')} | {job.get('jobUrl')}")
