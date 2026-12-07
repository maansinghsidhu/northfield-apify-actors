import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {
    "sources": ["stepstone", "builtin", "remoteok"],
    "query": "software engineer",
    "stepstoneDomain": "stepstone.de",
    "deduplicateCrossBoard": True,
    "enrichJobDetails": True,
    "maxPagesPerSource": 2,
    "maxJobs": 100,
}

run = client.actor("Northfield_Software/uk-eu-tech-jobs-intelligence").call(run_input=run_input)
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())

print(f"Fetched {len(items)} deduplicated UK/EU tech jobs (run_id={run['id']})")
for job in items[:5]:
    print(f"- [{job.get('source')}] {job.get('companyName')} | {job.get('title')} | USD {job.get('salaryAnnualizedUsd')}")
