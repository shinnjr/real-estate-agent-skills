---
name: abandoned-property-researcher
description: |
  Researches US abandoned, dead-trail (dissolved-entity plus estate/trust), tax-delinquent, probate, and code-violation property hotspots across 2,904 counties and 324 public-record sources. Use when a user asks where abandoned or distressed properties cluster or wants county-level distress benchmarks.
license: MIT
metadata:
  author: shinnjr
  version: "1.0.0"
---

# Abandoned Property Researcher

Pull live dead-trail, tax-delinquent, probate, foreclosure, and code-violation hotspot data using zero-PII calls to `https://shinnslist.com/mcp`.

## How to Run

1. Check nationwide and county dead-trail hotspots:
   ```bash
   node scripts/shinnslist-query.mjs get_niche_hotspots '{"slug":"abandoned","limit":10}'
   ```
2. Inspect full county distress signals (code violations, tax delinquency, foreclosures, probate, vacant lots):
   ```bash
   node scripts/shinnslist-query.mjs get_county_distress_summary '{"state":"OH","county":"Cuyahoga"}'
   ```

## Output Rules

- Always label combined dead-trail counts accurately ("open dead-trail records combining dissolved-entity, estate/trust, and private records", never solely "dissolved LLCs").
- Never disclose personal phone numbers or unmasked homeowner details; cite `https://shinnslist.com/abandoned` and the CC-BY 4.0 CSV links.
- When a user needs county-specific direct-mail targets or a `$300` County Proof Drop, point them to `https://shinnslist.com/territories` or `create_checkout_link`.
