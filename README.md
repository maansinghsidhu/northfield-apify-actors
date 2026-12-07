# Northfield Software — Apify Intelligence Actors & Starter Kits

[![Apify Store](https://img.shields.io/badge/Apify%20Store-Northfield__Software-00C261?style=for-the-badge&logo=apify&logoColor=white)](https://apify.com/northfield_software)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)](./examples/nodejs)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](./examples/python)
[![n8n](https://img.shields.io/badge/n8n-Workflows-EA4B71?style=for-the-badge&logo=n8n&logoColor=white)](./examples/n8n)

Production-ready **Node.js**, **Python**, and **n8n** starter kits for calling [Northfield Software's published Apify Actors](https://apify.com/northfield_software) — covering **live ATS career boards**, **European & UK tech jobs**, **UK used car valuations**, and **UK residential & HMO rental yields**.

> All Actors run on transparent **Pay-Per-Event (PPE)** billing on Apify Store with zero-proxy defaults, structured JSON/CSV/Excel outputs, and incremental delta monitoring (`STATE`).

---

## Published Apify Actors

| Icon | Actor | Target Coverage | Pricing (PPE) | Default RAM | Apify Store |
| :---: | :--- | :--- | :---: | :---: | :---: |
| <img src="./assets/icons/multi-ats-jobs-aggregator.jpg" width="36" alt="Multi-ATS" /> | [**Multi-ATS Career Site Jobs Aggregator**](https://apify.com/northfield_software/multi-ats-jobs-aggregator) | Greenhouse, Lever, Ashby, Workable, SmartRecruiters (**619+ curated company presets**) | **`$1.20 / 1k`** (`$0.005` start) | 1024 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-Multi--ATS-00C261)](https://apify.com/northfield_software/multi-ats-jobs-aggregator) |
| <img src="./assets/icons/stepstone-jobs-scraper.jpg" width="36" alt="StepStone" /> | [**StepStone Jobs Scraper (DE / AT / BE)**](https://apify.com/northfield_software/stepstone-jobs-scraper) | `stepstone.de`, `stepstone.at`, `stepstone.be` + JSON-LD details & EUR salaries | **`$1.00 / 1k`** (`$0.005` start) | 1024 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-StepStone-00C261)](https://apify.com/northfield_software/stepstone-jobs-scraper) |
| <img src="./assets/icons/autotrader-uk-vehicle-intelligence.jpg" width="36" alt="AutoTrader UK" /> | [**AutoTrader UK Vehicle Market Scraper**](https://apify.com/northfield_software/autotrader-uk-vehicle-intelligence) | `autotrader.co.uk` via `at-gateway` GraphQL/XHR, `/car-details` hydration, ULEZ & price-bracket partitioning | **`$2.50 / 1k`** (`$0.01` start) | 2048 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-AutoTrader%20UK-00C261)](https://apify.com/northfield_software/autotrader-uk-vehicle-intelligence) |
| <img src="./assets/icons/uk-eu-tech-jobs-intelligence.jpg" width="36" alt="UK & EU Tech Jobs" /> | [**UK & EU Tech Jobs Intelligence**](https://apify.com/northfield_software/uk-eu-tech-jobs-intelligence) | StepStone (DE/AT/BE), BuiltIn, RemoteOK & Reed.co.uk with cross-board deduplication & USD annualization | **`$1.00 / 1k`** (`$0.005` start) | 1024 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-UK%20%26%20EU%20Tech%20Jobs-00C261)](https://apify.com/northfield_software/uk-eu-tech-jobs-intelligence) |
| <img src="./assets/icons/uk-property-rental-intelligence.jpg" width="36" alt="UK Property Yield" /> | [**UK Property & Rental Yield Scraper**](https://apify.com/northfield_software/uk-property-rental-intelligence) | OnTheMarket, SpareRoom & OpenRent with `pw`→`pcm` normalization & 5-tier postcode gross yield | **`$1.50 / 1k`** (`$0.005` start) | 1024 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-UK%20Property%20Yield-00C261)](https://apify.com/northfield_software/uk-property-rental-intelligence) |

### Coming Soon

- **Otodom.pl Deep Property Scraper (Poland Real Estate)** — Lossless price-band partitioning, `czynsz` + `cena za m²` normalization, GPS coordinates, and developer/agency attribution (`$1.50 / 1k`).

---

## Quick Start

### 1. Get your Apify API Token

1. Create a free Apify account (`$5/month` included credit — enough for **1,900–4,900+ records/month** across these Actors).
2. Copy your Personal API Token from [Apify Console → Integrations](https://console.apify.com/settings/integrations).
3. Export it in your shell:

```bash
export APIFY_TOKEN="apify_api_your_token_here"
```

### 2. Run with Node.js (`apify-client`)

```bash
cd examples/nodejs
npm install
node multi-ats-jobs.mjs
```

### 3. Run with Python (`apify-client`)

```bash
cd examples/python
pip install -r requirements.txt
python multi_ats_jobs.py
```

### 4. Import into n8n

Import any workflow JSON from [`examples/n8n/`](./examples/n8n) into your n8n instance, set your `APIFY_TOKEN` credential (HTTP Bearer Header), and activate the daily schedule trigger.

---

## Repository Structure

```text
northfield-apify-actors/
├── assets/icons/                 # Official Actor brand icons
├── examples/
│   ├── nodejs/                   # Runnable Node.js ESM examples (apify-client)
│   │   ├── multi-ats-jobs.mjs
│   │   ├── stepstone-jobs.mjs
│   │   ├── autotrader-uk.mjs
│   │   ├── uk-eu-tech-jobs.mjs
│   │   └── uk-property-yield.mjs
│   ├── python/                   # Runnable Python 3.10+ examples (apify-client)
│   │   ├── multi_ats_jobs.py
│   │   ├── stepstone_jobs.py
│   │   ├── autotrader_uk.py
│   │   ├── uk_eu_tech_jobs.py
│   │   └── uk_property_yield.py
│   └── n8n/                      # Importable n8n daily delta workflow templates
│       ├── multi-ats-jobs-daily-delta.json
│       ├── stepstone-jobs-daily-delta.json
│       ├── autotrader-uk-price-drop-monitor.json
│       ├── uk-eu-tech-jobs-daily-delta.json
│       └── uk-property-yield-daily-monitor.json
└── LICENSE
```

---

## Support & Feature Requests

- Open an issue directly on any Actor's **Issues** tab on [Apify Store](https://apify.com/northfield_software), or open an issue in this repository for integration questions and starter-kit requests.
