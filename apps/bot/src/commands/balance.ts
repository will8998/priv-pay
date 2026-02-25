import { CommandContext, Context } from 'grammy';
import { Connection, PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { loadConfig } from '../config.js';

export async function handleBalance(ctx: CommandContext<Context>) {
  const config = loadConfig();
  const walletAddress = ctx.match?.toString().trim();
  
  if (!walletAddress) {
    await ctx.reply(
      `❌ **Missing wallet address**

Usage: \`/balance <wallet_address>\`

Example:
\`/balance 9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM\`

Please provide a valid Solana wallet address.`,
      { parse_mode: 'Markdown' }
    );
    return;
  }

  // Validate wallet address format
  let publicKey: PublicKey;
  try {
    publicKey = new PublicKey(walletAddress);
  } catch (error) {
    await ctx.reply(
      `❌ **Invalid wallet address**

The provided address is not a valid Solana public key.

Example of valid address:
\`9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM\`

Please check the address and try again.`,
      { parse_mode: 'Markdown' }
    );
    return;
  }

  // Show loading message
  const loadingMessage = await ctx.reply('🔍 Checking balance...');

  try {
    const connection = new Connection(config.solanaRpcUrl, 'confirmed');
    const balance = await connection.getBalance(publicKey);
    const solBalance = balance / LAMPORTS_PER_SOL;

    // Delete loading message and send result
    await ctx.api.deleteMessage(ctx.chat.id, loadingMessage.message_id);

    const message = `💰 **Wallet Balance**

**Address:** \`${walletAddress}\`
**SOL Balance:** ${solBalance.toFixed(6)} SOL
**Lamports:** ${balance.toLocaleString()}

**Network:** ${config.solanaRpcUrl.includes('devnet') ? 'Devnet' : config.solanaRpcUrl.includes('testnet') ? 'Testnet' : 'Mainnet'}

${solBalance === 0 ? '⚠️ This wallet has no SOL balance.' : solBalance < 0.001 ? '⚠️ Low balance - may not be enough for transaction fees.' : '✅ Sufficient balance for transactions.'}`;

    await ctx.reply(message, { parse_mode: 'Markdown' });

  } catch (error) {
    // Delete loading message
    await ctx.api.deleteMessage(ctx.chat.id, loadingMessage.message_id);

    console.error('Error fetching balance:', error);
    
    await ctx.reply(
      `❌ **Error fetching balance**

Unable to retrieve balance for this address. This could be due to:
• Network connectivity issues
• Invalid address format
• RPC endpoint temporarily unavailable

Please try again later or verify the address is correct.`,
      { parse_mode: 'Markdown' }
    );
  }
}