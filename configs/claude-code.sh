#!/usr/bin/env bash
# Connect Suprsonic's hosted Streamable HTTP MCP server (29 live tools) to Claude Code.
# Get a free API key (25 free credits, no card): https://suprsonic.ai/get-api-key?lang=mcp&utm_source=claude_code
set -euo pipefail

if [ -z "${SUPRSONIC_API_KEY:-}" ]; then
  echo "Set SUPRSONIC_API_KEY=omk_... first (or run: npx suprsonic login)"
  exit 1
fi

claude mcp add --transport http suprsonic https://suprsonic.ai/v1/mcp \
  --header "Authorization: Bearer ${SUPRSONIC_API_KEY}"

echo "Suprsonic MCP server added to Claude Code."
