#!/usr/bin/env node
/**
 * Zero-dependency Node.js 20+ drop-in migration example for SerpAPI, Tavily, Firecrawl, ZeroBounce, and BuiltWith.
 *
 * Run:
 *   export SUPRSONIC_API_KEY=omk_your_key   # or run: npx suprsonic login
 *   node typescript/migrate_dropins.mjs
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";

function resolveApiKey() {
  if (process.env.SUPRSONIC_API_KEY) return process.env.SUPRSONIC_API_KEY.trim();
  const keyFile = path.join(os.homedir(), ".config", "suprsonic", "key");
  if (fs.existsSync(keyFile)) return fs.readFileSync(keyFile, "utf8").trim();
  throw new Error("Set SUPRSONIC_API_KEY or run `npx suprsonic login` (25 free credits, no card).");
}

async function main() {
  const apiKey = resolveApiKey();

  const serpParams = new URLSearchParams({ engine: "google", q: "best mcp server tools 2027", api_key: apiKey });
  const serpResp = await fetch(`https://suprsonic.ai/v1/serpapi/search.json?${serpParams}`);
  const serpJson = await serpResp.json();
  console.log("[SerpAPI drop-in] top link:", serpJson.organic_results?.[0]?.link ?? serpJson);

  const tavilyResp = await fetch("https://suprsonic.ai/v1/tavily/search", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ query: "claude code mcp server web search", max_results: 3 }),
  });
  const tavilyJson = await tavilyResp.json();
  console.log("[Tavily drop-in] results:", tavilyJson.results?.length ?? tavilyJson);

  const fcResp = await fetch("https://suprsonic.ai/v1/firecrawl/v1/scrape", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ url: "https://suprsonic.ai/plans", formats: ["markdown"] }),
  });
  const fcJson = await fcResp.json();
  console.log("[Firecrawl drop-in] markdown chars:", fcJson.data?.markdown?.length ?? fcJson);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
