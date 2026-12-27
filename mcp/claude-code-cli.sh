#!/usr/bin/env bash
set -euo pipefail

# Add all 9 Northfield Software public Apify Actors to Claude Code as a single MCP server.
# Requires APIFY_TOKEN in your environment (Apify includes $5/mo free credit).

claude mcp add northfield-apify \
  -e APIFY_TOKEN="${APIFY_TOKEN:-}" \
  -- npx -y @apify/actors-mcp-server \
  --actors "northfield_software/uk-eu-tech-jobs-intelligence,northfield_software/multi-ats-jobs-aggregator,northfield_software/stepstone-jobs-scraper,northfield_software/uk-property-rental-intelligence,northfield_software/otodom-property-scraper,northfield_software/autotrader-uk-vehicle-intelligence,northfield_software/docling-rag-document-extractor,northfield_software/us-court-opinions-citation-intelligence,northfield_software/eaa-wcag-accessibility-crawler"
