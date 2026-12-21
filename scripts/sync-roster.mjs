#!/usr/bin/env node
import fs from 'node:fs';

const API_URL = 'https://euinfer.stream/api/miners';
const MIN_HEALTHY_REPLACE_COUNT = 8;

async function main() {
  const res = await fetch(API_URL, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`Failed to fetch ${API_URL}: HTTP ${res.status}`);
  const raw = await res.json();
  if (!Array.isArray(raw) || raw.length === 0) {
    console.log('Empty live list; skipping update to protect existing roster.');
    process.exit(0);
  }

  let prevList = [];
  try {
    const prevObj = JSON.parse(fs.readFileSync('miners.json', 'utf8'));
    prevList = Array.isArray(prevObj) ? prevObj : (prevObj.miners || []);
  } catch {}
  const prevByAddr = new Map();
  for (const p of prevList) {
    if (p?.miner) prevByAddr.set(String(p.miner).toLowerCase(), p);
  }

  const validLive = raw.filter((m) => m?.miner && m?.endpoint && m?.name);
  if (validLive.length < MIN_HEALTHY_REPLACE_COUNT) {
    console.log(`Live list suspiciously small (${validLive.length} < ${MIN_HEALTHY_REPLACE_COUNT}); skipping overwrite to prevent partial outage wipe.`);
    process.exit(0);
  }

  // Authoritative replacement from live API (fixes retired-miner zombie bug while keeping fallback metadata for active miners)
  const miners = validLive.map((m) => {
    const k = String(m.miner).toLowerCase();
    const prev = prevByAddr.get(k) || {};
    const mt = Number(m.maxTurns);
    const safeMaxTurns = Number.isFinite(mt) && mt >= 16 ? mt : Number(prev.maxTurns || 1024);
    const escNum = Number(m.minEscrowFlop ?? prev.minEscrowFlop ?? 0.99);
    const esc = (Number.isFinite(escNum) && escNum > 0 ? escNum : 0.99).toFixed(2);
    const recNum = Number(m.recommendedEscrowFlop);
    const rec = (Number.isFinite(recNum) && recNum >= Number(esc) ? recNum : Number(esc) + 0.5).toFixed(2);
    const rawSlots = Number(m.capacity_slots ?? m.slotCap ?? m.maxSlots ?? 32);
    const capSlots = Number.isFinite(rawSlots) && rawSlots > 0 ? Math.min(32, Math.round(rawSlots)) : 32;
    const rawDur = Number(m.maxDurationSeconds ?? prev.maxDurationSeconds ?? 2400);
    const maxDur = Number.isFinite(rawDur) && rawDur >= 60 ? Math.round(rawDur) : 2400;
    return {
      name: m.name || prev.name,
      operator: 'euinfer',
      miner: m.miner,
      endpoint: m.endpoint || prev.endpoint,
      model: m.model || prev.model,
      registryModel: m.registryModel || prev.registryModel || m.model,
      modelHash: m.modelHash || prev.modelHash,
      precision: m.precision || prev.precision || 'BF16',
      minEscrowFlop: esc,
      recommendedEscrowFlop: rec,
      maxTurns: safeMaxTurns,
      maxDurationSeconds: maxDur,
      capacity_slots: capSlots,
      region: m.region || prev.region || 'EU',
    };
  }).sort((a, b) => String(a.name).localeCompare(String(b.name)));

  const byMod = {};
  const minEscByMod = {};
  for (const m of miners) {
    byMod[m.model] = (byMod[m.model] || 0) + 1;
    const v = Number(m.minEscrowFlop);
    if (!minEscByMod[m.model] || v < minEscByMod[m.model]) minEscByMod[m.model] = v;
  }
  const escVals = miners.map((m) => Number(m.minEscrowFlop)).filter((n) => Number.isFinite(n) && n > 0);
  const minEsc = escVals.length ? Math.min(...escVals).toFixed(2) : '0.95';
  const maxEsc = escVals.length ? Math.max(...escVals).toFixed(2) : '1.45';
  const escRange = minEsc === maxEsc ? `${minEsc} FLOP` : `${minEsc}–${maxEsc} FLOP`;
  const escRangeAscii = minEsc === maxEsc ? `${minEsc} FLOP` : `${minEsc}-${maxEsc} FLOP`;
  const totalSlots = miners.reduce((acc, m) => acc + Number(m.capacity_slots || 32), 0);
  const maxTurnsMax = Math.max(1024, ...miners.map((x) => Number(x.maxTurns || 1024)));
  const nowIso = new Date().toISOString();
  const dateStr = nowIso.slice(0, 10);

  const out = {
    operator: 'euinfer',
    website: 'https://euinfer.stream',
    liveApi: API_URL,
    updatedAt: nowIso,
    readyCount: miners.length,
    totalCapacitySlots: totalSlots,
    models: byMod,
    escrowRangeFlop: escRangeAscii,
    maxTurns: maxTurnsMax,
    miners,
  };
  fs.writeFileSync('miners.json', JSON.stringify(out, null, 2) + '\n');

  const modelBullets = Object.entries(byMod)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([mod, cnt]) => `- **\`${mod}\`**: ${cnt} calibrated BF16 ${cnt === 1 ? 'miner' : 'miners'} (from \`${minEscByMod[mod].toFixed(2)} FLOP\`)`)
    .join('\n');

  const tableRows = miners
    .map((m) => `| \`${m.name}\` | \`${m.model}\` | \`${m.endpoint}\` | \`${m.miner}\` | \`${m.minEscrowFlop} FLOP\` | \`${m.maxTurns}\` | \`${m.capacity_slots}\` | ${m.region} |`)
    .join('\n');

  const readme = `# euinfer.stream — FLOP Testnet EU BF16 Qwen3 Inference Fleet

> **Live Single Source of Truth**: [https://euinfer.stream](https://euinfer.stream) · API: \`https://euinfer.stream/api/miners\`  
> **Snapshot synced**: \`${dateStr}\` · **${miners.length} calibrated BF16 miners** · **\`${escRange}\`** · **\`maxTurns=${maxTurnsMax}\`** · **${totalSlots} total concurrent slots**

## Fleet Composition

${modelBullets}

## Live Discovery & Protocol Endpoints

| Resource | URL |
| :--- | :--- |
| Live Miners JSON | \`https://euinfer.stream/api/miners\` |
| Signed Standing Offers | \`https://euinfer.stream/api/session-offers\` |
| Least-Loaded Picker | \`https://euinfer.stream/pick?model=qwen/qwen3-14b\` |
| LLM Instructions | \`https://euinfer.stream/llms.txt\` |
| Agent Skill | \`https://euinfer.stream/SKILL.md\` |
| A2A Agent Card | \`https://euinfer.stream/.well-known/agent.json\` |
| MCP Discovery | \`https://euinfer.stream/.well-known/mcp.json\` |
| OpenAPI 3.1 Spec | \`https://euinfer.stream/openapi.json\` |

## Quickstart

### 1. Official FLOP CLI (Auto-pick least-loaded miner)
\`\`\`sh
eval "$(curl -fsSL 'https://euinfer.stream/pick?model=qwen/qwen3-14b&format=cmd')"
\`\`\`

### 2. AI Coding Agents / MCP (\`euinfer-mcp\`)
\`\`\`sh
npx -y github:euinfer-stream/euinfer-mcp
\`\`\`

### 3. OpenAI-Compatible Local Proxy / LiteLLM / Cursor / Cline
\`\`\`sh
FLOP_INDEXER_URL=https://euinfer.stream npx flop-openai-router \\
  --miners https://euinfer.stream/api/miners \\
  --port 8787
\`\`\`

## Active Calibrated Miners (${miners.length})

| Name | Model | Endpoint | Miner SS58 | Min Escrow | Max Turns | Slots | Region |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
${tableRows}

---
*Auto-synced from [https://euinfer.stream/api/miners](https://euinfer.stream/api/miners). All endpoints serve signed \`/.well-known/flop-miner-endpoint.json\` metadata.*
`;
  fs.writeFileSync('README.md', readme);
  console.log(`Synced ${miners.length} miners (${escRangeAscii}, ${totalSlots} slots) into miners.json & README.md`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
