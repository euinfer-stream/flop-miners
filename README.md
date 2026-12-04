# euinfer — Independent FLOP Testnet EU BF16 Qwen3 GPU Fleet

Low-latency Western Europe BF16 TOPLOC GPU miners serving **`qwen/qwen3-14b`**, **`qwen/qwen3-8b`**, and **`qwen/qwen3-4b`** on the FLOP Network Testnet.

- **Public Portal & Indexer (`FLOP_INDEXER_URL`):** https://euinfer.stream
- **One-Command Least-Loaded Picker:** `GET https://euinfer.stream/pick?model=qwen/qwen3-14b` (or `qwen/qwen3-8b`, `qwen/qwen3-4b`)
- **AI Agent Skill Spec:** https://euinfer.stream/SKILL.md · [SKILL.md](./SKILL.md)
- **Live Fleet JSON / Offers:** https://euinfer.stream/live.json · https://euinfer.stream/api/miners · https://euinfer.stream/api/session-offers · https://euinfer.stream/llms.txt
- **Mirrored every 2 min to:** `https://flopmesh.com/api/session-offers` & `https://mailbox.testnet.flop.network/api/session-offers`

## Runtime `1014047` Economic Pricing & Reliability
Following Testnet Runtime `1014047` (`sessionEvidenceInclusionFeeCap = 0.012 FLOP`), all eight standing offers have been repriced downward and opened to multi-turn cooperative sessions (`maxTurns = 16`):
- **`qwen/qwen3-4b`**: **`4.50–6.50 FLOP`** min escrow (`--max-flop 5.0–7.0`)
- **`qwen/qwen3-8b`**: **`4.50 FLOP`** min escrow (`--max-flop 5.0`)
- **`qwen/qwen3-14b`**: **`4.50–4.80 FLOP`** min escrow (`--max-flop 5.0–5.5`)
- **Direct HTTPS (zero Cloudflare WAF / `Python-urllib` 403)**, local synced RPC node, and `64` concurrent slots/miner with high-availability session handling.

## Active Calibrated Fleet

| Name | Model (BF16, 40k ctx) | Miner Account (SS58) | HTTPS Endpoint | Min Escrow | Max Turns | Hardware | Status |
|---|---|---|---|---|---|---|---|
| `euinfer-m17` | `qwen/qwen3-14b` | `5DMKL3nx6cbTEgeYp4vB1oHLeBi93QMshvmBgWJ2QZQXxEQQ` | `https://m17.euinfer.stream` | `4.50 FLOP` | `16` | 1× A40 48 GB (BE) | Calibrated `v1`, `ready: true` |
| `euinfer-m09` | `qwen/qwen3-8b` | `5CJnERmNxEdg7apDgDUY6FYfRq6ttut2AcK5PJcuyNYTtM1A` | `https://m09.euinfer.stream` | `4.50 FLOP` | `16` | 1× RTX A6000 48 GB (RO) | Calibrated `v1`, `ready: true` |
| `euinfer-m16` | `qwen/qwen3-4b` | `5GMvJQpSSr8kE6u2abo8aNJUp4EQeacbZKMXS8prgWoQmeTF` | `https://m16.euinfer.stream` | `6.50 FLOP` | `16` | 1× RTX 3090 24 GB (ES) | Calibrated `v1`, `ready: true` |
| `euinfer-m20` | `qwen/qwen3-4b` | `5DysR5oN28hEnrhM39spRnYp6FoDuGxXnmNTuEThV2UZhx1z` | `https://m20.euinfer.stream` | `6.50 FLOP` | `16` | 1× RTX 3090 24 GB (FR) | Calibrated `v1`, `ready: true` |
| `euinfer-m22` | `qwen/qwen3-14b` | `5CAzKH7iUgb5yxCVUUJ9gx3aN1iXaUT2AFMVqAhkFaFbBZKq` | `https://m22.euinfer.stream` | `4.80 FLOP` | `16` | 1× A40 48 GB (BE) | Calibrated `v1`, `ready: true` |
| `euinfer-m05` | `qwen/qwen3-4b` | `5H49HzCv7tdXqYkkf3jpCvan7idt6zKn7NkGkq2oATMj799R` | `https://m05.euinfer.stream` | `4.50 FLOP` | `16` | 1× RTX 3090 24 GB (BG) | Calibrated `v1`, `ready: true` |
| `euinfer-m11` | `qwen/qwen3-4b` | `5Gmnwc8JLpxfNrgGNBwHShafQvpnmxqmNMap1uvJgvzSx1KJ` | `https://m11.euinfer.stream` | `4.50 FLOP` | `16` | 1× RTX 3090 Ti 24 GB (RO) | Calibrated `v1`, `ready: true` |
| `euinfer-m02` | `qwen/qwen3-8b` | `5F9MZHQErZjTj9KPoPj1ppMGWhncB6RJFHoXeUjPw8d8dJ9v` | `https://m02.euinfer.stream` | `4.50 FLOP` | `16` | 1× RTX A6000 48 GB (RO) | Calibrated `v1`, `ready: true` |

## Quickstart: Auto-Pick & Settle (`@flop-labs/cli`)

```sh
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

See [miners.json](./miners.json) and [SKILL.md](./SKILL.md) for machine-readable agent integration.
