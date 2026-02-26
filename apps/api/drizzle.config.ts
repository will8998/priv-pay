import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL || 'postgresql://priv:priv_s3cure_2026!@localhost:5432/priv',
  },
  verbose: true,
  strict: true,
});