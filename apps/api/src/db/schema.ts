import { pgTable, text, timestamp, numeric, boolean, integer, jsonb, uuid, varchar, bigint, index } from 'drizzle-orm/pg-core';

// Users table - tracks wallet addresses and basic stats
export const users = pgTable('users', {
  walletAddress: text('wallet_address').primaryKey(),
  firstSeen: timestamp('first_seen').defaultNow().notNull(),
  lastSeen: timestamp('last_seen').defaultNow().notNull(),
  totalPayments: integer('total_payments').default(0).notNull(),
  totalVolume: numeric('total_volume', { precision: 20, scale: 6 }).default('0').notNull(),
});

// API Keys table - stores hashed API keys for authentication
export const apiKeys = pgTable('api_keys', {
  id: uuid('id').primaryKey().defaultRandom(),
  walletAddress: text('wallet_address').notNull().references(() => users.walletAddress),
  keyHash: text('key_hash').notNull().unique(),
  keyPrefix: text('key_prefix').notNull(), // e.g. "priv_sk_...3f8a"
  name: text('name').default('Default').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  lastUsed: timestamp('last_used'),
  isActive: boolean('is_active').default(true).notNull(),
}, (table) => ({
  walletAddressIdx: index('api_keys_wallet_address_idx').on(table.walletAddress),
}));

// Payments table - stores payment link data
export const payments = pgTable('payments', {
  id: uuid('id').primaryKey().defaultRandom(),
  paymentId: text('payment_id').unique().notNull(),
  creatorWallet: text('creator_wallet'),
  amount: numeric('amount', { precision: 20, scale: 6 }).notNull(),
  tokenMint: text('token_mint').notNull(),
  claimHash: text('claim_hash').notNull(),
  metaAddress: text('meta_address').notNull(),
  escrowAddress: text('escrow_address'),
  status: text('status').default('pending').notNull(), // pending/claimed/expired/refunded
  createdAt: timestamp('created_at').defaultNow().notNull(),
  claimedAt: timestamp('claimed_at'),
  expiresAt: timestamp('expires_at').notNull(),
  txSignature: text('tx_signature'),
}, (table) => ({
  creatorWalletIdx: index('payments_creator_wallet_idx').on(table.creatorWallet),
  statusIdx: index('payments_status_idx').on(table.status),
}));

// Invoices table - stores invoice data
export const invoices = pgTable('invoices', {
  id: uuid('id').primaryKey().defaultRandom(),
  invoiceId: text('invoice_id').unique().notNull(),
  creatorWallet: text('creator_wallet').notNull(),
  amount: numeric('amount', { precision: 20, scale: 6 }).notNull(),
  tokenMint: text('token_mint').notNull(),
  claimSecretHash: text('claim_secret_hash'),
  metaAddress: text('meta_address'),
  status: text('status').default('pending').notNull(), // pending/paid/expired
  createdAt: timestamp('created_at').defaultNow().notNull(),
  paidAt: timestamp('paid_at'),
  expiresAt: timestamp('expires_at'),
  txSignature: text('tx_signature'),
}, (table) => ({
  creatorWalletIdx: index('invoices_creator_wallet_idx').on(table.creatorWallet),
}));

// Transactions table - stores transaction history
export const transactions = pgTable('transactions', {
  id: uuid('id').primaryKey().defaultRandom(),
  walletAddress: text('wallet_address').notNull(),
  type: text('type').notNull(), // sent/received/escrow_created
  amount: numeric('amount', { precision: 20, scale: 6 }).notNull(),
  tokenMint: text('token_mint').notNull(),
  txSignature: text('tx_signature'),
  escrowAddress: text('escrow_address'),
  status: text('status').default('completed').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  metadata: jsonb('metadata'),
}, (table) => ({
  walletAddressIdx: index('transactions_wallet_address_idx').on(table.walletAddress),
}));

// Contacts table - stores user contacts (per wallet)
export const contacts = pgTable('contacts', {
  id: uuid('id').primaryKey().defaultRandom(),
  walletAddress: text('wallet_address').notNull(),
  contactName: text('contact_name').notNull(),
  contactAddress: text('contact_address').notNull(), // meta address
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  walletAddressIdx: index('contacts_wallet_address_idx').on(table.walletAddress),
}));

// Escrows cache table - caches escrow data from indexer
export const escrowsCache = pgTable('escrows_cache', {
  address: text('address').primaryKey(),
  creator: text('creator').notNull(),
  tokenMint: text('token_mint').notNull(),
  amount: text('amount').notNull(),
  claimHash: text('claim_hash').notNull(),
  recipientSpendPubkey: text('recipient_spend_pubkey'),
  recipientViewPubkey: text('recipient_view_pubkey'),
  expiry: bigint('expiry', { mode: 'number' }),
  claimed: boolean('claimed').default(false).notNull(),
  refunded: boolean('refunded').default(false).notNull(),
  feeBps: integer('fee_bps'),
  bump: integer('bump'),
  createdAt: bigint('created_at', { mode: 'number' }),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  creatorIdx: index('escrows_cache_creator_idx').on(table.creator),
}));

