# AI Agent API Migration Kit (Q1 2027)


> **1-Click Editor MCP & Auto-Top-Up:** Connect Suprsonic's hosted OAuth MCP server (`https://suprsonic.ai/v1/mcp/connect`) in [Cursor](https://suprsonic.ai/mcp?client=cursor) or [VS Code](https://suprsonic.ai/mcp?client=vscode) on one pay-on-success balance (25 free credits, $0 on failed calls, optional single-checkout Auto-Top-Up on [suprsonic.ai/plans](https://suprsonic.ai/plans)).

Consolidate paid search, scraping, email verification, tech stack, and B2B enrichment APIs (SerpAPI, Tavily, Firecrawl, ZeroBounce, Hunter, People Data Labs, BuiltWith) onto **one API key** and **one prepaid balance** using [Suprsonic](https://suprsonic.ai/switch) across **Claude Code, Cursor, Windsurf, Codex, Gemini CLI, n8n (`0.3.4`), Python (`suprsonic==0.3.27`), and TypeScript (`suprsonic@0.3.18`)**.

- **Zero provider auth juggling:** one `omk_...` key covers 29 APIs and 9 vendor-compatible drop-in endpoints.
- **Zero-cost failed calls:** every failed or empty request costs `$0` (0 credits).
- **No forced monthly seat tax:** start with [25 free credits (no card)](https://suprsonic.ai/get-api-key?utm_source=github&utm_medium=readme&utm_campaign=ai_agent_api_migration_kit), buy one-time prepaid credit packs from [$9 for 500 credits](https://suprsonic.ai/plans) (valid 12 months, automatic Stripe invoice PDF), add a prepaid dollar balance from $25 for per-1,000 volume pricing, or start a $29/mo Pro plan with a 7-day free trial.

## Verified Per-1,000-Call Cost Comparison

| Workload | Legacy Vendor Benchmark | Suprsonic Prepaid Volume Rate | Drop-In Migration Guide |
| --- | --- | --- | --- |
| Google Web / News / Scholar / Shopping SERP | $15 / 1,000 (SerpAPI Developer) | **$3 / 1,000** | [suprsonic.ai/switch/serpapi](https://suprsonic.ai/switch/serpapi) |
| Google Maps Local Search | $15 / 1,000 | **$6 / 1,000** | [suprsonic.ai/switch/serpapi](https://suprsonic.ai/switch/serpapi) |
| AI Web Search & Page Extract | Tavily / Exa paid tiers | **$3 / 1,000** | [suprsonic.ai/switch/tavily](https://suprsonic.ai/switch/tavily) |
| Web Page to Clean Markdown (Anti-Bot) | Firecrawl paid tiers | **$1 / 1,000 fast, $5 / 1,000 JS** | [suprsonic.ai/switch/firecrawl](https://suprsonic.ai/switch/firecrawl) |
| Email Verification (MX/SMTP/Disposable) | ZeroBounce / Hunter | **$6 / 1,000** | [suprsonic.ai/switch/email-validation](https://suprsonic.ai/switch/email-validation) |
| Website Tech Stack & DNS Intel | BuiltWith paid plans | **$2 / 1,000** | [suprsonic.ai/switch/builtwith](https://suprsonic.ai/switch/builtwith) |
| B2B Company Enrichment | People Data Labs | **$10 / 1,000** | [suprsonic.ai/switch/people-data-labs](https://suprsonic.ai/switch/people-data-labs) |

*Suprsonic is not affiliated with or endorsed by SerpAPI, Tavily, Firecrawl, ZeroBounce, Hunter, People Data Labs, or BuiltWith; vendor names are trademarks of their owners, used solely to describe compatible request shapes.*

## 1. Python Drop-In Migration (`suprsonic>=0.3.27`)

Install one zero-bloat SDK and keep your existing response parsers unchanged:

```bash
pip install "suprsonic>=0.3.27"
uvx suprsonic login   # opens 1-click browser login, 25 free credits, saves ~/.config/suprsonic/key
```

```python
from suprsonic import GoogleSearch, TavilyClient, FirecrawlApp

# 1. SerpAPI drop-in
serp = GoogleSearch({"engine": "google", "q": "best vector database 2027"}).get_dict()
print(serp["organic_results"][0]["link"])

# 2. Tavily drop-in
tavily = TavilyClient()
results = tavily.search("enterprise mcp adoption 2027", max_results=5)

# 3. Firecrawl drop-in
firecrawl = FirecrawlApp()
doc = firecrawl.scrape_url("https://stripe.com/pricing", params={"formats": ["markdown"]})
```

See runnable script: [`python/migrate_serpapi_tavily_firecrawl.py`](python/migrate_serpapi_tavily_firecrawl.py).

## 2. TypeScript / Node.js 20+ Drop-In Migration (`suprsonic>=0.3.18`)

Install the TypeScript SDK (`npm install suprsonic`) for drop-in `GoogleSearch`, `TavilyClient`, and `FirecrawlApp` classes with automatic HTTP 402 top-up links, or swap one base URL:

```bash
npm install "suprsonic>=0.3.18"
npx suprsonic login
```

```ts
import { GoogleSearch, TavilyClient, FirecrawlApp } from "suprsonic";

// 1. SerpAPI drop-in
const serp = await new GoogleSearch({ engine: "google", q: "best vector database 2027" }).getJson();

// 2. Tavily drop-in
const tavily = new TavilyClient();
const results = await tavily.search("enterprise mcp adoption 2027", { max_results: 5 });

// 3. Firecrawl drop-in
const firecrawl = new FirecrawlApp();
const doc = await firecrawl.scrapeUrl("https://stripe.com/pricing", { formats: ["markdown"] });
```

Or run the zero-dependency fetch script directly:

```bash
node typescript/migrate_dropins.mjs
```

See runnable script: [`typescript/migrate_dropins.mjs`](typescript/migrate_dropins.mjs).

## 3. Non-ChatGPT Coding Agents & MCP Clients (Claude Code, Cursor, Windsurf, Codex, Gemini CLI)

Connect Suprsonic's hosted Streamable HTTP MCP server (`https://suprsonic.ai/v1/mcp`) once to give your coding agent all 29 live search, scrape, video, transcript, screenshot, and enrichment tools:

- **Claude Code:** see [`configs/claude-code.sh`](configs/claude-code.sh)
  ```bash
  claude mcp add --transport http suprsonic https://suprsonic.ai/v1/mcp \
    --header "Authorization: Bearer $SUPRSONIC_API_KEY"
  ```
- **Cursor:** copy [`configs/cursor-mcp.json`](configs/cursor-mcp.json) to `.cursor/mcp.json`
- **Windsurf:** copy [`configs/windsurf-mcp.json`](configs/windsurf-mcp.json) to `~/.codeium/windsurf/mcp_config.json`
- **Codex CLI:** copy [`configs/codex-config.toml`](configs/codex-config.toml) into `~/.codex/config.toml`
- **Gemini CLI:** copy [`configs/gemini-cli-settings.json`](configs/gemini-cli-settings.json) into `~/.gemini/settings.json`
- **Zero-Signup Keyless Agent MCP (x402 Base USDC / Stripe MPP Tempo USDC.e):** `https://suprsonic.ai/api/pay/mcp` ([guide](https://suprsonic.ai/pay-per-call))

## 4. Verified n8n Cloud & Self-Hosted Node (`n8n-nodes-suprsonic@0.3.4`)

Install the verified community node `n8n-nodes-suprsonic` (v0.3.4) directly from n8n Cloud or self-hosted Community Nodes, then import [`n8n/q1-2027-unified-search-scrape-enrich.json`](n8n/q1-2027-unified-search-scrape-enrich.json) to chain live Google SERP search, anti-bot Markdown scraping, and domain tech-stack/company enrichment on one Suprsonic credential.

## Quick Links

- Interactive Drop-In Tester & Cost Calculator: [https://suprsonic.ai/switch](https://suprsonic.ai/switch)
- Live Per-1,000 Volume Pricing & Prepaid Credit Packs: [https://suprsonic.ai/plans](https://suprsonic.ai/plans)
- Hosted MCP Setup Guide: [https://suprsonic.ai/mcp](https://suprsonic.ai/mcp)
- Verified n8n Integration Guide: [https://suprsonic.ai/integrations/n8n](https://suprsonic.ai/integrations/n8n)