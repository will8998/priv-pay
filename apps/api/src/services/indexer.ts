import { Connection, PublicKey } from '@solana/web3.js';
import { sha256 } from '@noble/hashes/sha256';
import { GHOST_REGISTRY_PROGRAM_ID, PAYMENT_ESCROW_PROGRAM_ID } from '@priv/common';
import {
  deserializeAnnouncement,
  deserializePaymentEscrow,
  deserializeMetaAddress,
  DeserializedAnnouncement,
  DeserializedEscrow,
  DeserializedMetaAddress,
} from './deserializer.js';

export class AccountIndexer {
  private announcements: Map<string, DeserializedAnnouncement> = new Map();
  private escrows: Map<string, DeserializedEscrow> = new Map();
  private metaAddresses: Map<string, DeserializedMetaAddress> = new Map();
  private intervalId?: ReturnType<typeof setInterval>;

  constructor(
    private connection: Connection,
    private intervalMs: number
  ) {}

  start(): void {
    console.log(`Starting account indexer with ${this.intervalMs}ms interval`);
    this.refresh().catch(console.error);
    this.intervalId = setInterval(() => {
      this.refresh().catch(console.error);
    }, this.intervalMs);
  }

  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
      console.log('Account indexer stopped');
    }
  }

  private async refresh(): Promise<void> {
    try {
      console.log('Refreshing account data...');
      
      // Fetch all program accounts in parallel
      const [ghostAccounts, escrowAccounts] = await Promise.all([
        this.connection.getProgramAccounts(GHOST_REGISTRY_PROGRAM_ID),
        this.connection.getProgramAccounts(PAYMENT_ESCROW_PROGRAM_ID),
      ]);

      // Process ghost registry accounts (announcements and meta addresses)
      for (const account of ghostAccounts) {
        try {
          const data = Buffer.from(account.account.data);
          if (data.length < 8) continue;

          // Check discriminator to determine account type
          const discriminator = data.subarray(0, 8);
          const discriminatorHex = discriminator.toString('hex');

          // Try to deserialize as announcement first
          if (this.isAnnouncementDiscriminator(discriminatorHex)) {
            const announcement = deserializeAnnouncement(data);
            this.announcements.set(announcement.stealthAddress, announcement);
          } else if (this.isMetaAddressDiscriminator(discriminatorHex)) {
            const metaAddress = deserializeMetaAddress(data);
            this.metaAddresses.set(metaAddress.owner, metaAddress);
          }
        } catch (error) {
          console.warn(`Failed to deserialize ghost registry account ${account.pubkey.toBase58()}:`, error);
        }
      }

      // Process escrow accounts
      for (const account of escrowAccounts) {
        try {
          const data = Buffer.from(account.account.data);
          if (data.length < 8) continue;

          const escrow = deserializePaymentEscrow(data);
          this.escrows.set(account.pubkey.toBase58(), escrow);
        } catch (error) {
          console.warn(`Failed to deserialize escrow account ${account.pubkey.toBase58()}:`, error);
        }
      }

      console.log(`Indexed ${this.announcements.size} announcements, ${this.escrows.size} escrows, ${this.metaAddresses.size} meta addresses`);
    } catch (error) {
      console.error('Failed to refresh account data:', error);
    }
  }

  private isAnnouncementDiscriminator(hex: string): boolean {
    // Anchor discriminator: SHA256("account:Announcement")[0..8]
    const expected = Buffer.from(sha256('account:Announcement').slice(0, 8)).toString('hex');
    return hex === expected;
  }

  private isMetaAddressDiscriminator(hex: string): boolean {
    // Anchor discriminator: SHA256("account:MetaAddress")[0..8]
    const expected = Buffer.from(sha256('account:MetaAddress').slice(0, 8)).toString('hex');
    return hex === expected;
  }

  getAnnouncements(): DeserializedAnnouncement[] {
    return Array.from(this.announcements.values());
  }

  getAnnouncementByStealthAddress(stealthAddress: string): DeserializedAnnouncement | undefined {
    return this.announcements.get(stealthAddress);
  }

  getEscrow(address: string): DeserializedEscrow | undefined {
    return this.escrows.get(address);
  }

  getEscrowsByCreator(creator: string): DeserializedEscrow[] {
    return Array.from(this.escrows.values()).filter(escrow => escrow.creator === creator);
  }

  getMetaAddress(owner: string): DeserializedMetaAddress | undefined {
    return this.metaAddresses.get(owner);
  }
}