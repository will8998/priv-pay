# PRIV 7-Feature Build Plan

## Overview
Build 7 major features to transform PRIV from a basic send/receive payment app into a full confidential payment suite on Solana.

## User Decisions
- Build all 7 features (1-4 and 7 first, then 5 & 6)
- Telegram bot: Non-custodial (deep links to web app, no custodial wallets)
- Widget: Both iframe bridge + React component
- Don't modify existing payment-escrow Anchor program

## WAVE 1 — Parallel (5 agents, no shared files)

### Task 1A: Contacts / Address Book → `visual-engineering` agent
- New route: `/contacts` page
- New component: `ContactsManager.tsx`
- localStorage key: `priv_contacts` → `[{ id, name, metaAddress, createdAt }]`
- CRUD: Add contact (name + meta-address), edit, delete, search/filter
- "Pay" button on each contact → navigates to `/create?contact={id}` with meta-address pre-filled
- Copy meta-address button
- Import/export contacts as JSON
- Files touched: `apps/pay/src/app/contacts/page.tsx`, `apps/pay/src/components/ContactsManager.tsx`
- NO shared file conflicts with other features
- Acceptance: `pnpm --filter @priv/pay build` passes with /contacts route. Can add, edit, delete, search contacts. "Pay" button navigates to /create with pre-filled data.

### Task 1B: Payment History Dashboard → `visual-engineering` agent
- New route: `/history` page
- New component: `PaymentHistory.tsx`
- Data sources: (1) Query existing API `GET /api/escrows/creator/:pubkey` for sent payments, (2) localStorage `priv_invoices` for received invoices, (3) localStorage `priv_transactions` for claim history
- Views: All transactions, Sent, Received tabs
- Each row: amount, status (pending/claimed/expired/refunded), date, tx signature link to Solana Explorer
- Empty state for new users
- Auto-refresh when wallet changes
- Files touched: `apps/pay/src/app/history/page.tsx`, `apps/pay/src/components/PaymentHistory.tsx`
- NO shared file conflicts
- Acceptance: Build passes with /history route. Shows sent payments from API. Shows received invoices from localStorage. Tabs filter correctly.

### Task 1C: Batch Payments / Payroll → `visual-engineering` agent
- New route: `/batch` page
- New component: `BatchPaymentForm.tsx`
- CSV upload: parse CSV with columns `amount,note` (meta-addresses auto-generated per payment)
- Manual entry: add/remove rows dynamically
- Preview table before sending
- Sequential transaction execution: 2 escrows per tx, progress bar showing X/N complete
- Error handling: if tx N fails, show which succeeded and which failed, allow retry
- Uses existing `createCreatePaymentIx` from SDK
- Each payment generates its own stealth address + claim link
- Results table: payment # → claim link → tx signature → status
- Files touched: `apps/pay/src/app/batch/page.tsx`, `apps/pay/src/components/BatchPaymentForm.tsx`
- NO shared file conflicts
- Acceptance: Build passes with /batch route. CSV upload parses correctly. Sequential tx execution creates N escrows. Progress bar shows completion. Failed tx shows error state.

### Task 1D: Telegram Bot Enhancement → `unspecified-high` agent
- Non-custodial model: bot generates payment links, user opens in web app
- New commands:
  - `/send <amount>` → generates a stealth payment link (same as web /create flow) → returns claim URL
  - `/request <amount>` → generates invoice link (same as web /request flow) → returns pay URL
  - `/status <payment_url>` → queries API for escrow status
  - `/history` → queries API for user's escrows (needs wallet address registration)
  - `/register <wallet_address>` → stores Telegram user ID → wallet address mapping
- Inline queries: type `@privbot 100 USDC` in any chat → generates payment link
- Storage: JSON file or SQLite for user registrations (Telegram ID → wallet address)
- Files touched: `apps/bot/src/commands/send.ts`, `register.ts`, `status.ts`, `history.ts`, `apps/bot/src/index.ts`
- NO shared file conflicts with pay app agents
- Acceptance: `pnpm --filter @priv/bot build` passes. `/send 100` generates valid claim URL. `/request 100` generates valid pay URL. `/register` stores wallet address.

