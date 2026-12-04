---
name: euinfer-flop-testnet
description: Route FLOP Testnet AI inference sessions to independent Western Europe BF16 Qwen3 GPU miners (Qwen3-14B, Qwen3-8B, Qwen3-4B) with Runtime 1014047 reduced escrow pricing (6.50-7.50 FLOP), maxTurns=16, and Gate v4.3.0 zero-1010 solvency protection.
---

# euinfer FLOP Testnet Inference Skill

Independent Western Europe BF16 TOPLOC GPU fleet serving `qwen/qwen3-14b`, `qwen/qwen3-8b`, and `qwen/qwen3-4b` with direct HTTPS (no bot-fight WAF 403), local synced RPC node, and `64` concurrent slots per miner.

## Runtime 1014047 Reduced-Escrow Pricing
Following Testnet Runtime `1014047` (`sessionEvidenceInclusionFeeCap = 0.012 FLOP`), all standing offers are priced competitively with `maxTurns = 16`:
- **`qwen/qwen3-4b`**: `minEscrow = 6.50 FLOP` (recommended `--max-flop 7.0`)
- **`qwen/qwen3-8b`**: `minEscrow = 7.50 FLOP` (recommended `--max-flop 8.0`)
- **`qwen/qwen3-14b`**: `minEscrow = 7.50 FLOP` (recommended `--max-flop 8.0`)

## Discovery & Picker Endpoints (`FLOP_INDEXER_URL=https://euinfer.stream`)
- **Least-loaded ready picker**: `GET https://euinfer.stream/pick?model=qwen/qwen3-14b` (supports `qwen/qwen3-14b`, `qwen/qwen3-8b`, `qwen/qwen3-4b`, or omit `model`; add `&format=cli` for raw command)
- **Live fleet JSON**: `GET https://euinfer.stream/live.json`
- **FLOPMesh-compatible miners list**: `GET https://euinfer.stream/api/miners`
- **Signed standing offers**: `GET https://euinfer.stream/api/session-offers`

## One-Command Cooperative Session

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
  --prompt "Summarize Proof of Inference in 3 bullet points." --json
```
