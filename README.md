# AshbyHQ Jobs Scraper — Extract Live AI & SaaS Jobs + Salary Ranges

[![Run on Apify](https://img.shields.io/badge/Run%20on-Apify%20Store-246BF5?logo=apify)](https://apify.com/abhinav1/ashbyhq-jobs-extractor)
[![MCP Ready](https://img.shields.io/badge/MCP-AI%20Agent%20Ready-8B5CF6)](https://apify.com/abhinav1/ashbyhq-jobs-extractor)

Extract live **AshbyHQ** job postings, hiring teams, departments, remote status, and **verified salary/equity compensation ranges** from top AI & SaaS startups (`linear`, `ramp`, `perplexity`, `harvey`, `langchain`, `modal`, `replit`, `vanta`, and any custom slug) using Ashby's official public Posting API.

**Live Actor:** https://apify.com/abhinav1/ashbyhq-jobs-extractor

## Why Use This Scraper?
- **Pure JSON API** — zero headless browser, zero residential proxies, completes in **~1 second**
- **Structured Compensation** — `salaryMin`, `salaryMax`, `salaryCurrency`, `offersEquity`, `compensationTierSummary`
- **B2B Hiring Intent** — ideal for outbound prospecting, recruiting, and compensation benchmarking
- **Pay-Per-Event** — pay only for clean job rows delivered

## Quickstart (Node.js)

```bash
npm install apify-client
export APIFY_TOKEN="your_apify_api_token"
node index.js
```

```js
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('abhinav1/ashbyhq-jobs-extractor').call({
  companySlugs: ['linear', 'ramp', 'perplexity', 'harvey', 'langchain', 'modal', 'replit', 'vanta'],
  keywordFilter: '',
  remoteOnly: false,
  maxResults: 50,
  interleaveCompanies: true,
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
```

## More B2B Scrapers & MCP Tools
Explore all 5 fast, proxy-free Actors: **[apify.com/abhinav1](https://apify.com/abhinav1)**
- [Substack Creators, Newsletters & Posts Lead Extractor](https://apify.com/abhinav1/substack-leads-extractor)
- [Shopify Store Product & Price Extractor](https://apify.com/abhinav1/shopify-store-product-price-extractor)
- [Business Website Contact, Email & Social Lead Extractor](https://apify.com/abhinav1/business-website-lead-extractor)
- [Local Business Directory & OpenStreetMap Lead Finder](https://apify.com/abhinav1/local-business-osm-lead-finder)
