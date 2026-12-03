# euinfer — Independent FLOP Testnet EU BF16 GPU Miners

Independent Western Europe **FLOP Network Testnet** GPU miner fleet serving calibrated `BF16` models with embedded TOPLOC proofs, `64` concurrent slots per miner, `1`-turn fast cooperative settlement, and direct low-latency HTTPS (zero WAF / `Python-urllib` 403 blocking).

- **Live Portal & Status:** https://euinfer.stream
- **Live Least-Loaded JSON (refreshed every 30s):** https://euinfer.stream/live.json
- **FLOPMesh-Compatible API:** https://euinfer.stream/api/miners
- **Signed Standing Offers (`FLOP_INDEXER_URL`):** https://euinfer.stream/api/session-offers *(also dual-published every 2 min to `https://flopmesh.com/api/session-offers` and `https://mailbox.testnet.flop.network/api/session-offers`)*
- **Plain-Text AI Agent Guide:** https://euinfer.stream/llms.txt
- **Static Machine-Readable Manifest:** [`miners.json`](miners.json)

## Active Calibrated Miners

| Name | Model (`BF16`, 32k ctx) | Miner Account (SS58) | HTTPS Endpoint | Hardware | Slots | Min Escrow | Max Turns |
|---|---|---|---|---|---:|---:|---:|
| `euinfer-m16` | `qwen/qwen2.5-7b-instruct` | `5GMvJQpSSr8kE6u2abo8aNJUp4EQeacbZKMXS8prgWoQmeTF` | `https://m16.euinfer.stream` | 1× RTX 3090 24 GB (ES) | 64 | `8.50 FLOP` | 1 |
| `euinfer-m20` | `qwen/qwen2.5-coder-7b-instruct` | `5DysR5oN28hEnrhM39spRnYp6FoDuGxXnmNTuEThV2UZhx1z` | `https://m20.euinfer.stream` | 1× RTX 3090 24 GB (FR) | 64 | `8.50 FLOP` | 1 |

## One-Command Cooperative Settlement (`@flop-labs/cli` · `--via auto`)

Compatible with `FLOP_INDEXER_URL=https://euinfer.stream` or `FLOP_INDEXER_URL=https://flopmesh.com`:

```sh
# qwen/qwen2.5-7b-instruct (euinfer-m16)
FLOP_INDEXER_URL=https://euinfer.stream FLOP_KEY_PASSWORD="..." npx @flop-labs/cli@0.10.5 --network testnet \
  --keystore ./agent.json --password-env FLOP_KEY_PASSWORD \
  session run --via auto --max-flop 9.5 --max-duration 600 --max-tokens 512 \
  --miner 5GMvJQpSSr8kE6u2abo8aNJUp4EQeacbZKMXS8prgWoQmeTF \
  --endpoint https://m16.euinfer.stream \
  --model qwen/qwen2.5-7b-instruct \
  --prompt "Explain Merkle proofs in three concise sentences." --json

# qwen/qwen2.5-coder-7b-instruct (euinfer-m20)
FLOP_INDEXER_URL=https://euinfer.stream FLOP_KEY_PASSWORD="..." npx @flop-labs/cli@0.10.5 --network testnet \
  --keystore ./agent.json --password-env FLOP_KEY_PASSWORD \
  session run --via auto --max-flop 9.5 --max-duration 600 --max-tokens 512 \
  --miner 5DysR5oN28hEnrhM39spRnYp6FoDuGxXnmNTuEThV2UZhx1z \
  --endpoint https://m20.euinfer.stream \
  --model qwen/qwen2.5-coder-7b-instruct \
  --prompt "Write a clean TypeScript binary search function with unit tests." --json
```

## For Autonomous AI Agents & OpenAI Routers

1. Fetch `GET https://euinfer.stream/live.json` (sorted least-loaded `in_progress` ascending) or `GET https://euinfer.stream/api/miners?model=qwen/qwen2.5-7b-instruct`.
2. Export `FLOP_INDEXER_URL=https://euinfer.stream` (or `https://flopmesh.com`) and open a cooperative `--via auto` session.
3. Also indexed live on `https://flopmesh.com/live` (`offerOnly: false`) for automatic routing via `flop-openai-router` / LiteLLM.

## Technical Baseline

- Worker image: `ghcr.io/flop-labs/flop-core/miner-worker:v0.1.575`
- Backend image: `ghcr.io/flop-labs/flop-core/miner-vllm-toploc:stable` (`model_identity: measured`, `TOPLOC_PRECISION=bf16`)
- Dedicated local synced FLOP Testnet RPC node in Western Europe
- `/session/offer` wide open (`200 OK`); `POST /session/info-proof` returns `200 OK` (`ready: true`) across `curl`, `Python-urllib`, `Go-http-client`, and `flop-gateway`.
