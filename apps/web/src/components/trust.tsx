"use client"

import { motion } from "motion/react"
import { fadeUpVariants, cardStaggerContainer, cardReveal } from "@/lib/animations"

export default function Trust() {
  return (
    <section className="bg-white">
      <div className="max-w-5xl mx-auto px-6 py-32 md:py-40">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-medium text-center">
            TRUST
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#0a0a0a] tracking-tight text-center mt-3">
            Confidentiality by Default. Transparency by Choice.
          </h2>
          <p className="text-base text-[#525252] leading-relaxed text-center mt-3 max-w-2xl mx-auto">
            You hold the keys to your own transparency. Share proof when you choose to.
          </p>
        </motion.div>

        {/* Isometric Trust Elements Illustration */}
        <div className="flex justify-center mt-12 mb-16">
          <svg width="400" height="200" viewBox="0 0 400 200" className="">
            {/* Key Element */}
            <g transform="translate(50, 80)">
              {/* Isometric key */}
              <path d="M10 20 L30 0 L50 20 L50 30 L30 50 L10 30 Z" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
              <path d="M30 0 L30 20 L50 30" fill="none" stroke="#0a0a0a" strokeWidth="1" />
              <path d="M10 20 L30 20 L50 30" fill="none" stroke="#0a0a0a" strokeWidth="1" />
              <circle cx="35" cy="25" r="4" fill="none" stroke="#0a0a0a" strokeWidth="1" />
              <line x1="45" y1="20" x2="55" y2="20" stroke="#0a0a0a" strokeWidth="1.5" />
              <line x1="50" y1="17" x2="50" y2="23" stroke="#0a0a0a" strokeWidth="1" />
              <line x1="53" y1="19" x2="53" y2="21" stroke="#0a0a0a" strokeWidth="1" />
              
              {/* Annotation */}
              <line x1="30" y1="-10" x2="30" y2="-25" stroke="#d4d4d4" strokeWidth="1" />
              <text x="30" y="-30" className="fill-[#737373] text-[11px] font-medium tracking-[0.15em]" textAnchor="middle">SELF-CUSTODY</text>
            </g>

            {/* Shield Element */}
            <g transform="translate(170, 60)">
              {/* Isometric shield */}
              <path d="M20 10 L40 0 L60 10 L60 40 L40 60 L20 40 Z" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
              <path d="M40 0 L40 20 L60 40" fill="none" stroke="#0a0a0a" strokeWidth="1" />
              <path d="M20 10 L40 20 L60 40" fill="none" stroke="#0a0a0a" strokeWidth="1" />
              {/* Checkmark inside shield */}
              <path d="M32 25 L38 30 L48 18" fill="none" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" />
              
              {/* Annotation */}
              <line x1="40" y1="-10" x2="40" y2="-25" stroke="#d4d4d4" strokeWidth="1" />
              <text x="40" y="-30" className="fill-[#737373] text-[11px] font-medium tracking-[0.15em]" textAnchor="middle">OPEN SOURCE</text>
            </g>

            {/* Document Element */}
            <g transform="translate(290, 80)">
              {/* Isometric document */}
              <path d="M10 10 L30 0 L50 10 L50 40 L30 50 L10 40 Z" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
              <path d="M30 0 L30 20 L50 40" fill="none" stroke="#0a0a0a" strokeWidth="1" />
              <path d="M10 10 L30 20 L50 40" fill="none" stroke="#0a0a0a" strokeWidth="1" />
              {/* Document lines */}
              <line x1="18" y1="20" x2="38" y2="10" stroke="#d4d4d4" strokeWidth="1" />
              <line x1="18" y1="25" x2="35" y2="17" stroke="#d4d4d4" strokeWidth="1" />
              <line x1="18" y1="30" x2="32" y2="24" stroke="#d4d4d4" strokeWidth="1" />
              
              {/* Annotation */}
              <line x1="30" y1="-10" x2="30" y2="-25" stroke="#d4d4d4" strokeWidth="1" />
              <text x="30" y="-30" className="fill-[#737373] text-[11px] font-medium tracking-[0.15em]" textAnchor="middle">VERIFIABLE</text>
            </g>

            {/* Connection lines */}
            <line x1="80" y1="100" x2="170" y2="100" stroke="#d4d4d4" strokeWidth="1" strokeDasharray="3,2" />
            <line x1="230" y1="100" x2="290" y2="100" stroke="#d4d4d4" strokeWidth="1" strokeDasharray="3,2" />
          </svg>
        </div>

        <motion.div
          variants={cardStaggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mt-12"
        >
          <motion.div
            variants={cardReveal}
            className="border border-[#e5e5e5] p-8 bg-white"
          >
            <svg 
              className="w-10 h-10 stroke-[#0a0a0a]" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={1}
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-.81-.56-.994-1.028L12 14.25l-2.727-2.727C8.665 10.815 8.216 10.5 7.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V6.75A1.5 1.5 0 0 1 3 5.25h4.5c.716 0 1.165.315 1.773 1.023L12 9l2.727-2.727C15.335 5.565 15.784 5.25 16.5 5.25h3.75Z M2.25 12l8.954-8.955a1.126 1.126 0 0 1 1.591 0L21.75 12M4.5 19.5v-15h15v15a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5Z" 
              />
            </svg>
            <h3 className="text-xl font-semibold text-[#0a0a0a] mt-4">Self-Custodial</h3>
            <p className="text-base text-[#525252] leading-relaxed mt-2">
              Your keys, your funds. PRIV never holds or controls your tokens. All escrow operations are governed by on-chain smart contracts.
            </p>
          </motion.div>

          <motion.div
            variants={cardReveal}
            className="border border-[#e5e5e5] p-8 bg-white"
          >
            <svg 
              className="w-10 h-10 stroke-[#0a0a0a]" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={1}
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" 
              />
            </svg>
            <h3 className="text-xl font-semibold text-[#0a0a0a] mt-4">Open Source</h3>
            <p className="text-base text-[#525252] leading-relaxed mt-2">
              Every line of code is public on GitHub. The Anchor programs, SDK, and client apps are all verifiable.
            </p>
          </motion.div>

          <motion.div
            variants={cardReveal}
            className="border border-[#e5e5e5] p-8 bg-white"
          >
            <svg 
              className="w-10 h-10 stroke-[#0a0a0a]" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={1}
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" 
              />
            </svg>
            <h3 className="text-xl font-semibold text-[#0a0a0a] mt-4">Verifiable</h3>
            <p className="text-base text-[#525252] leading-relaxed mt-2">
              On-chain escrow with deterministic PDAs. Claim verification uses SHA-256 hash matching. No trusted third party.
            </p>
          </motion.div>
        </motion.div>

        <div className="text-center mt-12">
          <p className="text-[11px] uppercase tracking-[0.15em] text-[#737373]">
            Open Source · Self-Custodial · Verifiable on Solana
          </p>
        </div>
      </div>
    </section>
  )
}