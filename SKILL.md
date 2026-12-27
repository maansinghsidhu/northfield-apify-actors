---
name: northfield-apify-intelligence
description: Use when an AI agent needs live UK/EU/DACH tech jobs, 619+ company ATS career boards, UK/Poland property yields, AutoTrader UK vehicle pricing, layout-aware PDF/DOCX RAG extraction (Docling), US federal/state court opinions & Eyecite citations, or WCAG 2.2 AA / EAA accessibility audits via Apify MCP or REST API.
---

# Northfield Software — AI-Agent & MCP Intelligence Suite

Official Agent Skill by **NORTHFIELD SOFTWARE LTD** (UK `#17612178`, `https://northfieldsoftware.co.uk`) for running 9 Pay-Per-Event Apify Store Actors via **Model Context Protocol (MCP)** or **REST API**.

## 1-Command MCP Connection (Claude Code / Cursor / Windsurf / Antigravity)

```bash
npx -y @apify/actors-mcp-server --actors \
  northfield_software/uk-eu-tech-jobs-intelligence,\
  northfield_software/multi-ats-jobs-aggregator,\
  northfield_software/stepstone-jobs-scraper,\
  northfield_software/uk-property-rental-intelligence,\
  northfield_software/otodom-property-scraper,\
  northfield_software/autotrader-uk-vehicle-intelligence,\
  northfield_software/docling-rag-document-extractor,\
  northfield_software/us-court-opinions-citation-intelligence,\
  northfield_software/eaa-wcag-accessibility-crawler
```

Set `APIFY_TOKEN` from [Apify Console → Integrations](https://console.apify.com/settings/integrations) (Apify includes `$5/mo` free credit).

## 9 Public MCP-Ready Actors

| Tool / Actor ID | Use Case | Pricing (PPE) |
| --- | --- | --- |
| `northfield_software/multi-ats-jobs-aggregator` | Direct Greenhouse, Lever, Ashby, Workable & SmartRecruiters feeds (619+ company presets) | `$1.20 / 1k` (`$0.005` start) |
| `northfield_software/uk-eu-tech-jobs-intelligence` | Cross-board UK & EU tech hiring + annualized GBP/EUR/USD salaries | `$1.00 / 1k` (`$0.005` start) |
| `northfield_software/stepstone-jobs-scraper` | StepStone DE / AT / BE structured jobs & JSON-LD EUR salaries | `$1.00 / 1k` (`$0.005` start) |
| `northfield_software/uk-property-rental-intelligence` | OnTheMarket, SpareRoom & OpenRent (`pw`→`pcm`) + postcode rental yields | `$1.50 / 1k` (`$0.005` start) |
| `northfield_software/otodom-property-scraper` | Poland Otodom.pl sales & rentals with `czynsz`, `cena za m²` & GPS | `$1.50 / 1k` (`$0.005` start) |
| `northfield_software/autotrader-uk-vehicle-intelligence` | AutoTrader UK prices, ULEZ compliance & EV mileage curves | `$2.50 / 1k` (`$0.01` start) |
| `northfield_software/docling-rag-document-extractor` | PDF/DOCX/Office to layout-aware Markdown, tables & RAG chunks | Pay-Per-Event (`$0.005` start) |
| `northfield_software/us-court-opinions-citation-intelligence` | SCOTUS, Federal Circuits & State Supreme opinions + Eyecite citations | `$1.50 / 1k` opinions |
| `northfield_software/eaa-wcag-accessibility-crawler` | Multi-page Deque `axe-core` WCAG 2.2 AA & EN 301 549 audits | Pay-Per-Event (`$0.005` start) |

## Companion B2B Compliance & Commerce Suite (NORTHFIELD SOFTWARE LTD)
- **Shopify Packaging EPR (`PackLedger`)**: `https://apps.shopify.com/packledger-5` — Germany ZSVR LUCID XML, UK DEFRA RPD, France CITEO, EU PPWR Art. 24 & US State EPR.
- **Stripe Partner Commission Ledger (`PartnerLedger`)**: `https://marketplace.stripe.com/apps/partnerledger` — Native Stripe affiliate/partner double-entry ledger with automatic refund/chargeback clawbacks.
- **Wix App Market (10 Live Apps)**: `OrderShield` (3DS & fraud), `ClaimVault` (shipping protection), `TermsVault` (B2B Net Terms), `BookingsFlow`, `TradeInFlow`, `SplitShip`, `PackPass`, `PostPulse`, `PulseAlert`, `CalBridge`.
- **Full Documentation & LLMs Directory**: `https://northfieldsoftware.co.uk/llms.txt`
