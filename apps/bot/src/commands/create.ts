import { CommandContext, Context } from 'grammy';
import { loadConfig } from '../config.js';

export async function handleCreate(ctx: CommandContext<Context>) {
  const config = loadConfig();
  const args = ctx.match?.toString().trim().split(' ') || [];
  
  if (args.length < 2) {
    await ctx.reply(
      `❌ **Invalid format**

Usage: \`/create <amount> <token>\`

Examples:
• \`/create 1.5 SOL\`
• \`/create 100 USDC\`
• \`/create 0.1 SOL\`

Please provide both amount and token symbol.`,
      { parse_mode: 'Markdown' }
    );
    return;
  }

  const [amount, token] = args;
  
  // Validate amount is a number
  const numAmount = parseFloat(amount);
  if (isNaN(numAmount) || numAmount <= 0) {
    await ctx.reply(
      `❌ **Invalid amount**

Amount must be a positive number.

Example: \`/create 1.5 SOL\``,
      { parse_mode: 'Markdown' }
    );
    return;
  }

  const createUrl = `${config.payAppUrl}/create?amount=${amount}&token=${token.toUpperCase()}`;
  
  const message = `💰 **Create Payment Link**

**Amount:** ${amount} ${token.toUpperCase()}

To create this payment link, you'll need to connect your wallet and sign a transaction.

🔗 **[Create Payment Link](${createUrl})**

**What happens next:**
1. Connect your Solana wallet
2. Review payment details
3. Sign the transaction
4. Share the generated payment link

**Note:** Payment creation requires wallet signing, which can only be done through the web app for security.`;

  await ctx.reply(message, { 
    parse_mode: 'Markdown',
    link_preview_options: { is_disabled: false }
  });
}