---
name: outdoor-gem-land-scout
description: |
  Scouts US rural and recreational land near gem and mineral deposits (turquoise, aquamarine, sapphire, agate, placer gold), Gold Medal trout rivers, walk-to-crag climbing and bouldering areas, hot springs, private airstrips, and public hunting boundaries. Use for hobbyist, rockhounding, fly-fishing, climbing, off-grid, or backcountry land searches.
license: MIT
metadata:
  author: shinnjr
  version: "1.0.0"
---

# Outdoor & Gem Land Scout

Find top US states and counties for specialty recreational, mineral, and backcountry property using live public overlays at `https://shinnslist.com/mcp`.

## How to Run

1. Search the niche atlas for the hobby, rock, river, or terrain type:
   ```bash
   node scripts/shinnslist-query.mjs search_niche_atlas '{"query":"turquoise","limit":8}'
   ```
   Other great queries: `gold medal`, `climbing`, `bouldering`, `hot springs`, `airstrip`, `hunting`, `placer gold`, `agate`, `sapphire`.
2. Pull live state and county rankings for the top match:
   ```bash
   node scripts/shinnslist-query.mjs get_niche_hotspots '{"slug":"gem-turquoise","state":"CO","limit":10}'
   ```

## Output Rules

- Show exact live counts, top states, top counties, and link directly to the free interactive map (`canonical_url`), embeddable widget (`embed_url`), and CC-BY 4.0 CSV (`csv_url`).
- Remind mineral/rockhounding buyers to verify active BLM/state mining claims, mineral rights severance, and legal access rights before purchasing any parcel.
