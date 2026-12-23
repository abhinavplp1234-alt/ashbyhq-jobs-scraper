import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('abhinav1/ashbyhq-jobs-extractor').call({
  companySlugs: ['linear', 'ramp', 'perplexity', 'harvey', 'langchain', 'modal', 'replit', 'vanta'],
  maxResults: 50,
  interleaveCompanies: true,
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(`Fetched ${items.length} AshbyHQ jobs`);
console.log(items.slice(0, 5));
