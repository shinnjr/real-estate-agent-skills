# real-estate-agent-skills

Free, zero-API-key AI agent skills for US real estate research backed by **142.9M county parcels**, **2,904 counties**, **616 niche property maps**, **420 global rent-cap cities**, and **324 distress sources** via [shinnslist.com/mcp](https://shinnslist.com/mcp).

Works with `skills.sh`, Claude Code, Cursor, Codex, Antigravity, and any agent that reads `SKILL.md` bundles.

## One-Line Install

```bash
npx skills add shinnjr/real-estate-agent-skills
```

Or connect the remote MCP server directly (zero install):

```bash
claude mcp add --transport http shinnslist https://shinnslist.com/mcp
```

## Included Skills (6 Zero-Key Workflows)

| Skill | What It Does |
| --- | --- |
| [`rent-cap-checker`](skills/rent-cap-checker/SKILL.md) | Checks statutory US rent-increase caps, notice windows, exemptions, and tracked buildings |
| [`parcel-zoning-hazard-audit`](skills/parcel-zoning-hazard-audit/SKILL.md) | Audits ADU/zoning rules, GridShock electric strain, TapWall moratoriums, hail/insurance risk, and tax incentives |
| [`off-market-niche-finder`](skills/off-market-niche-finder/SKILL.md) | Searches all 616 off-market and niche property maps with live counts, embeds, and CC-BY 4.0 CSVs |
| [`assumable-mortgage-screener`](skills/assumable-mortgage-screener/SKILL.md) | Screens FHA, VA, and USDA sub-4% assumable loan inventory across US counties and military corridors |
| [`abandoned-property-researcher`](skills/abandoned-property-researcher/SKILL.md) | Maps open dead-trail, tax-delinquent, probate, foreclosure, and code-violation hotspots |
| [`outdoor-gem-land-scout`](skills/outdoor-gem-land-scout/SKILL.md) | Finds land near turquoise/gem deposits, placer gold, Gold Medal trout rivers, climbing crags, hot springs, and airstrips |

## Bundled Zero-Dependency Script

```bash
node scripts/shinnslist-query.mjs search_niche_atlas '{"query":"turquoise"}'
node scripts/shinnslist-query.mjs get_niche_hotspots '{"slug":"gem-turquoise","limit":5}'
node scripts/shinnslist-query.mjs check_rent_cap '{"city":"Los Angeles","state":"CA","current_rent_usd":2400,"proposed_rent_usd":2700}'
```

## Free Forever vs. Paid Airlock

- **Free (zero API key, 20 RPM):** All 6 skills, zero-PII county/state summaries, rent-cap checks, zoning/hazard checks, niche map URLs, embeddable widgets, and CC-BY 4.0 CSV downloads.
- **Paid (optional `SHINNSLIST_API_KEY`):** Unmasked direct-mail owner lists, weekly court deltas, 300-600 RPM bulk API access, and exclusive 3-seat county territories at [shinnslist.com/pricing](https://shinnslist.com/pricing).

## Related Open Repos

- [shinnjr/shinnslist-mcp](https://github.com/shinnjr/shinnslist-mcp) - Runnable `npx` / Python stdio bridge for all 22 MCP tools
- [shinnjr/shinnslist-open-data](https://github.com/shinnjr/shinnslist-open-data) - 9 core county/ZIP CSVs + 25 CC-BY 4.0 niche data packs
- [shinnjr/weird-real-estate-finder](https://github.com/shinnjr/weird-real-estate-finder) - Fun CLI exploring all 616 niche property maps
- [shinnjr/us-rent-control-checker](https://github.com/shinnjr/us-rent-control-checker) - Standalone rent-cap checker CLI
- [shinnjr/parcel-xray](https://github.com/shinnjr/parcel-xray) - One-command county zoning, hazard, and distress X-ray

## License

MIT. Underlying aggregate open-data summaries are CC-BY 4.0 (`shinnslist.`).
