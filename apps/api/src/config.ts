export interface ApiConfig {
  solanaRpcUrl: string;
  port: number;
  indexIntervalMs: number;
}

export function loadConfig(): ApiConfig {
  return {
    solanaRpcUrl: process.env.SOLANA_RPC_URL || 'https://api.devnet.solana.com',
    port: parseInt(process.env.PORT || '3002', 10),
    indexIntervalMs: parseInt(process.env.INDEX_INTERVAL || '10000', 10),
  };
}