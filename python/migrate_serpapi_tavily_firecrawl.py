#!/usr/bin/env python3
"""Runnable Q1 2027 drop-in migration example for SerpAPI, Tavily, and Firecrawl via suprsonic>=0.3.27.

Run:
    pip install "suprsonic>=0.3.27"
    uvx suprsonic login   # or export SUPRSONIC_API_KEY=omk_...
    python3 python/migrate_serpapi_tavily_firecrawl.py
"""

from suprsonic import FirecrawlApp, GoogleSearch, SuprsonicError, TavilyClient


def main() -> None:
    try:
        serp = GoogleSearch({"engine": "google", "q": "best unified api for ai agents 2027", "num": 5}).get_dict()
        organic = serp.get("organic_results") or []
        print(f"[SerpAPI drop-in] {len(organic)} organic results. Top link:", organic[0].get("link") if organic else "none")

        tavily = TavilyClient()
        search_res = tavily.search("n8n verified community node web search scrape", max_results=3)
        print(f"[Tavily drop-in] {len(search_res.get('results') or [])} results returned.")

        firecrawl = FirecrawlApp()
        scraped = firecrawl.scrape_url("https://suprsonic.ai/switch", params={"formats": ["markdown"]})
        md = (scraped.get("data") or {}).get("markdown") or ""
        print(f"[Firecrawl drop-in] Scraped {len(md)} Markdown characters.")
    except SuprsonicError as exc:
        print(f"Suprsonic API error (HTTP {exc.status}): {exc}")
        if exc.status == 402 and exc.alternative_action:
            print(f"1-click top-up (500 credits for $9, valid 12 months): {exc.alternative_action}")


if __name__ == "__main__":
    main()
