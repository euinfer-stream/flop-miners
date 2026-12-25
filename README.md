# euinfer.stream — FLOP Testnet EU BF16 Qwen3 Inference Fleet

> **Live Single Source of Truth**: [https://euinfer.stream](https://euinfer.stream) · API: `https://euinfer.stream/api/miners`  
> **Snapshot synced**: `2026-12-25` · **13 calibrated BF16 miners** · **`3.91–3.95 FLOP`** · **`maxTurns=1024`** · **408 total concurrent slots**

## Fleet Composition

- **`qwen/qwen3-14b`**: 13 calibrated BF16 miners (from `3.91 FLOP`)

## Live Discovery & Protocol Endpoints

| Resource | URL |
| :--- | :--- |
| Live Miners JSON | `https://euinfer.stream/api/miners` |
| Signed Standing Offers | `https://euinfer.stream/api/session-offers` |
| Least-Loaded Picker | `https://euinfer.stream/pick?model=qwen/qwen3-14b` |
| LLM Instructions | `https://euinfer.stream/llms.txt` |
| Agent Skill | `https://euinfer.stream/SKILL.md` |
| A2A Agent Card | `https://euinfer.stream/.well-known/agent.json` |
| MCP Discovery | `https://euinfer.stream/.well-known/mcp.json` |
| OpenAPI 3.1 Spec | `https://euinfer.stream/openapi.json` |

## Quickstart

### 1. Official FLOP CLI (Auto-pick least-loaded miner)
```sh
eval "$(curl -fsSL 'https://euinfer.stream/pick?model=qwen/qwen3-14b&format=cmd')"
```

### 2. AI Coding Agents / MCP (`euinfer-mcp`)
```sh
npx -y github:euinfer-stream/euinfer-mcp
```

### 3. OpenAI-Compatible Local Proxy / LiteLLM / Cursor / Cline
```sh
FLOP_INDEXER_URL=https://euinfer.stream npx flop-openai-router \
  --miners https://euinfer.stream/api/miners \
  --port 8787
```

## Active Calibrated Miners (13)

| Name | Model | Endpoint | Miner SS58 | Min Escrow | Max Turns | Slots | Region |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| `euinfer-m01` | `qwen/qwen3-14b` | `https://m01.euinfer.stream` | `5DX3i7hNgK9WstfBn28nBBTjzzLkZcNK2QXRSGn5ig6jNzaE` | `3.95 FLOP` | `1024` | `31` | Germany, DE |
| `euinfer-m03` | `qwen/qwen3-14b` | `https://m03.euinfer.stream` | `5FeE73tMonXsjGza18po61V1HLzfhir8xrgqi3hzCePf8Maj` | `3.91 FLOP` | `1024` | `32` | Washington, US |
| `euinfer-m04` | `qwen/qwen3-14b` | `https://m04.euinfer.stream` | `5EWre5LiAR8J1JgxwAeu4h4iHtTgf3a987F2ZxBrRnen6SvX` | `3.94 FLOP` | `1024` | `31` | Denmark, DK |
| `euinfer-m06` | `qwen/qwen3-14b` | `https://m06.euinfer.stream` | `5HK1uwwnzp4JUubXvaVqHd1qq2b8zHgVWFdjuPF6zG32L2p3` | `3.91 FLOP` | `1024` | `32` | Washington, US |
| `euinfer-m07` | `qwen/qwen3-14b` | `https://m07.euinfer.stream` | `5H9i6TCFA7RnGEQELzEWa9ppHcaWbYBZiMJiBjod41HNnYWv` | `3.91 FLOP` | `1024` | `32` | Washington, US |
| `euinfer-m08` | `qwen/qwen3-14b` | `https://m08.euinfer.stream` | `5GU369GNErrB2TnGKu458F6kaq9n5wXK2d1Gj2MC6jcP8yEJ` | `3.92 FLOP` | `1024` | `31` | Germany, DE |
| `euinfer-m11` | `qwen/qwen3-14b` | `https://m11.euinfer.stream` | `5Gmnwc8JLpxfNrgGNBwHShafQvpnmxqmNMap1uvJgvzSx1KJ` | `3.91 FLOP` | `1024` | `31` | Germany, DE |
| `euinfer-m12` | `qwen/qwen3-14b` | `https://m12.euinfer.stream` | `5DSYHtudukwRwkdGQacgWMgrp2NF96qM6P4oTxxPA6dwz3dE` | `3.91 FLOP` | `1024` | `32` | Poland, PL |
| `euinfer-m16` | `qwen/qwen3-14b` | `https://m16.euinfer.stream` | `5GMvJQpSSr8kE6u2abo8aNJUp4EQeacbZKMXS8prgWoQmeTF` | `3.91 FLOP` | `1024` | `31` | Germany, DE |
| `euinfer-m20` | `qwen/qwen3-14b` | `https://m20.euinfer.stream` | `5DysR5oN28hEnrhM39spRnYp6FoDuGxXnmNTuEThV2UZhx1z` | `3.94 FLOP` | `1024` | `32` | Poland, PL |
| `euinfer-m21` | `qwen/qwen3-14b` | `https://m21.euinfer.stream` | `5DEyiZZk4Bn69GAb6eP5r15ZRPUcZLpBBw8QCbd5s3e37Dgz` | `3.94 FLOP` | `1024` | `31` | Germany, DE |
| `euinfer-m22` | `qwen/qwen3-14b` | `https://m22.euinfer.stream` | `5CAzKH7iUgb5yxCVUUJ9gx3aN1iXaUT2AFMVqAhkFaFbBZKq` | `3.95 FLOP` | `1024` | `31` | Poland, PL |
| `euinfer-m24` | `qwen/qwen3-14b` | `https://m24.euinfer.stream` | `5EjU4gBoCVVnQAnGJWHNwP4zT4iFvqZsv2whCpy3xkGyD5h7` | `3.92 FLOP` | `1024` | `31` | Poland, PL |

---
*Auto-synced from [https://euinfer.stream/api/miners](https://euinfer.stream/api/miners). All endpoints serve signed `/.well-known/flop-miner-endpoint.json` metadata.*
