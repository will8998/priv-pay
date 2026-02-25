import { CommandContext, Context } from 'grammy';
import { loadConfig } from '../config.js';

export async function handleClaim(ctx: CommandContext<Context>) {
  const config = loadConfig();
  const paymentUrl = ctx.match?.toString().trim();
  
  if (!paymentUrl) {
    await ctx.reply(
      `❌ **Missing payment URL**

Usage: \`/claim <payment_url>\`

Example:
\`/claim https://pay.priv.so/p/abc123def456\`

Please provide the complete payment link you want to claim.`,
      { parse_mode: 'Markdown' }
    );
    return;
  }

  // Basic URL validation
  if (!paymentUrl.startsWith('http')) {
    await ctx.reply(
      `❌ **Invalid URL format**

Please provide a complete URL starting with http:// or https://

Example:
\`/claim https://pay.priv.so/p/abc123def456\``,
      { parse_mode: 'Markdown' }
    );
    return;
  }

  // Extract payment ID if it's a PRIV URL
  let paymentId = '';
  let isPrivUrl = false;
  
  try {
    const url = new URL(paymentUrl);
    if (url.hostname.includes('priv.so') && url.pathname.startsWith('/p/')) {
      paymentId = url.pathname.replace('/p/', '');
      isPrivUrl = true;
    }
  } catch (error) {
    // Invalid URL, but we'll still provide instructions
  }

  const message = `🎯 **Claim Payment**

${isPrivUrl ? `**Payment ID:** \`${paymentId}\`` : `**Payment URL:** ${paymentUrl}`}

To claim this payment, you'll need to connect your wallet and sign a transaction.

🔗 **[Claim Payment](${paymentUrl})**

**What happens next:**
1. Connect your Solana wallet
2. Review payment details
3. Generate or provide claim secret
4. Sign the claim transaction
5. Receive tokens in your wallet

**Note:** Payment claiming requires wallet signing, which can only be done through the web app for security.

**Troubleshooting:**
• Make sure the payment hasn't expired
• Verify you have the correct claim secret
• Ensure your wallet has enough SOL for transaction fees`;

  await ctx.reply(message, { 
    parse_mode: 'Markdown',
    link_preview_options: { is_disabled: false }
  });
}