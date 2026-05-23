GLOBAL GO Backend

Setup
- Node 18+
- SQLite (bundled)
- Optional: Hardhat node for on-chain anchoring (otherwise disabled automatically)

Install
- npm install

Run
- npm run dev

Environment (.env)
- PORT=4000
- JWT_SECRET=change-me
- ENCRYPTION_KEY=32-char-secret
- (Optional) HARDHAT_RPC=http://127.0.0.1:8545
- (Optional) PRIVATE_KEY=0xabc...
- (Optional) REGISTRY_ADDRESS=0xRegistryDeployedAddress

Notes
- If REGISTRY_ADDRESS is not set or chain is unreachable, on-chain anchoring is a no-op and the API still works.
- Database file: globalgo.db in project root.
- Health endpoints: /health and /health/chain
