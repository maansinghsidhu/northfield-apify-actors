import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    sources: ['stepstone', 'builtin', 'remoteok'],
    query: 'software engineer',
    stepstoneDomain: 'stepstone.de',
    deduplicateCrossBoard: true,
    enrichJobDetails: true,
    maxPagesPerSource: 2,
    maxJobs: 100,
};

const run = await client.actor('Northfield_Software/uk-eu-tech-jobs-intelligence').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();

console.log(`Fetched ${items.length} deduplicated UK/EU tech jobs (runId=${run.id})`);
for (const job of items.slice(0, 5)) {
    console.log(
        `- [${job.source}] ${job.companyName} | ${job.title} | Est USD: ${job.salaryAnnualizedUsd ?? 'N/A'} | ${job.jobUrl}`,
    );
}
