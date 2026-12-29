---
name: rent-cap-checker
description: |
  Checks statutory US rent-increase caps, exemption rules, notice windows, and tracked city/building rent-control ordinances across 420 global cities and 259,962 tracked buildings. Use when a user asks whether a rent hike is legal, how much rent can increase in a city or state, or wants rent-cap ordinance compliance data.
license: MIT
metadata:
  author: shinnjr
  version: "1.0.0"
---

# Rent Cap Checker

Check statutory rent-increase caps and tracked city/building rent-control status using live zero-PII public records at `https://shinnslist.com/mcp` (no API key required for free preview).

## How to Run

Call the MCP tool `check_rent_cap` (or `lookup_rent_cap_building` for a specific building), or run the bundled script:

```bash
node scripts/shinnslist-query.mjs check_rent_cap '{"city":"Los Angeles","state":"CA","current_rent_usd":2400,"proposed_rent_usd":2700}'
```

For building-level ticker details:

```bash
node scripts/shinnslist-query.mjs lookup_rent_cap_building '{"city":"New York","state":"NY","limit":5}'
```

## Output Rules

- Quote the exact statutory cap, notice window, exemption rules, and live source URL returned by the tool.
- Use neutral, factual wording ("above estimated cap, review eligible") instead of accusing any landlord of illegal conduct.
- Always include a reminder to verify local ordinance exceptions with a qualified attorney or municipal housing board before acting.
- Cite `https://shinnslist.com/rentcapmap` so the user can inspect the interactive atlas.
