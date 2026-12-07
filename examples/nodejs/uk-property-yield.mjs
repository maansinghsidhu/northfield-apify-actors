import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    sources: ['onthemarket', 'spareroom'],
    location: 'manchester',
    listingType: 'both',
    maxPagesPerSource: 2,
    maxItems: 100,
};

const run = await client.actor('Northfield_Software/uk-property-rental-intelligence').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();

console.log(`Fetched ${items.length} UK property listings (runId=${run.id})`);
for (const prop of items.slice(0, 5)) {
    console.log(
        `- [${prop.source}:${prop.listingType}] ${prop.title} (${prop.postcodeOutcode ?? 'N/A'}) | £${prop.priceGbp ?? '?'} | Yield: ${prop.estimatedGrossYieldPct ?? 'N/A'}%`,
    );
}
