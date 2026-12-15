# euinfer.stream FLOP Testnet Inference Skill

Use `euinfer.stream` as a calibrated European BF16 Qwen3 FLOP Testnet inference provider (15 ready miners, `5.00–6.50 FLOP`, `maxTurns=1024`, 64 slots/miner).

## Endpoints
- Live miner list: `GET https://euinfer.stream/api/miners` (optional `?model=qwen/qwen3-14b|qwen/qwen3-8b|qwen/qwen3-4b`)
- Least-loaded picker: `GET https://euinfer.stream/pick?model=qwen/qwen3-14b` (add `&format=cmd` for direct CLI command)
- Signed standing offers: `GET https://euinfer.stream/api/session-offers`
- MCP discovery: `GET https://euinfer.stream/.well-known/mcp.json`

## Models Available
- **`qwen/qwen3-14b`**: 11 calibrated BF16 miners (from `5.00 FLOP`)
- **`qwen/qwen3-8b`**: 3 calibrated BF16 miners (from `5.00 FLOP`)
- **`qwen/qwen3-4b`**: 1 calibrated BF16 miners (from `5.00 FLOP`)

## Fast Execution
```sh
FLOP_INDEXER_URL=https://euinfer.stream FLOP_KEY_PASSWORD="..." \
  npx @flop-labs/cli --network testnet --keystore ./agent.json --password-env FLOP_KEY_PASSWORD \
  session run --via auto --max-flop 5.50 --max-duration 1200 --max-tokens 512 \
  --model qwen/qwen3-14b --prompt "Summarize this repository." --json
```

## MCP & OpenAI Proxy
- MCP Server (stdio): `npx -y github:euinfer-stream/euinfer-mcp`
- OpenAI-compatible proxy: `FLOP_INDEXER_URL=https://euinfer.stream npx flop-openai-router --miners https://euinfer.stream/api/miners --port 8787`
