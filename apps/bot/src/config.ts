export interface BotConfig {
  botToken: string;      // TELEGRAM_BOT_TOKEN env var
  solanaRpcUrl: string;  // SOLANA_RPC_URL, default devnet
  payAppUrl: string;     // PAY_APP_URL, default "https://pay.priv.so"
}

export function loadConfig(): BotConfig {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  if (!botToken) {
    throw new Error('TELEGRAM_BOT_TOKEN environment variable is required');
  }

  const solanaRpcUrl = process.env.SOLANA_RPC_URL || 'https://api.devnet.solana.com';
  const payAppUrl = process.env.PAY_APP_URL || 'https://pay.priv.so';

  return {
    botToken,
    solanaRpcUrl,
    payAppUrl,
  };
}