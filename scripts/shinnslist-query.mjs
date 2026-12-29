#!/usr/bin/env node
/**
 * Zero-dependency CLI helper for real-estate-agent-skills.
 * Calls any read-only tool on https://shinnslist.com/mcp (no API key needed for free preview).
 *
 * Usage:
 *   node scripts/shinnslist-query.mjs <tool_name> '<json_args>'
 *   node scripts/shinnslist-query.mjs search_niche_atlas '{"query":"turquoise"}'
 */

const BASE = (process.env.SHINNSLIST_BASE_URL || "https://shinnslist.com").replace(/\/+$/, "");
const API_KEY = (process.env.SHINNSLIST_API_KEY || "").trim();

const [, , toolName, rawArgs = "{}"] = process.argv;
if (!toolName || toolName === "-h" || toolName === "--help") {
  console.log("Usage: node scripts/shinnslist-query.mjs <tool_name> '<json_args>'");
  console.log("Example: node scripts/shinnslist-query.mjs search_niche_atlas '{\"query\":\"turquoise\"}'");
  process.exit(toolName ? 0 : 1);
}

let args;
try {
  args = JSON.parse(rawArgs);
} catch (err) {
  console.error(`Invalid JSON arguments: ${err.message}`);
  process.exit(1);
}

const headers = {
  "content-type": "application/json",
  accept: "application/json",
  "user-agent": "real-estate-agent-skills/1.0.0",
};
if (API_KEY) {
  headers.authorization = API_KEY.toLowerCase().startsWith("bearer ")
    ? API_KEY
    : `Bearer ${API_KEY}`;
}

const res = await fetch(`${BASE}/mcp`, {
  method: "POST",
  headers,
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method: "tools/call",
    params: { name: toolName, arguments: args },
  }),
});

const data = await res.json();
if (data.error) {
  console.error(JSON.stringify(data.error, null, 2));
  process.exit(1);
}

const payload = data?.result?.structuredContent ?? data?.result ?? data;
console.log(JSON.stringify(payload, null, 2));
