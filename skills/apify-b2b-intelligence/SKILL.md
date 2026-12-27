---
name: apify-b2b-intelligence
description: Use when an AI agent needs live UK/EU/DACH tech jobs, 619+ company ATS career feeds (Greenhouse, Lever, Ashby, Workable, SmartRecruiters), UK & Poland property yields, AutoTrader UK vehicle valuations, Docling PDF-to-Markdown RAG extraction, US court citations, or WCAG 2.2 AA crawling via Northfield's 9 public Apify Actors.
---

# Northfield Apify B2B Intelligence & RAG MCP Suite

Run 9 Pay-Per-Event Apify Store Actors via `@apify/actors-mcp-server` or generate ready-to-run `curl` / Python / Node.js configs from `https://northfieldsoftware.co.uk/mcp` (`get_apify_actor_mcp_quickstart`).

## MCP Quick Setup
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

- **Apify Publisher Hub:** `https://apify.com/northfield_software`
- **Public MCP Server:** `https://northfieldsoftware.co.uk/mcp`
- **Docs & Schemas:** `https://northfieldsoftware.co.uk/auditors`
