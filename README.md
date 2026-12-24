# euinfer.stream — FLOP Testnet EU BF16 Qwen3 Inference Fleet

> **Live Single Source of Truth**: [https://euinfer.stream](https://euinfer.stream) · API: `https://euinfer.stream/api/miners`  
> **Snapshot synced**: `2026-12-24` · **18 calibrated BF16 miners** · **`0.95–3.95 FLOP`** · **`maxTurns=1024`** · **547 total concurrent slots**

## Fleet Composition

- **`qwen/qwen3-14b`**: 12 calibrated BF16 miners (from `1.15 FLOP`)
- **`qwen/qwen3-8b`**: 3 calibrated BF16 miners (from `1.45 FLOP`)
- **`qwen/qwen2.5-14b-instruct`**: 2 calibrated BF16 miners (from `3.95 FLOP`)
- **`qwen/qwen3-4b`**: 1 calibrated BF16 miner (from `0.95 FLOP`)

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

## Active Calibrated Miners (18)

| Name | Model | Endpoint | Miner SS58 | Min Escrow | Max Turns | Slots | Region |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| `euinfer-m01` | `qwen/qwen3-14b` | `https://m01.euinfer.stream` | `5DX3i7hNgK9WstfBn28nBBTjzzLkZcNK2QXRSGn5ig6jNzaE` | `1.20 FLOP` | `1024` | `31` | Poland, PL |
| `euinfer-m02` | `qwen/qwen3-8b` | `https://m02.euinfer.stream` | `5F9MZHQErZjTj9KPoPj1ppMGWhncB6RJFHoXeUjPw8d8dJ9v` | `1.45 FLOP` | `1024` | `31` | Belgium, BE |
| `euinfer-m03` | `qwen/qwen3-14b` | `https://m03.euinfer.stream` | `5FeE73tMonXsjGza18po61V1HLzfhir8xrgqi3hzCePf8Maj` | `1.25 FLOP` | `1024` | `32` | Washington, US |
| `euinfer-m04` | `qwen/qwen3-14b` | `https://m04.euinfer.stream` | `5EWre5LiAR8J1JgxwAeu4h4iHtTgf3a987F2ZxBrRnen6SvX` | `1.15 FLOP` | `1024` | `31` | Denmark, DK |
| `euinfer-m05` | `qwen/qwen3-8b` | `https://m05.euinfer.stream` | `5H49HzCv7tdXqYkkf3jpCvan7idt6zKn7NkGkq2oATMj799R` | `1.45 FLOP` | `1024` | `31` | Belgium, BE |
| `euinfer-m06` | `qwen/qwen3-14b` | `https://m06.euinfer.stream` | `5HK1uwwnzp4JUubXvaVqHd1qq2b8zHgVWFdjuPF6zG32L2p3` | `1.65 FLOP` | `1024` | `32` | Washington, US |
| `euinfer-m07` | `qwen/qwen3-14b` | `https://m07.euinfer.stream` | `5H9i6TCFA7RnGEQELzEWa9ppHcaWbYBZiMJiBjod41HNnYWv` | `1.25 FLOP` | `1024` | `32` | Washington, US |
| `euinfer-m08` | `qwen/qwen3-14b` | `https://m08.euinfer.stream` | `5GU369GNErrB2TnGKu458F6kaq9n5wXK2d1Gj2MC6jcP8yEJ` | `1.15 FLOP` | `1024` | `31` | Germany, DE |
| `euinfer-m09` | `qwen/qwen3-8b` | `https://m09.euinfer.stream` | `5CJnERmNxEdg7apDgDUY6FYfRq6ttut2AcK5PJcuyNYTtM1A` | `1.45 FLOP` | `1024` | `31` | Belgium, BE |
| `euinfer-m11` | `qwen/qwen3-14b` | `https://m11.euinfer.stream` | `5Gmnwc8JLpxfNrgGNBwHShafQvpnmxqmNMap1uvJgvzSx1KJ` | `1.15 FLOP` | `1024` | `31` | Germany, DE |
| `euinfer-m12` | `qwen/qwen2.5-14b-instruct` | `https://m12.euinfer.stream` | `5DSYHtudukwRwkdGQacgWMgrp2NF96qM6P4oTxxPA6dwz3dE` | `3.95 FLOP` | `1024` | `24` | Germany, DE |
| `euinfer-m16` | `qwen/qwen3-14b` | `https://m16.euinfer.stream` | `5GMvJQpSSr8kE6u2abo8aNJUp4EQeacbZKMXS8prgWoQmeTF` | `1.15 FLOP` | `1024` | `31` | Germany, DE |
| `euinfer-m17` | `qwen/qwen3-14b` | `https://m17.euinfer.stream` | `5DMKL3nx6cbTEgeYp4vB1oHLeBi93QMshvmBgWJ2QZQXxEQQ` | `1.20 FLOP` | `1024` | `31` | Poland, PL |
| `euinfer-m18` | `qwen/qwen2.5-14b-instruct` | `https://m18.euinfer.stream` | `5CahamFLKXZYh6FWz5Pf6H1voZsbAyPNVULMKbFqkGjEq4ms` | `3.95 FLOP` | `1024` | `24` | Germany, DE |
| `euinfer-m20` | `qwen/qwen3-4b` | `https://m20.euinfer.stream` | `5DysR5oN28hEnrhM39spRnYp6FoDuGxXnmNTuEThV2UZhx1z` | `0.95 FLOP` | `1024` | `31` | Sweden, SE |
| `euinfer-m21` | `qwen/qwen3-14b` | `https://m21.euinfer.stream` | `5DEyiZZk4Bn69GAb6eP5r15ZRPUcZLpBBw8QCbd5s3e37Dgz` | `1.15 FLOP` | `1024` | `31` | Germany, DE |
| `euinfer-m22` | `qwen/qwen3-14b` | `https://m22.euinfer.stream` | `5CAzKH7iUgb5yxCVUUJ9gx3aN1iXaUT2AFMVqAhkFaFbBZKq` | `1.20 FLOP` | `1024` | `31` | Poland, PL |
| `euinfer-m24` | `qwen/qwen3-14b` | `https://m24.euinfer.stream` | `5EjU4gBoCVVnQAnGJWHNwP4zT4iFvqZsv2whCpy3xkGyD5h7` | `1.20 FLOP` | `1024` | `31` | Poland, PL |

---
*Auto-synced from [https://euinfer.stream/api/miners](https://euinfer.stream/api/miners). All endpoints serve signed `/.well-known/flop-miner-endpoint.json` metadata.*
