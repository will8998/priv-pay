"use client"

import { motion } from "motion/react"
import { fadeUpVariants, slideInRight } from "@/lib/animations"

export default function PrivateVault() {
  return (
    <section className="bg-[#f8fafc] py-24 md:py-32 overflow-hidden">
      <motion.div 
        className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Left Column - Copy */}
        <motion.div variants={fadeUpVariants}>
          <div className="text-xs uppercase tracking-widest text-[#059669] font-bold">
            FEATURE 02
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Private-Yield Vault
          </h2>
          <p className="text-lg text-[#374151] italic mt-3">
            A private bank account that pays you to stay anonymous.
          </p>
          <p className="text-base text-[#374151] leading-relaxed mt-4">
            Keep your stables in PRIV. They earn 5–10% APY via blue-chip DeFi protocols like Aave and Morpho, but your balance remains completely invisible.
          </p>
          <div className="space-y-3 mt-6">
            <div className="flex items-start gap-3 text-sm text-[#374151]">
              <svg className="w-4 h-4 text-[#059669] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Deposit stablecoins (USDC, USDT, DAI)</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-[#374151]">
              <svg className="w-4 h-4 text-[#059669] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Earn yield privately — balance never exposed</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-[#374151]">
              <svg className="w-4 h-4 text-[#059669] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Withdraw anytime — no lock-ups</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Visual Card */}
        <motion.div 
          className="border border-[#e2e8f0] rounded-2xl bg-white p-6 md:p-8"
          variants={slideInRight}
        >
          <div className="text-xs uppercase tracking-widest text-[#059669] font-bold mb-6">
            PRIV VAULT
          </div>

          {/* Balance Section */}
          <div>
            <div className="text-xs text-[#6b7280] uppercase tracking-wider font-medium">
              YOUR BALANCE
            </div>
            <div className="bg-[#111827]/10 rounded h-8 w-48 mt-1"></div>
          </div>

          <div className="border-b border-[#f1f5f9] my-6"></div>

          {/* APY Section */}
          <div>
            <div className="text-xs text-[#6b7280] uppercase tracking-wider">
              APY
            </div>
            <div className="text-4xl font-bold text-[#059669] mt-1">
              5–10%
            </div>
          </div>

          <div className="border-b border-[#f1f5f9] my-6"></div>

          {/* Powered By Section */}
          <div>
            <div className="text-xs text-[#6b7280] uppercase tracking-wider mb-3">
              Powered by
            </div>
            <div className="flex gap-3">
              <div className="inline-flex items-center gap-2 border border-[#e2e8f0] rounded-lg px-3 py-1.5 text-sm text-[#374151] font-medium">
                Aave
              </div>
              <div className="inline-flex items-center gap-2 border border-[#e2e8f0] rounded-lg px-3 py-1.5 text-sm text-[#374151] font-medium">
                Morpho
              </div>
            </div>
          </div>

          {/* Status Indicator */}
          <div className="flex items-center gap-2 mt-6 text-sm text-[#059669] font-medium">
            <div className="w-2 h-2 rounded-full bg-[#059669]"></div>
            <span>Earning</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}