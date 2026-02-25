import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { serve } from '@hono/node-server';
import { Connection } from '@solana/web3.js';

import { loadConfig } from './config.js';
import { AccountIndexer } from './services/indexer.js';
import healthRoutes from './routes/health.js';
import announcementRoutes, { setIndexer as setAnnouncementIndexer } from './routes/announcements.js';
import escrowRoutes, { setIndexer as setEscrowIndexer } from './routes/escrows.js';
import metaRoutes, { setIndexer as setMetaIndexer } from './routes/meta.js';

const app = new Hono();

// Middleware
app.use('*', logger());
app.use('*', cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Root endpoint
app.get('/', (c) => c.json({ name: 'priv-api', version: '0.1.0' }));

// Routes
app.route('/', healthRoutes);
app.route('/', announcementRoutes);
app.route('/', escrowRoutes);
app.route('/', metaRoutes);

// Start server
async function startServer() {
  const config = loadConfig();
  
  console.log('Starting PRIV API server...');
  console.log(`Port: ${config.port}`);
  console.log(`Solana RPC: ${config.solanaRpcUrl}`);
  console.log(`Index interval: ${config.indexIntervalMs}ms`);

  // Initialize Solana connection
  const connection = new Connection(config.solanaRpcUrl, 'confirmed');

  // Initialize and start indexer
  const indexer = new AccountIndexer(connection, config.indexIntervalMs);
  
  // Set indexer for all route handlers
  setAnnouncementIndexer(indexer);
  setEscrowIndexer(indexer);
  setMetaIndexer(indexer);

  // Start indexing
  indexer.start();

  // Graceful shutdown
  process.on('SIGINT', () => {
    console.log('\nShutting down gracefully...');
    indexer.stop();
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.log('\nShutting down gracefully...');
    indexer.stop();
    process.exit(0);
  });

  // Start HTTP server
  console.log(`Server starting on port ${config.port}`);
  serve({
    fetch: app.fetch,
    port: config.port,
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

export default app;
