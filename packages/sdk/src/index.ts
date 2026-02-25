// PRIV SDK - TypeScript client for interacting with PRIV protocol

export const SDK_VERSION = '0.1.0';

// Main client class
export { PrivClient } from './client.js';

// PDA derivation helpers
export {
  findMetaAddress,
  findAnnouncement,
  findEscrow,
  findEscrowVault,
  findConfig,
} from './pda.js';

// Transaction instruction builders
export {
  createRegisterMetaAddressIx,
  createSendToStealthIx,
  createCreatePaymentIx,
  createClaimPaymentIx,
  createRefundPaymentIx,
} from './instructions.js';

// Types and interfaces
export type {
  // SDK-specific types
  WalletAdapter,
  CreatePaymentLinkResult,
  ClaimPaymentResult,
  RefundPaymentResult,
  RegisterMetaAddressResult,
  CreatePaymentLinkParams,
  ClaimPaymentParams,
  RefundPaymentParams,
  RegisterMetaAddressParams,
  ScanForPaymentsParams,
  CreateRegisterMetaAddressIxParams,
  CreateSendToStealthIxParams,
  CreateCreatePaymentIxParams,
  CreateClaimPaymentIxParams,
  CreateRefundPaymentIxParams,
  // Re-exported from @priv/common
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
  // Re-exported from @priv/crypto
  StealthAddressResult,
  MatchedAnnouncement,
} from './types.js';
