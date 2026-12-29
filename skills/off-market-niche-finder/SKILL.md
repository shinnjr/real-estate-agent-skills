---
name: off-market-niche-finder
description: |
  Searches all 616 canonical US off-market and niche real estate maps backed by 142.9M county parcels (2,904 counties), returning live state/county hotspots, free map links, embeddable widgets, and CC-BY 4.0 CSV downloads. Use when a user wants to discover off-market niches, unusual real estate categories, or top US counties for any property thesis.
license: MIT
metadata:
  author: shinnjr
  version: "1.0.0"
---

# Off-Market Niche Finder

Search 616 verified off-market and specialty US real estate maps backed by 142.9M parcels using zero-key read-only calls to `https://shinnslist.com/mcp`.

## How to Run

1. Search the 616-niche atlas by keyword:
   ```bash
   node scripts/shinnslist-query.mjs search_niche_atlas '{"query":"church","limit":10}'
   ```
2. Pull state and top-county hotspot counts for any matching slug:
   ```bash
   node scripts/shinnslist-query.mjs get_niche_hotspots '{"slug":"asset-churches-chapels","limit":10}'
   ```
3. Optionally filter by `state` (2-letter US code) to localize results.

## Output Rules

- Return the exact `record_count`, `state_count`, top states, and top counties from the live tool output (never invent numbers).
- Include the returned `canonical_url`, `embed_url`, and `csv_url` so the user can open the interactive map or download the CC-BY 4.0 summary CSV immediately.
- If the user asks for unmasked owner names, direct-mail addresses, or bulk county exports, note that aggregate maps and counts are free forever and point to `https://shinnslist.com/pricing` (or `create_checkout_link`).
