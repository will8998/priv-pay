import { PublicKey } from '@solana/web3.js';
import { GHOST_REGISTRY_PROGRAM_ID, PAYMENT_ESCROW_PROGRAM_ID, SEEDS } from '@priv/common';

/**
 * Derives the meta-address PDA for a given owner.
 * Seeds: ["meta", owner.toBytes()]
 */
export function findMetaAddress(owner: PublicKey): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [SEEDS.META_ADDRESS, owner.toBytes()],
    GHOST_REGISTRY_PROGRAM_ID
  );
}

/**
 * Derives the announcement PDA for a given stealth address.
 * Seeds: ["announce", stealthAddress]
 */
export function findAnnouncement(stealthAddress: Uint8Array): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [SEEDS.ANNOUNCEMENT, stealthAddress],
    GHOST_REGISTRY_PROGRAM_ID
  );
}

/**
 * Derives the payment escrow PDA for a given creator and nonce.
 * Seeds: ["escrow", creator.toBytes(), nonce.to_le_bytes()]
 */
export function findEscrow(creator: PublicKey, nonce: bigint): [PublicKey, number] {
  const nonceBytes = Buffer.from(new BigUint64Array([nonce]).buffer);
  return PublicKey.findProgramAddressSync(
    [SEEDS.ESCROW, creator.toBytes(), nonceBytes],
    PAYMENT_ESCROW_PROGRAM_ID
  );
}

/**
 * Derives the escrow vault PDA for a given escrow account.
 * Seeds: ["vault", escrow.toBytes()]
 */
export function findEscrowVault(escrow: PublicKey): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [SEEDS.ESCROW_VAULT, escrow.toBytes()],
    PAYMENT_ESCROW_PROGRAM_ID
  );
}

/**
 * Derives the protocol config PDA.
 * Seeds: ["config"]
 */
export function findConfig(): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [SEEDS.CONFIG],
    PAYMENT_ESCROW_PROGRAM_ID
  );
}