import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    preset: 'ai-startups',
    query: 'staff engineer',
    remoteOnly: false,
    maxItems: 50,
};

const run = await client.actor('Northfield_Software/multi-ats-jobs-aggregator').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();

console.log(`Fetched ${items.length} live ATS jobs (runId=${run.id})`);
for (const job of items.slice(0, 5)) {
    console.log(`- [${job.provider}] ${job.companyName} | ${job.title} | ${job.location ?? 'N/A'} | ${job.jobUrl}`);
}
