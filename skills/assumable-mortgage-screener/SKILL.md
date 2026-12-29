---
name: assumable-mortgage-screener
description: |
  Screens nationwide FHA, VA, and USDA sub-4% assumable mortgage inventory by state, county FIPS, ZIP code, or loan program across 746 military base corridors. Use when a user asks about buying a home with an assumable low-rate mortgage or comparing VA/FHA/USDA assumable inventory across US markets.
license: MIT
metadata:
  author: shinnjr
  version: "1.0.0"
---

# Assumable Mortgage Screener

Query nationwide FHA, VA, and USDA sub-4% assumable loan inventory using zero-PII preview calls to `https://shinnslist.com/mcp`.

## How to Run

1. Pull national or state summary counts:
   ```bash
   node scripts/shinnslist-query.mjs lookup_assumable_loans '{"level":"county","program":"va","state":"CO","limit":10}'
   ```
2. Drill into ZIPs or set `for_sale_only: true` when looking for active listings:
   ```bash
   node scripts/shinnslist-query.mjs lookup_assumable_loans '{"level":"zip","program":"all","state":"TX","for_sale_only":true,"limit":10}'
   ```

## Output Rules

- Note loan program counts (`va`, `fha`, `usda`), sub-4% rates, and geographic coverage honestly from tool output.
- Remind users that loan assumption eligibility, entitlement, and lender approval always require confirmation with the loan servicer.
- Keep free previews strictly masked (never fabricate street numbers, owner names, or phone numbers). Point to `https://shinnslist.com/pricing` for full direct-mail lists.
