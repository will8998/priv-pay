import { CommandContext, Context } from 'grammy';

export async function handleHelp(ctx: CommandContext<Context>) {
  const helpMessage = `🤖 **PRIV Bot Commands**

**Available Commands:**
/start - Welcome message and introduction
/help - Show this help message
/create <amount> <token> - Instructions to create a payment link
/claim <payment_url> - Instructions to claim a payment
/balance <wallet_address> - Check SOL balance for an address

**Examples:**
\`/create 1.5 SOL\` - Create a 1.5 SOL payment link
\`/claim https://pay.priv.so/p/abc123\` - Claim a payment
\`/balance 9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM\` - Check balance

**Important Notes:**
• This bot provides information and guidance
• Actual payments require wallet connection via the web app
• Visit https://pay.priv.so for full functionality

**Need Help?**
Visit our documentation or contact support through the web app.`;

  await ctx.reply(helpMessage, { parse_mode: 'Markdown' });
}