import { CommandContext, Context } from 'grammy';

export async function handleStart(ctx: CommandContext<Context>) {
  const welcomeMessage = `🔒 **Welcome to PRIV Bot!**

PRIV enables private payments on Solana using stealth addresses and payment links.

**What you can do:**
• Create payment links (redirects to web app)
• Claim payments (redirects to web app)  
• Check wallet balances
• Get help and information

**Key Features:**
🕵️ **Stealth Addresses** - Recipients stay private
💸 **Payment Links** - Send crypto via shareable URLs
⚡ **Solana Native** - Fast, low-cost transactions
🔐 **Self-Custodial** - You control your keys

Type /help to see all available commands.

Ready to make private payments? Visit https://pay.priv.so to get started!`;

  await ctx.reply(welcomeMessage, { parse_mode: 'Markdown' });
}