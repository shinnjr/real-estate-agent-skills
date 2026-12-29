---
name: parcel-zoning-hazard-audit
description: |
  Audits US county or ZIP-code zoning rules, ADU state preemption, electric grid strain (GridShock), water/sewer moratoriums (TapWall), NOAA hail/insurance risk, FEMA/EPA hazards, and federal incentives (QOZ, brownfields, IRA coal bonus). Use when evaluating land buildability, development risk, zoning rules, or county due diligence.
license: MIT
metadata:
  author: shinnjr
  version: "1.0.0"
---

# Parcel Zoning & Hazard Audit

Run a zero-PII county and ZIP due-diligence sweep combining ADU/zoning rules, electric grid pressure, utility moratoriums, insurance non-renewal risk, NOAA hail, and federal tax incentives via `https://shinnslist.com/mcp`.

## How to Run

1. Run zoning and hazard checks for a state, county, or ZIP:
   ```bash
   node scripts/shinnslist-query.mjs check_parcel_zoning_and_hazards '{"state":"TX","county":"Travis","zip":"78701"}'
   ```
2. Pair with county-level parcel, vacant land, and distress baselines:
   ```bash
   node scripts/shinnslist-query.mjs get_county_distress_summary '{"state":"TX","county":"Travis"}'
   ```
3. For zoning repricing lag opportunities, call `check_zoning_repricing`.

## Output Rules

- Present findings in a crisp risk-and-incentive summary table covering zoning/ADU rules, grid pressure, water/sewer status, insurance/hail risk, and federal incentives.
- Always include the canonical `shinnslist.com` citation URL returned in the response.
- For parcel-level owner records or a full `$200` Single-Property DD Packet, share `https://shinnslist.com/pricing` or call `create_checkout_link`.
