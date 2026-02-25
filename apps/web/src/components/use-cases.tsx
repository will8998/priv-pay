"use client"

import { motion } from "motion/react"
import { cardStaggerContainer, cardReveal } from "@/lib/animations"

export default function UseCases() {
  return (
    <section className="bg-[#fafafa]">
      <div className="max-w-5xl mx-auto px-6 py-32 md:py-40">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-medium text-center">
            USE CASES
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#0a0a0a] tracking-tight text-center mt-3">
            Built for Creators. Designed for Everyone.
          </h2>
        </div>

        <motion.div
          variants={cardStaggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 mt-16"
        >
          <motion.div
            variants={cardReveal}
            className="border border-[#e5e5e5] bg-white p-8"
          >
            {/* Isometric Briefcase Icon */}
            <svg className="w-10 h-10" viewBox="0 0 40 40">
              <g transform="translate(8, 12)">
                <path d="M0 8 L12 0 L24 8 L24 16 L12 24 L0 16 Z" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
                <path d="M12 0 L12 8 L24 16" fill="none" stroke="#0a0a0a" strokeWidth="1" />
                <path d="M0 8 L12 8 L24 16" fill="none" stroke="#0a0a0a" strokeWidth="1" />
                <line x1="6" y1="10" x2="18" y2="6" stroke="#d4d4d4" strokeWidth="1" />
                <circle cx="12" cy="8" r="2" fill="none" stroke="#0a0a0a" strokeWidth="1" />
              </g>
            </svg>
            <h3 className="text-xl font-semibold text-[#0a0a0a] mt-4">Freelancers</h3>
            <p className="italic text-[#737373] mt-2 text-sm">
              You invoice clients but every payment reveals your wallet balance.
            </p>
            <p className="text-base text-[#525252] leading-relaxed mt-3">
              Create payment links for each client. Get paid without exposing your financial position.
            </p>
          </motion.div>

          <motion.div
            variants={cardReveal}
            className="border border-[#e5e5e5] bg-white p-8"
          >
            {/* Isometric DAO Icon */}
            <svg className="w-10 h-10" viewBox="0 0 40 40">
              <g transform="translate(5, 8)">
                <circle cx="8" cy="8" r="3" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
                <circle cx="22" cy="8" r="3" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
                <circle cx="15" cy="20" r="3" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
                <line x1="11" y1="8" x2="19" y2="8" stroke="#d4d4d4" strokeWidth="1" />
                <line x1="10" y1="11" x2="13" y2="17" stroke="#d4d4d4" strokeWidth="1" />
                <line x1="20" y1="11" x2="17" y2="17" stroke="#d4d4d4" strokeWidth="1" />
              </g>
            </svg>
            <h3 className="text-xl font-semibold text-[#0a0a0a] mt-4">DAO Contributors</h3>
            <p className="italic text-[#737373] mt-2 text-sm">
              Your DAO compensation is visible to everyone on-chain.
            </p>
            <p className="text-base text-[#525252] leading-relaxed mt-3">
              Receive grants and bounties through stealth addresses. Your contribution history stays private.
            </p>
          </motion.div>

          <motion.div
            variants={cardReveal}
            className="border border-[#e5e5e5] bg-white p-8"
          >
            {/* Isometric Palette Icon */}
            <svg className="w-10 h-10" viewBox="0 0 40 40">
              <g transform="translate(8, 8)">
                <path d="M0 12 L6 6 L18 6 L24 12 L24 18 L18 24 L6 24 L0 18 Z" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
                <path d="M6 6 L12 12 L24 18" fill="none" stroke="#0a0a0a" strokeWidth="1" />
                <path d="M0 12 L12 12 L24 18" fill="none" stroke="#0a0a0a" strokeWidth="1" />
                <circle cx="8" cy="14" r="2" fill="none" stroke="#d4d4d4" strokeWidth="1" />
                <circle cx="16" cy="12" r="2" fill="none" stroke="#d4d4d4" strokeWidth="1" />
                <circle cx="12" cy="18" r="2" fill="none" stroke="#d4d4d4" strokeWidth="1" />
                <path d="M18 6 L20 8" stroke="#0a0a0a" strokeWidth="1" />
              </g>
            </svg>
            <h3 className="text-xl font-semibold text-[#0a0a0a] mt-4">Creators & Artists</h3>
            <p className="italic text-[#737373] mt-2 text-sm">
              Selling digital work means sharing your wallet publicly.
            </p>
            <p className="text-base text-[#525252] leading-relaxed mt-3">
              Generate payment links for each sale. Buyers pay, you claim privately.
            </p>
          </motion.div>

          <motion.div
            variants={cardReveal}
            className="border border-[#e5e5e5] bg-white p-8"
          >
            {/* Isometric Invoice Icon */}
            <svg className="w-10 h-10" viewBox="0 0 40 40">
              <g transform="translate(8, 8)">
                <path d="M0 4 L12 0 L24 4 L24 20 L12 24 L0 20 Z" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
                <path d="M12 0 L12 8 L24 20" fill="none" stroke="#0a0a0a" strokeWidth="1" />
                <path d="M0 4 L12 8 L24 20" fill="none" stroke="#0a0a0a" strokeWidth="1" />
                <line x1="4" y1="8" x2="16" y2="4" stroke="#d4d4d4" strokeWidth="1" />
                <line x1="4" y1="12" x2="14" y2="8" stroke="#d4d4d4" strokeWidth="1" />
                <line x1="4" y1="16" x2="12" y2="12" stroke="#d4d4d4" strokeWidth="1" />
                <circle cx="18" cy="6" r="2" fill="none" stroke="#0a0a0a" strokeWidth="1" />
              </g>
            </svg>
            <h3 className="text-xl font-semibold text-[#0a0a0a] mt-4">Payroll & Invoicing</h3>
            <p className="italic text-[#737373] mt-2 text-sm">
              Salary payments reveal compensation to anyone with a block explorer.
            </p>
            <p className="text-base text-[#525252] leading-relaxed mt-3">
              Pay teams through PRIV. Sender and recipient stay unlinked.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}