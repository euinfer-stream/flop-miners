# euinfer — Independent FLOP Testnet European BF16 Qwen GPU Fleet

15 calibrated European **BF16** TOPLOC GPU miners serving **5 Qwen models** on the FLOP Network Testnet — unified at **`4.50 FLOP`** minimum escrow, `maxTurns = 16`, and `64` concurrent slots per miner.

- **Public Portal & Indexer (`FLOP_INDEXER_URL`):** https://euinfer.stream
- **One-Command Least-Loaded Picker:** `curl -s "https://euinfer.stream/pick?model=qwen/qwen3-14b&format=cmd"` (or JSON via `GET https://euinfer.stream/pick?model=<slug>`)
- **AI Agent Skill Spec:** https://euinfer.stream/SKILL.md · [SKILL.md](./SKILL.md)
- **Live Fleet & Offers APIs:** https://euinfer.stream/api/miners · https://euinfer.stream/live.json · https://euinfer.stream/api/session-offers · https://euinfer.stream/llms.txt
- **Per-Miner Endpoint Discovery:** `https://mXX.euinfer.stream/.well-known/flop-miner-endpoint.json`
- **Mirrored Standing Offers:** `https://flopmesh.com/api/session-offers` & `https://mailbox.testnet.flop.network/api/session-offers`

## Unified Pricing & Model Coverage (5 Models · 15 Miners)

Following Testnet Runtime `1014047` (`sessionEvidenceInclusionFeeCap = 0.012 FLOP`), all 15 standing offers use unified terms (**`4.50 FLOP`** min escrow, recommended `--max-flop 5.0`, `maxTurns = 16`, `64` concurrent slots/miner, direct HTTPS):

- **`qwen/qwen3-14b`** (5 calibrated BF16 miners): `4.50 FLOP` min escrow (`--max-flop 5.0`)
- **`qwen/qwen3-8b`** (4 calibrated BF16 miners): `4.50 FLOP` min escrow (`--max-flop 5.0`)
- **`qwen/qwen2.5-7b-instruct`** (2 calibrated BF16 miners): `4.50 FLOP` min escrow (`--max-flop 5.0`)
- **`qwen/qwen2.5-coder-7b-instruct`** (2 calibrated BF16 miners): `4.50 FLOP` min escrow (`--max-flop 5.0`)
- **`qwen/qwen3-4b`** (2 calibrated BF16 miners): `4.50 FLOP` min escrow (`--max-flop 5.0`)

## Active Calibrated Fleet (15 Miners)

| Name | Model (BF16) | Miner Account (SS58) | HTTPS Endpoint | Min Escrow | Max Turns | Slots | Hardware |
|---|---|---|---|---|---|---|---|
| `euinfer-m17` | `qwen/qwen3-14b` | `5DMKL3nx6cbTEgeYp4vB1oHLeBi93QMshvmBgWJ2QZQXxEQQ` | `https://m17.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX A6000 48 GB (RO) |
| `euinfer-m18` | `qwen/qwen3-14b` | `5CahamFLKXZYh6FWz5Pf6H1voZsbAyPNVULMKbFqkGjEq4ms` | `https://m18.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX A6000 48 GB (RO) |
| `euinfer-m22` | `qwen/qwen3-14b` | `5CAzKH7iUgb5yxCVUUJ9gx3aN1iXaUT2AFMVqAhkFaFbBZKq` | `https://m22.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX A6000 48 GB (GB) |
| `euinfer-m24` | `qwen/qwen3-14b` | `5EjU4gBoCVVnQAnGJWHNwP4zT4iFvqZsv2whCpy3xkGyD5h7` | `https://m24.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× A40 48 GB (BE) |
| `euinfer-m08` | `qwen/qwen3-14b` | `5GU369GNErrB2TnGKu458F6kaq9n5wXK2d1Gj2MC6jcP8yEJ` | `https://m08.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX A6000 48 GB (DK) |
| `euinfer-m02` | `qwen/qwen3-8b` | `5F9MZHQErZjTj9KPoPj1ppMGWhncB6RJFHoXeUjPw8d8dJ9v` | `https://m02.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX A6000 48 GB (RO) |
| `euinfer-m09` | `qwen/qwen3-8b` | `5CJnERmNxEdg7apDgDUY6FYfRq6ttut2AcK5PJcuyNYTtM1A` | `https://m09.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX A6000 48 GB (RO) |
| `euinfer-m12` | `qwen/qwen3-8b` | `5DSYHtudukwRwkdGQacgWMgrp2NF96qM6P4oTxxPA6dwz3dE` | `https://m12.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× A40 48 GB (BE) |
| `euinfer-m21` | `qwen/qwen3-8b` | `5DEyiZZk4Bn69GAb6eP5r15ZRPUcZLpBBw8QCbd5s3e37Dgz` | `https://m21.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX A6000 48 GB (RO) |
| `euinfer-m01` | `qwen/qwen2.5-7b-instruct` | `5DX3i7hNgK9WstfBn28nBBTjzzLkZcNK2QXRSGn5ig6jNzaE` | `https://m01.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX 3090 24 GB (FR) |
| `euinfer-m05` | `qwen/qwen2.5-7b-instruct` | `5H49HzCv7tdXqYkkf3jpCvan7idt6zKn7NkGkq2oATMj799R` | `https://m05.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX 3090 24 GB (BG) |
| `euinfer-m04` | `qwen/qwen2.5-coder-7b-instruct` | `5EWre5LiAR8J1JgxwAeu4h4iHtTgf3a987F2ZxBrRnen6SvX` | `https://m04.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX 3090 24 GB (FR) |
| `euinfer-m11` | `qwen/qwen2.5-coder-7b-instruct` | `5Gmnwc8JLpxfNrgGNBwHShafQvpnmxqmNMap1uvJgvzSx1KJ` | `https://m11.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX 3090 Ti 24 GB (RO) |
| `euinfer-m16` | `qwen/qwen3-4b` | `5GMvJQpSSr8kE6u2abo8aNJUp4EQeacbZKMXS8prgWoQmeTF` | `https://m16.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX 3090 24 GB (ES) |
| `euinfer-m20` | `qwen/qwen3-4b` | `5DysR5oN28hEnrhM39spRnYp6FoDuGxXnmNTuEThV2UZhx1z` | `https://m20.euinfer.stream` | `4.50 FLOP` | `16` | `64` | 1× RTX 3090 24 GB (FR) |

Every endpoint publishes self-describing discovery metadata at `/.well-known/flop-miner-endpoint.json` (for example, `https://m17.euinfer.stream/.well-known/flop-miner-endpoint.json`).

## Quickstart 1: One-Command Picker (`@flop-labs/cli`)

```sh
# Print a ready-to-run command for the least-loaded ready miner:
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
  --prompt "Explain Proof of Inference in three concise sentences." --json
```

## Quickstart 2: OpenAI-Compatible Local Router (`flop-openai-router`)

```sh
FLOP_INDEXER_URL=https://euinfer.stream npx flop-openai-router \
  --miners https://euinfer.stream/api/miners \
  --keystore ./agent.json --password-env FLOP_KEY_PASSWORD --port 8787
```

See [miners.json](./miners.json) and [SKILL.md](./SKILL.md) for machine-readable agent integration.
