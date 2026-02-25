"use client"

import { motion } from "motion/react"
import { fadeUpVariants, cardStaggerContainer, cardReveal } from "@/lib/animations"

export default function Features() {
  return (
    <section className="bg-white">
      <div className="max-w-5xl mx-auto px-6 py-32 md:py-40">
        {/* Section Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-medium">
            CORE FEATURES
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#0a0a0a] mt-3 tracking-tight">
            Confidential Payments, Three Ways
          </h2>
          <p className="text-base text-[#525252] leading-relaxed mt-3">
            Stealth addresses. Payment escrow. Gas relayer.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={cardStaggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {/* Card 1 - Ghost Wallet Address (spans 2 columns on desktop) */}
          <motion.div
            variants={cardReveal}
            className="md:col-span-2 border border-[#e5e5e5] p-8 transition-all duration-300 bg-white"
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              <div className="flex-1">
                {/* Isometric vault cube icon */}
                <div className="mb-6">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                  >
                    <path
                      d="M12 24 L12 32 L24 36 L36 32 L36 24 L24 20 Z"
                      fill="none"
                      stroke="#d4d4d4"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M12 24 L24 20 L36 24 L24 28 Z"
                      fill="#fafafa"
                      stroke="#d4d4d4"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M24 28 L36 24 L36 32 L24 36 Z"
                      fill="#f0f0f0"
                      stroke="#d4d4d4"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="22"
                      cy="26"
                      r="1.5"
                      fill="none"
                      stroke="#0a0a0a"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
                
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-medium">
                  FEATURE 01
                </div>
                <h3 className="text-xl font-semibold text-[#0a0a0a] mt-3">
                  Stealth Addresses
                </h3>
                <p className="text-base text-[#525252] leading-relaxed mt-2 italic">
                  A one-time address for every payment.
                </p>
                <p className="text-base text-[#525252] leading-relaxed mt-3">
                  Share your meta-address publicly. Each sender derives a unique stealth address that only you can detect and claim. No one can link payments to your real wallet.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-1 bg-[#0a0a0a] flex-shrink-0"></div>
                    <span className="text-base text-[#525252]">Post your meta-address anywhere</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-1 bg-[#0a0a0a] flex-shrink-0"></div>
                    <span className="text-base text-[#525252]">Every payment creates a unique address</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-1 bg-[#0a0a0a] flex-shrink-0"></div>
                    <span className="text-base text-[#525252]">Only you can detect and claim funds</span>
                  </div>
                </div>
              </div>

              {/* Mock Address Visual */}
              <div className="lg:w-80 flex-shrink-0">
                <div className="border border-[#e5e5e5] p-6 bg-[#fafafa]">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-medium mb-4">
                    STEALTH ADDRESS
                  </div>
                  <div className="font-mono text-sm text-[#0a0a0a] mb-6 break-all">
                    7Xf9mK2pL4nQ8wR3vB6jH1dY5cT9sA2xF7kL3mP4nQ
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] text-[#737373] uppercase tracking-[0.15em]">Balance</span>
                      <div className="bg-[#d4d4d4] h-3 w-16"></div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] text-[#737373] uppercase tracking-[0.15em]">History</span>
                      <div className="bg-[#d4d4d4] h-3 w-20"></div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] text-[#737373] uppercase tracking-[0.15em]">Sends to</span>
                      <div className="bg-[#d4d4d4] h-3 w-24"></div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] text-[#737373] uppercase tracking-[0.15em]">Receives from</span>
                      <div className="bg-[#d4d4d4] h-3 w-28"></div>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#737373] mt-6 text-center font-medium uppercase tracking-[0.15em]">
                    Private by default
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2 - Payment Links */}
          <motion.div
            variants={cardReveal}
            className="border border-[#e5e5e5] p-8 transition-all duration-300 bg-white"
          >
            {/* Isometric link chain icon */}
            <div className="mb-6">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
              >
                <path
                  d="M14 22 L14 18 C14 14 17 11 21 11 L27 11 C31 11 34 14 34 18 L34 22"
                  fill="none"
                  stroke="#d4d4d4"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M34 26 L34 30 C34 34 31 37 27 37 L21 37 C17 37 14 34 14 30 L14 26"
                  fill="none"
                  stroke="#d4d4d4"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="2"
                  fill="#0a0a0a"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="2"
                  fill="#0a0a0a"
                />
              </svg>
            </div>
            
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-medium">
              FEATURE 02
            </div>
            <h3 className="text-xl font-semibold text-[#0a0a0a] mt-3">
              Payment Links
            </h3>
            <p className="text-base text-[#525252] leading-relaxed mt-2">
              Share a link, get paid privately. Create escrow-backed payment links anyone can claim. Funds locked on-chain until recipient claims with a secret.
            </p>

            <div className="mt-6">
              <div className="text-2xl font-semibold text-[#0a0a0a] mb-4">0.25%</div>

              <div className="flex flex-wrap gap-2 mb-4">
                <div className="border border-[#e5e5e5] px-3 py-1.5 text-sm text-[#525252]">
                  Escrow-Backed
                </div>
                <div className="border border-[#e5e5e5] px-3 py-1.5 text-sm text-[#525252]">
                  Non-Custodial
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#059669] rounded-full"></div>
                <span className="text-sm text-[#525252]">Active</span>
              </div>
            </div>
          </motion.div>

          {/* Card 3 - Gas Relayer */}
          <motion.div
            variants={cardReveal}
            className="border border-[#e5e5e5] p-8 transition-all duration-300 bg-white"
          >
            {/* Isometric fuel/gas icon */}
            <div className="mb-6">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
              >
                <path
                  d="M12 36 L12 16 L36 16 L36 36 L12 36 Z"
                  fill="none"
                  stroke="#d4d4d4"
                  strokeWidth="1.5"
                />
                <path
                  d="M16 20 L32 20"
                  stroke="#d4d4d4"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M16 24 L28 24"
                  stroke="#d4d4d4"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle
                  cx="20"
                  cy="30"
                  r="2"
                  fill="#0a0a0a"
                />
                <path
                  d="M36 20 L40 16 L40 32 L36 28"
                  fill="none"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            
            <h3 className="text-xl font-semibold text-[#0a0a0a] mt-4">
              Gas Relayer
            </h3>
            <p className="text-base text-[#525252] leading-relaxed mt-2">
              Recipients don't need SOL to claim payments. Our relayer sponsors the transaction, preventing gas-funding from revealing identity.
            </p>
          </motion.div>

          {/* Stat Tiles Grid */}
          <motion.div
            variants={cardReveal}
            className="md:col-span-2 grid grid-cols-2 gap-6"
          >
            <div className="border border-[#e5e5e5] p-6 text-center transition-all duration-300 bg-white">
              <div className="text-2xl font-semibold text-[#0a0a0a]">{"< 1s"}</div>
              <div className="text-sm text-[#737373] mt-1">Settlement</div>
            </div>

            <div className="border border-[#e5e5e5] p-6 text-center transition-all duration-300 bg-white">
              <div className="text-2xl font-semibold text-[#0a0a0a]">$0.001</div>
              <div className="text-sm text-[#737373] mt-1">Per Transaction</div>
            </div>

            <div className="border border-[#e5e5e5] p-6 text-center transition-all duration-300 bg-white">
              <div className="text-2xl font-semibold text-[#059669]">100%</div>
              <div className="text-sm text-[#737373] mt-1">Confidential</div>
            </div>

            <div className="border border-[#e5e5e5] p-6 text-center transition-all duration-300 bg-white">
              1
              Chain — Solana
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}