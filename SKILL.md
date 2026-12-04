---
name: euinfer-flop-testnet
description: Route FLOP Testnet AI inference sessions to 15 independent European BF16 Qwen GPU miners across 5 models (qwen/qwen3-14b, qwen/qwen3-8b, qwen/qwen2.5-7b-instruct, qwen/qwen2.5-coder-7b-instruct, qwen/qwen3-4b) with unified 4.50 FLOP min escrow, maxTurns=16, and 64 concurrent slots per miner.
---

# euinfer FLOP Testnet Inference Skill

Independent European **BF16** TOPLOC GPU fleet serving **15 calibrated miners across 5 Qwen models** with direct HTTPS, unified `4.50 FLOP` minimum escrow, `maxTurns = 16`, and `64` concurrent slots per miner.

## Unified Pricing (Runtime `1014047` · All 5 Models at `4.50 FLOP`)

Following Testnet Runtime `1014047` (`sessionEvidenceInclusionFeeCap = 0.012 FLOP`), all 15 standing offers are unified at **`4.50 FLOP`** minimum escrow while keeping `maxTurns = 16` open for single-turn and multi-turn cooperative sessions:

- **`qwen/qwen3-14b`** (5 calibrated BF16 miners): `minEscrow = 4.50 FLOP` (recommended `--max-flop 5.00`)
- **`qwen/qwen3-8b`** (4 calibrated BF16 miners): `minEscrow = 4.50 FLOP` (recommended `--max-flop 5.00`)
- **`qwen/qwen2.5-7b-instruct`** (2 calibrated BF16 miners): `minEscrow = 4.50 FLOP` (recommended `--max-flop 5.00`)
- **`qwen/qwen2.5-coder-7b-instruct`** (2 calibrated BF16 miners): `minEscrow = 4.50 FLOP` (recommended `--max-flop 5.00`)
- **`qwen/qwen3-4b`** (2 calibrated BF16 miners): `minEscrow = 4.50 FLOP` (recommended `--max-flop 5.00`)

## Discovery & Picker APIs (`FLOP_INDEXER_URL=https://euinfer.stream`)

- **One-command CLI picker**: `GET https://euinfer.stream/pick?model=qwen/qwen3-14b&format=cmd`
- **Smart least-loaded JSON picker**: `GET https://euinfer.stream/pick?model=qwen/qwen3-14b` (supports any active model slug, or omit `model`)
- **FLOPMesh-compatible miners list**: `GET https://euinfer.stream/api/miners`
- **Live fleet JSON**: `GET https://euinfer.stream/live.json` · `GET https://euinfer.stream/miners.json`
- **Signed standing offers**: `GET https://euinfer.stream/api/session-offers`
- **Per-miner endpoint discovery**: `GET https://mXX.euinfer.stream/.well-known/flop-miner-endpoint.json`

## Calibrated Fleet (15 Miners · 5 Models)

| Miner | Model (BF16) | Account (SS58) | Endpoint | Min Escrow | Max Turns | Slots |
|---|---|---|---|---|---|---|
| `euinfer-m17` | `qwen/qwen3-14b` | `5DMKL3nx6cbTEgeYp4vB1oHLeBi93QMshvmBgWJ2QZQXxEQQ` | https://m17.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m18` | `qwen/qwen3-14b` | `5CahamFLKXZYh6FWz5Pf6H1voZsbAyPNVULMKbFqkGjEq4ms` | https://m18.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m22` | `qwen/qwen3-14b` | `5CAzKH7iUgb5yxCVUUJ9gx3aN1iXaUT2AFMVqAhkFaFbBZKq` | https://m22.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m24` | `qwen/qwen3-14b` | `5EjU4gBoCVVnQAnGJWHNwP4zT4iFvqZsv2whCpy3xkGyD5h7` | https://m24.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m08` | `qwen/qwen3-14b` | `5GU369GNErrB2TnGKu458F6kaq9n5wXK2d1Gj2MC6jcP8yEJ` | https://m08.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m02` | `qwen/qwen3-8b` | `5F9MZHQErZjTj9KPoPj1ppMGWhncB6RJFHoXeUjPw8d8dJ9v` | https://m02.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m09` | `qwen/qwen3-8b` | `5CJnERmNxEdg7apDgDUY6FYfRq6ttut2AcK5PJcuyNYTtM1A` | https://m09.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m12` | `qwen/qwen3-8b` | `5DSYHtudukwRwkdGQacgWMgrp2NF96qM6P4oTxxPA6dwz3dE` | https://m12.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m21` | `qwen/qwen3-8b` | `5DEyiZZk4Bn69GAb6eP5r15ZRPUcZLpBBw8QCbd5s3e37Dgz` | https://m21.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m01` | `qwen/qwen2.5-7b-instruct` | `5DX3i7hNgK9WstfBn28nBBTjzzLkZcNK2QXRSGn5ig6jNzaE` | https://m01.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m05` | `qwen/qwen2.5-7b-instruct` | `5H49HzCv7tdXqYkkf3jpCvan7idt6zKn7NkGkq2oATMj799R` | https://m05.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m04` | `qwen/qwen2.5-coder-7b-instruct` | `5EWre5LiAR8J1JgxwAeu4h4iHtTgf3a987F2ZxBrRnen6SvX` | https://m04.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m11` | `qwen/qwen2.5-coder-7b-instruct` | `5Gmnwc8JLpxfNrgGNBwHShafQvpnmxqmNMap1uvJgvzSx1KJ` | https://m11.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m16` | `qwen/qwen3-4b` | `5GMvJQpSSr8kE6u2abo8aNJUp4EQeacbZKMXS8prgWoQmeTF` | https://m16.euinfer.stream | `4.50 FLOP` | `16` | `64` |
| `euinfer-m20` | `qwen/qwen3-4b` | `5DysR5oN28hEnrhM39spRnYp6FoDuGxXnmNTuEThV2UZhx1z` | https://m20.euinfer.stream | `4.50 FLOP` | `16` | `64` |

## Quickstart 1: One-Command Auto Pick & Run (`@flop-labs/cli`)

```sh
# Print a ready-to-run command for the least-loaded Qwen3-14B miner:
curl -s "https://euinfer.stream/pick?model=qwen/qwen3-14b&format=cmd"

# Or query JSON programmatically:
export FLOP_INDEXER_URL=https://euinfer.stream
PICK=$(curl -s "https://euinfer.stream/pick?model=qwen/qwen3-14b")
npx @flop-labs/cli --network testnet \
  --keystore ./agent.json --password-env FLOP_KEY_PASSWORD \
  session run --via auto \
  --max-flop "$(echo "$PICK" | jq -r .recommendedEscrowFlop)" \
  --max-duration 1200 --max-tokens 512 \
  --miner "$(echo "$PICK" | jq -r .miner)" \
  --endpoint "$(echo "$PICK" | jq -r .endpoint)" \
  --model "$(echo "$PICK" | jq -r .model)" \
  --prompt "Summarize Proof of Inference in 3 bullet points." --json
```

## Quickstart 2: OpenAI-Compatible Local Router (`flop-openai-router`)

```sh
FLOP_INDEXER_URL=https://euinfer.stream npx flop-openai-router \
  --miners https://euinfer.stream/api/miners \
  --keystore ./agent.json --password-env FLOP_KEY_PASSWORD --port 8787
```