### Task 1E: Developer API + Widget → `unspecified-high` agent
- **API Routes** (extend existing Hono API):
  - `POST /api/payments/create` → accepts { amount, tokenMint?, expirySeconds? }, returns { paymentId, claimUrl, escrowAddress }
  - `POST /api/payments/status` → accepts { escrowAddress }, returns escrow state
  - `GET /api/payments/:id` → get payment by ID
  - API key auth middleware: `X-API-Key` header, keys stored in env/config
  - Rate limiting per API key
- **@priv/widget package** (new package in packages/widget/):
  - `<PrivPayButton amount={100} token="USDC" onSuccess={fn} />` — React component
  - `usePrivPay()` — headless hook for custom UIs
  - Iframe bridge: `createPrivPayment({ amount, token })` → opens iframe → postMessage for completion
  - `<script src="https://pay.priv.so/widget.js">` for non-React sites
- Files touched: `apps/api/src/routes/payments.ts`, `apps/api/src/middleware/auth.ts`, `packages/widget/*` (new package)
- NO shared file conflicts with pay app agents
- Acceptance: `pnpm --filter @priv/widget build` passes. React component renders payment button. iframe bridge opens hosted UI. API endpoints return valid responses with auth.

### WAVE 1 SHARED FILE UPDATE (after all Wave 1 agents complete)
- Update `Header.tsx`: Add nav links for BATCH, HISTORY, CONTACTS
- Update `page.tsx` (homepage): Add CTA cards for all new features, remove "Coming Soon" badges
- Update `apps/pay/next.config.ts` if widget package needs transpiling

## WAVE 2 — Sequential (after Wave 1 verified)

### Task 2A: Conditional Escrow (Milestones) → `deep` agent
- NEW Anchor program: `programs/conditional-escrow/`
- Account: `MilestoneEscrow` = creator, token_mint, total_amount, milestones: [{ amount, description_hash, released: bool }], recipient_spend_pubkey, recipient_view_pubkey, claim_hash, expiry, bump
- Instructions:
  - `create_milestone_escrow` — creator deposits full amount, defines milestones
  - `release_milestone` — creator approves milestone N, transfers milestone amount to recipient
  - `claim_milestone` — recipient claims released milestone funds
  - `refund_milestone_escrow` — creator refunds unreleased milestones after expiry
- New SDK methods in `@priv/sdk`: `createMilestoneEscrow()`, `releaseMilestone()`, `claimMilestone()`
- New pay app pages: `/escrow/create`, `/escrow/:id` (view/manage milestones)
- Deploy to devnet
- Acceptance: `anchor build` succeeds. `anchor test` passes. SDK methods work. Pay app pages render.

### Task 2B: Multi-sig Approval Flows → `deep` agent
- Extend conditional-escrow OR new `multi-sig-escrow` program
- Account: `MultiSigEscrow` = creator, token_mint, amount, approvers: [Pubkey; N], required_approvals: u8, current_approvals: u8, approval_bitmap: u64, claim_hash, expiry, bump
- Instructions:
  - `create_multisig_escrow` — creator deposits, sets N approvers and M required
  - `approve_release` — approver M signs approval
  - `execute_release` — once M approvals met, transfers to recipient
  - `refund_multisig_escrow` — creator refunds after expiry
- New SDK methods: `createMultiSigEscrow()`, `approveRelease()`, `executeRelease()`
- New pay app pages: `/multisig/create`, `/multisig/:id` (view approvals)
- Deploy to devnet
- Acceptance: `anchor build` succeeds. `anchor test` passes. SDK methods work. Pay app pages render.

## Technical Constraints
- Max tx size: 1232 bytes, max 2-3 create_payment instructions per tx
- Design system: White bg (#FFFFFF), #0a0a0a text, #e5e5e5 borders, #059669 green, no rounded corners, no shadows, no gradients
- Fonts: DM Sans (body) + JetBrains Mono (mono) via next/font/google
- CTA buttons: #0a0a0a bg, white text
- USDC is default token (mint: 4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU)
- Build: `next build --webpack` (Turbopack doesn't support Buffer polyfill)
- Custom Phantom wallet provider (direct API, not @solana/wallet-adapter-react)
- Use "Confidential" not "Private" in product copy
- Existing payment-escrow program MUST NOT be modified
