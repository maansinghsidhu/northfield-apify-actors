import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    country: 'de',
    query: 'software engineer',
    location: 'Berlin',
    radiusKm: 30,
    workMode: 'any',
    maxItems: 50,
    maxPages: 3,
    includeDetails: true,
};

const run = await client.actor('Northfield_Software/stepstone-jobs-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();

console.log(`Fetched ${items.length} StepStone jobs (runId=${run.id})`);
for (const job of items.slice(0, 5)) {
    console.log(`- ${job.companyName} | ${job.title} | ${job.salaryRaw ?? 'Undisclosed'} | ${job.jobUrl}`);
}
