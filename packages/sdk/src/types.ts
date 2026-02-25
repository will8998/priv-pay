import { PublicKey, Transaction } from '@solana/web3.js';

// Re-export relevant types from @priv/common
export type {
  MetaAddress,
  Announcement,
  PaymentEscrow,
  ProtocolConfig,
  PrivError,
  InvalidMetaAddressError,
  PaymentNotFoundError,
  PaymentExpiredError,
  PaymentAlreadyClaimedError,
  InvalidClaimSecretError,
  ProtocolPausedError,
} from '@priv/common';

// Re-export relevant types from @priv/crypto
export type {
  StealthAddressResult,
  MatchedAnnouncement,
} from '@priv/crypto';

/**
 * Wallet adapter interface for signing transactions.
 */
export interface WalletAdapter {
  publicKey: PublicKey;
  signTransaction: (tx: Transaction) => Promise<Transaction>;
}

/**
 * Result of creating a payment link.
 */
export interface CreatePaymentLinkResult {
  paymentUrl: string;
  escrowAddress: PublicKey;
  claimSecret: Uint8Array;
  nonce: bigint;
}

/**
 * Result of claiming a payment.
 */
export interface ClaimPaymentResult {
  txSignature: string;
}

/**
 * Result of refunding a payment.
 */
export interface RefundPaymentResult {
  txSignature: string;
}

/**
 * Result of registering a meta-address.
 */
export interface RegisterMetaAddressResult {
  txSignature: string;
  metaAddress: PublicKey;
}

/**
 * Parameters for creating a payment link.
 */
export interface CreatePaymentLinkParams {
  recipientMetaAddress: string; // "priv:ma:<hex>" encoded
  amount: bigint;
  tokenMint: PublicKey;
  expirySeconds?: number; // default 7 days
}

/**
 * Parameters for claiming a payment.
 */
export interface ClaimPaymentParams {
  escrowAddress: PublicKey;
  claimSecret: Uint8Array;
  claimerTokenAccount?: PublicKey; // auto-derive ATA if not provided
}

/**
 * Parameters for refunding a payment.
 */
export interface RefundPaymentParams {
  escrowAddress: PublicKey;
}

/**
 * Parameters for registering a meta-address.
 */
export interface RegisterMetaAddressParams {
  spendPubkey: Uint8Array;
  viewPubkey: Uint8Array;
  label?: string;
}

/**
 * Parameters for scanning for payments.
 */
export interface ScanForPaymentsParams {
  viewPrivkey: Uint8Array;
  spendPubkey: Uint8Array;
}

/**
 * Parameters for creating a register meta-address instruction.
 */
export interface CreateRegisterMetaAddressIxParams {
  owner: PublicKey;
  spendPubkey: Uint8Array;
  viewPubkey: Uint8Array;
  label?: string;
}

/**
 * Parameters for creating a send to stealth instruction.
 */
export interface CreateSendToStealthIxParams {
  sender: PublicKey;
  senderTokenAccount: PublicKey;
  tokenMint: PublicKey;
  amount: bigint;
  stealthAddress: Uint8Array;
  ephemeralPubkey: Uint8Array;
  encryptedMetadata: Uint8Array;
}

/**
 * Parameters for creating a create payment instruction.
 */
export interface CreateCreatePaymentIxParams {
  creator: PublicKey;
  creatorTokenAccount: PublicKey;
  tokenMint: PublicKey;
  amount: bigint;
  claimHash: Uint8Array;
  recipientSpendPubkey: Uint8Array;
  recipientViewPubkey: Uint8Array;
  expirySeconds: number;
  nonce: bigint;
}

/**
 * Parameters for creating a claim payment instruction.
 */
export interface CreateClaimPaymentIxParams {
  claimer: PublicKey;
  claimerTokenAccount: PublicKey;
  escrowAddress: PublicKey;
  claimSecret: Uint8Array;
  feeRecipientTokenAccount: PublicKey;
}

/**
 * Parameters for creating a refund payment instruction.
 */
export interface CreateRefundPaymentIxParams {
  creator: PublicKey;
  creatorTokenAccount: PublicKey;
  escrowAddress: PublicKey;
}