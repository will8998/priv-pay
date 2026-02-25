import { Bot } from 'grammy';
import { loadConfig } from './config.js';
import { handleStart } from './commands/start.js';
import { handleHelp } from './commands/help.js';
import { handleCreate } from './commands/create.js';
import { handleClaim } from './commands/claim.js';
import { handleBalance } from './commands/balance.js';

export const BOT_VERSION = '0.1.0';

async function main() {
  try {
    const config = loadConfig();
    const bot = new Bot(config.botToken);

    // Register command handlers
    bot.command('start', handleStart);
    bot.command('help', handleHelp);
    bot.command('create', handleCreate);
    bot.command('claim', handleClaim);
    bot.command('balance', handleBalance);

    // Handle unknown commands
    bot.on('message:text', async (ctx) => {
      const text = ctx.message.text;
      if (text.startsWith('/')) {
        await ctx.reply(
          `❓ Unknown command: \`${text}\`\n\nType /help to see available commands.`,
          { parse_mode: 'Markdown' }
        );
      }
    });

    // Error handling
    bot.catch((err) => {
      console.error('Bot error:', err);
    });

    // Start the bot
    console.log('🤖 PRIV Bot starting...');
    console.log(`📡 Solana RPC: ${config.solanaRpcUrl}`);
    console.log(`🌐 Pay App URL: ${config.payAppUrl}`);
    
    await bot.start();
    console.log('✅ PRIV Bot is running!');
    
  } catch (error) {
    console.error('Failed to start bot:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.once('SIGINT', () => {
  console.log('\n🛑 PRIV Bot shutting down...');
  process.exit(0);
});

process.once('SIGTERM', () => {
  console.log('\n🛑 PRIV Bot shutting down...');
  process.exit(0);
});

// Start the bot
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
