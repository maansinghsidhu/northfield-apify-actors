import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    postcode: 'SW1A 1AA',
    radiusMiles: 15,
    make: 'BMW',
    enrichVehicleDetails: true,
    enablePricePartitioning: false,
    maxPagesPerPartition: 2,
    maxVehicles: 30,
};

const run = await client.actor('Northfield_Software/autotrader-uk-vehicle-intelligence').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();

console.log(`Fetched ${items.length} AutoTrader UK vehicles (runId=${run.id})`);
for (const car of items.slice(0, 5)) {
    console.log(
        `- ${car.year ?? ''} ${car.title} | £${car.priceGbp ?? '?'} (${car.priceIndicator ?? 'N/A'}) | ${car.mileage ?? '?'} mi | ${car.dealerName ?? 'Seller'}`,
    );
}
