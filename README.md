# Northfield Software — Apify Intelligence Actors & Starter Kits

[![Apify Store](https://img.shields.io/badge/Apify%20Store-Northfield__Software-00C261?style=for-the-badge&logo=apify&logoColor=white)](https://apify.com/northfield_software)
[![MCP Ready](https://img.shields.io/badge/MCP-9%20Public%20Actors-38BDF8?style=for-the-badge)](./mcp.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)](./examples/nodejs)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](./examples/python)
[![n8n](https://img.shields.io/badge/n8n-Workflows-EA4B71?style=for-the-badge&logo=n8n&logoColor=white)](./examples/n8n)

Production-ready **MCP Server configs**, **Agent Skills (`SKILL.md`)**, **Node.js**, **Python**, and **n8n** starter kits for calling [Northfield Software's 9 public Apify Actors](https://apify.com/northfield_software) — covering **live ATS career boards**, **UK & EU tech jobs**, **UK & Poland property yields**, **AutoTrader UK vehicles**, **Docling PDF-to-Markdown RAG extraction**, **US court opinion citations**, and **EAA / WCAG 2.2 accessibility audits**.

> All Actors run on transparent **Pay-Per-Event (PPE)** billing on Apify Store (`$5/mo` free Apify credit) with zero-proxy defaults, structured JSON/CSV/Excel outputs, and incremental delta monitoring (`STATE`).

---

## 9 Published Public Apify Actors (MCP & AI-Agent Ready)

| Icon | Actor | Target Coverage | Pricing (PPE) | Default RAM | Apify Store |
| :---: | :--- | :--- | :---: | :---: | :---: |
| <img src="./assets/icons/multi-ats-jobs-aggregator.jpg" width="36" alt="Multi-ATS" /> | [**Multi-ATS Career Site Jobs Aggregator**](https://northfieldsoftware.co.uk/go/apify-multi-ats-jobs?src=github) | Greenhouse, Lever, Ashby, Workable, SmartRecruiters (**619+ curated company presets**) | **`$1.20 / 1k`** (`$0.005` start) | 1024 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-Multi--ATS-00C261)](https://northfieldsoftware.co.uk/go/apify-multi-ats-jobs?src=github) |
| <img src="./assets/icons/stepstone-jobs-scraper.jpg" width="36" alt="StepStone" /> | [**StepStone Jobs Scraper (DE / AT / BE)**](https://northfieldsoftware.co.uk/go/apify-stepstone-jobs?src=github) | `stepstone.de`, `stepstone.at`, `stepstone.be` + JSON-LD details & EUR salaries | **`$1.00 / 1k`** (`$0.005` start) | 1024 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-StepStone-00C261)](https://northfieldsoftware.co.uk/go/apify-stepstone-jobs?src=github) |
| <img src="./assets/icons/autotrader-uk-vehicle-intelligence.jpg" width="36" alt="AutoTrader UK" /> | [**AutoTrader UK Vehicle Market Scraper**](https://northfieldsoftware.co.uk/go/apify-autotrader-uk?src=github) | `autotrader.co.uk` via `at-gateway` GraphQL/XHR, `/car-details` hydration, ULEZ & price-bracket partitioning | **`$2.50 / 1k`** (`$0.01` start) | 2048 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-AutoTrader%20UK-00C261)](https://northfieldsoftware.co.uk/go/apify-autotrader-uk?src=github) |
| <img src="./assets/icons/uk-eu-tech-jobs-intelligence.jpg" width="36" alt="UK & EU Tech Jobs" /> | [**UK & EU Tech Jobs Intelligence**](https://northfieldsoftware.co.uk/go/apify-uk-eu-tech-jobs?src=github) | StepStone (DE/AT/BE), BuiltIn, RemoteOK & Reed.co.uk with cross-board deduplication & USD annualization | **`$1.00 / 1k`** (`$0.005` start) | 1024 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-UK%20%26%20EU%20Tech%20Jobs-00C261)](https://northfieldsoftware.co.uk/go/apify-uk-eu-tech-jobs?src=github) |
| <img src="./assets/icons/uk-property-rental-intelligence.jpg" width="36" alt="UK Property Yield" /> | [**UK Property & Rental Yield Scraper**](https://northfieldsoftware.co.uk/go/apify-uk-property?src=github) | OnTheMarket, SpareRoom & OpenRent with `pw`→`pcm` normalization & 5-tier postcode gross yield | **`$1.50 / 1k`** (`$0.005` start) | 1024 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-UK%20Property%20Yield-00C261)](https://northfieldsoftware.co.uk/go/apify-uk-property?src=github) |
| <img src="./assets/icons/otodom-property-scraper.jpg" width="36" alt="Otodom.pl" /> | [**Otodom.pl Deep Property Scraper (Poland)**](https://northfieldsoftware.co.uk/go/apify-otodom-property?src=github) | Lossless price-band partitioning, `czynsz` + `cena za m²` normalization, GPS & developer/agency attribution | **`$1.50 / 1k`** (`$0.005` start) | 1024 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-Otodom.pl-00C261)](https://northfieldsoftware.co.uk/go/apify-otodom-property?src=github) |
| <img src="./assets/icons/docling-rag-document-extractor.png" width="36" alt="Docling RAG" /> | [**Docling RAG Document & Table Extractor**](https://northfieldsoftware.co.uk/go/apify-docling-rag?src=github) | IBM Docling + TableFormer layout-aware PDF/DOCX/Office to Markdown, tables & RAG chunks | **Pay-Per-Event** (`$0.005` start) | 4096 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-Docling%20RAG-00C261)](https://northfieldsoftware.co.uk/go/apify-docling-rag?src=github) |
| <img src="./assets/icons/us-court-opinions-citation-intelligence.png" width="36" alt="US Court Opinions" /> | [**US Court Opinions & Citation Intel**](https://northfieldsoftware.co.uk/go/apify-us-court-opinions?src=github) | SCOTUS, Federal Circuits & State Supreme opinions via Juriscraper + Eyecite legal citations | **`$1.50 / 1k`** | 1024 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-Court%20Intel-00C261)](https://northfieldsoftware.co.uk/go/apify-us-court-opinions?src=github) |
| <img src="./assets/icons/eaa-wcag-accessibility-crawler.png" width="36" alt="EAA WCAG" /> | [**EAA & WCAG 2.2 Accessibility Crawler**](https://northfieldsoftware.co.uk/go/apify-eaa-wcag?src=github) | Multi-page Deque `axe-core` WCAG 2.2 AA & EN 301 549 audits with component deduplication | **Pay-Per-Event** (`$0.005` start) | 2048 MB | [![Try on Apify](https://img.shields.io/badge/Try%20on%20Apify-EAA%20WCAG-00C261)](https://northfieldsoftware.co.uk/go/apify-eaa-wcag?src=github) |

---

## 1-Command MCP & AI-Agent Skill Setup (Claude Code, Cursor, Windsurf, Antigravity)

Install our official Agent Skills via [`skills.sh`](https://skills.sh):

```bash
npx skills add maansinghsidhu/northfield-apify-actors
```

Or connect directly to Northfield Software's **no-auth Streamable HTTP MCP server**:
- **Remote MCP Endpoint:** `https://northfieldsoftware.co.uk/mcp` (alias: `https://northfieldsoftware.co.uk/api/mcp`)
- **Glama MCP Connector Listing:** [![Northfield Software MCP connector](https://glama.ai/mcp/connectors/uk.co.northfieldsoftware/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/uk.co.northfieldsoftware/mcp)
- **A2A Agent Card:** `https://northfieldsoftware.co.uk/.well-known/agent-card.json`

Connect all 9 public Apify Actors directly to your AI coding agent via [Apify's official MCP server](https://github.com/apify/actors-mcp-server) using [`./mcp.json`](./mcp.json) or [`./SKILL.md`](./SKILL.md):

```bash
# Claude Code 1-command install (requires APIFY_TOKEN)
bash ./mcp/claude-code-cli.sh
```

Or copy [`./mcp.json`](./mcp.json) / [`./mcp/cursor-mcp.json`](./mcp/cursor-mcp.json) into your Cursor, Windsurf, Claude Desktop, or Antigravity MCP config (`"northfield-apify"`). See [`./mcp/agensi-skill.json`](./mcp/agensi-skill.json) for Agensi.io skill packaging.

---

## Run in GitHub Actions CI (`uses: maanisingh/northfield-compliance-skills@v2`)

Gate storefront HTTPS/DMARC/WCAG/AI readiness or UK DEFRA / EU PPWR Packaging EPR in CI with zero dependencies and automatic `$GITHUB_STEP_SUMMARY` reports:

```yaml
- name: Grade Live Storefront DNS, CSP, WCAG & AI Readiness
  uses: maanisingh/northfield-compliance-skills@v2
  with:
    mode: grade
    domain: northfieldsoftware.co.uk
    fail-under: "75"
```

Or run from any terminal: `npx -y github:maanisingh/northfield-compliance-skills grade northfieldsoftware.co.uk`.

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

## Northfield Software Ecosystem Links
- **Official Platform & Live Products:** [northfieldsoftware.co.uk](https://northfieldsoftware.co.uk/products) (`https://northfieldsoftware.co.uk/llms.txt`)
- **Shopify Packaging EPR (`PackLedger`):** [Install on Shopify App Store](https://northfieldsoftware.co.uk/go/packledger?src=github)
- **Stripe Affiliate Ledger (`PartnerLedger`):** [Install on Stripe Marketplace](https://northfieldsoftware.co.uk/go/partnerledger?src=github)
- **Wix Checkout Fraud & Shipping Protection (`OrderShield` & `ClaimVault`):** [OrderShield](https://northfieldsoftware.co.uk/go/ordershield?src=github) · [ClaimVault](https://northfieldsoftware.co.uk/go/claimvault?src=github)
- **Support & Feature Requests:** Open an issue directly on any Actor's **Issues** tab on [Apify Store](https://northfieldsoftware.co.uk/go/apify-store?src=github), or open an issue in this repository for integration questions, MCP configs, and starter-kit requests.