// Announcements cache table - caches announcement data from indexer
export const announcementsCache = pgTable('announcements_cache', {
  stealthAddress: text('stealth_address').primaryKey(),
  ephemeralPubkey: text('ephemeral_pubkey').notNull(),
  tokenMint: text('token_mint').notNull(),
  encryptedMetadata: text('encrypted_metadata'),
  timestamp: bigint('timestamp', { mode: 'number' }),
  bump: integer('bump'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Meta addresses cache table - caches meta address data from indexer
export const metaAddressesCache = pgTable('meta_addresses_cache', {
  owner: text('owner').primaryKey(),
  spendPubkey: text('spend_pubkey').notNull(),
  viewPubkey: text('view_pubkey').notNull(),
  label: text('label'),
  bump: integer('bump'),
  createdAt: bigint('created_at', { mode: 'number' }),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ═══════════════════════════════════════════════════════════
// POINTS & REWARDS SYSTEM
// ═══════════════════════════════════════════════════════════

// Point ledger - immutable event log (source of truth)
// Every point change is recorded as an event, never edited
export const pointLedger = pgTable('point_ledger', {
  id: uuid('id').primaryKey().defaultRandom(),
  walletAddress: text('wallet_address').notNull().references(() => users.walletAddress),
  eventType: text('event_type').notNull(), // PAYMENT_SENT, PAYMENT_RECEIVED, INVOICE_CREATED, INVOICE_PAID, ESCROW_CREATED, REFERRAL_SIGNUP, REFERRAL_WELCOME, REFERRAL_COMMISSION, STREAK_BONUS, ADMIN_ADJUSTMENT, WEEKLY_DROP
  points: numeric('points', { precision: 20, scale: 6 }).notNull(), // can be negative for deductions
  metadata: jsonb('metadata'), // { tx_signature, payment_id, reason, multiplier, referrer_wallet, etc. }
  referenceId: text('reference_id'), // idempotency key (e.g., tx signature) to prevent double-counting
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  walletAddressIdx: index('point_ledger_wallet_address_idx').on(table.walletAddress),
  eventTypeIdx: index('point_ledger_event_type_idx').on(table.eventType),
  createdAtIdx: index('point_ledger_created_at_idx').on(table.createdAt),
  referenceIdIdx: index('point_ledger_reference_id_idx').on(table.referenceId),
}));

// Point balances - cached running totals (derived from ledger)
export const pointBalances = pgTable('point_balances', {
  walletAddress: text('wallet_address').primaryKey().references(() => users.walletAddress),
  totalPoints: numeric('total_points', { precision: 20, scale: 6 }).default('0').notNull(),
  weeklyPoints: numeric('weekly_points', { precision: 20, scale: 6 }).default('0').notNull(),
  rank: integer('rank'),
  tier: text('tier').default('operative').notNull(), // phantom, shadow, ghost, agent, operative
  streakWeeks: integer('streak_weeks').default(0).notNull(),
  lastActiveWeek: text('last_active_week'), // ISO week string e.g. '2026-W09'
  flagged: boolean('flagged').default(false).notNull(), // admin can flag suspicious accounts
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  totalPointsIdx: index('point_balances_total_points_idx').on(table.totalPoints),
  rankIdx: index('point_balances_rank_idx').on(table.rank),
}));

// Points config - admin-configurable settings
export const pointsConfig = pgTable('points_config', {
  key: text('key').primaryKey(), // e.g. 'global_multiplier', 'send_rate', 'receive_rate', 'min_qualifying_amount'
  value: text('value').notNull(),
  description: text('description'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  updatedBy: text('updated_by'), // admin identifier
});

// ═══════════════════════════════════════════════════════════
// REFERRAL SYSTEM
// ═══════════════════════════════════════════════════════════

// Referral codes - one code per wallet
export const referralCodes = pgTable('referral_codes', {
  code: text('code').primaryKey(), // e.g. 'PRIV-7xKp'
  walletAddress: text('wallet_address').notNull().unique().references(() => users.walletAddress),
  isCustom: boolean('is_custom').default(false).notNull(), // vanity code flag
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  walletAddressIdx: index('referral_codes_wallet_address_idx').on(table.walletAddress),
}));

// Referrals - referrer to referee mappings
export const referrals = pgTable('referrals', {
  id: uuid('id').primaryKey().defaultRandom(),
  referrerWallet: text('referrer_wallet').notNull().references(() => users.walletAddress),
  refereeWallet: text('referee_wallet').notNull().unique().references(() => users.walletAddress),
  referralCode: text('referral_code').notNull().references(() => referralCodes.code),
  status: text('status').default('pending').notNull(), // pending (signed up but no tx) / activated (first qualifying tx) / expired
  activatedAt: timestamp('activated_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  referrerWalletIdx: index('referrals_referrer_wallet_idx').on(table.referrerWallet),
  refereeWalletIdx: index('referrals_referee_wallet_idx').on(table.refereeWallet),
  statusIdx: index('referrals_status_idx').on(table.status),
}));