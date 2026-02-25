"use client"

import { motion } from "motion/react"
import { fadeUpVariants, cardStaggerContainer, cardReveal } from "@/lib/animations"

export default function Chains() {
  return (
    <section className="bg-white">
      <div className="max-w-5xl mx-auto px-6 py-32 md:py-40">
        {/* Section Header */}
        <motion.div 
          className="text-center"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-medium">
            INFRASTRUCTURE
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#0a0a0a] tracking-tight mt-3">
            Built on Solana
          </h2>
          <p className="text-base text-[#525252] leading-relaxed mt-3 max-w-2xl mx-auto">
            The fastest, cheapest blockchain for confidential payments.
          </p>
        </motion.div>

        {/* Single Solana Node Illustration */}
        <div className="flex justify-center mt-12 mb-16">
          <svg width="240" height="160" viewBox="0 0 240 160" className="">
            {/* Central Solana Node */}
            <g transform="translate(100, 60)">
              {/* Isometric cube - main node */}
              <path d="M0 40 L40 20 L80 40 L80 80 L40 100 L0 80 Z" fill="none" stroke="#0a0a0a" strokeWidth="2" />
              <path d="M40 20 L40 60 L80 80" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
              <path d="M0 40 L40 60 L80 80" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
              
              {/* Node faces */}
              <path d="M0 40 L0 80 L40 100 L40 60 Z" fill="#fafafa" stroke="#0a0a0a" strokeWidth="1.5" />
              <path d="M40 60 L80 40 L80 80 L40 100 Z" fill="#e5e5e5" stroke="#0a0a0a" strokeWidth="1.5" />
              <path d="M0 40 L40 20 L80 40 L40 60 Z" fill="#f0f0f0" stroke="#0a0a0a" strokeWidth="1.5" />
              
              {/* Solana symbol/logo hint */}
              <circle cx="40" cy="50" r="8" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
              <path d="M35 50 L45 50 M40 45 L40 55" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" />
            </g>
            
            {/* Technical annotation */}
            <text x="120" y="40" className="fill-[#737373] text-[11px] tracking-[0.15em]" textAnchor="middle">SOLANA NETWORK</text>
            <text x="120" y="140" className="fill-[#737373] text-[11px] tracking-[0.15em]" textAnchor="middle">HIGH-PERFORMANCE BLOCKCHAIN</text>
          </svg>
        </div>

        {/* Solana Benefits */}
        <motion.div
          className="grid md:grid-cols-3 gap-6"
          variants={cardStaggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Benefit 1 - Speed */}
          <motion.div 
            className="border border-[#e5e5e5] p-8 transition-all duration-300 bg-white"
            variants={cardReveal}
          >
            <h3 className="text-xl font-semibold text-[#0a0a0a] mb-4">
              Sub-Second Settlement
            </h3>
            <p className="text-base text-[#525252] leading-relaxed">
              Solana's 400ms slot time means payments confirm almost instantly.
            </p>
          </motion.div>

          {/* Benefit 2 - Cost */}
          <motion.div 
            className="border border-[#e5e5e5] p-8 transition-all duration-300 bg-white"
            variants={cardReveal}
          >
            <h3 className="text-xl font-semibold text-[#0a0a0a] mb-4">
              Negligible Fees
            </h3>
            <p className="text-base text-[#525252] leading-relaxed">
              Transaction costs under $0.001. Privacy shouldn't be expensive.
            </p>
          </motion.div>

          {/* Benefit 3 - Token Standard */}
          <motion.div 
            className="border border-[#e5e5e5] p-8 transition-all duration-300 bg-white"
            variants={cardReveal}
          >
            <h3 className="text-xl font-semibold text-[#0a0a0a] mb-4">
              Token-2022 Ready
            </h3>
            <p className="text-base text-[#525252] leading-relaxed">
              Built for Solana's next-gen token standard with native confidential transfer support.
            </p>
          </motion.div>
        </motion.div>

        {/* Technical Highlight Bar */}
        <div className="border border-[#e5e5e5] p-6 mt-12 text-center bg-[#fafafa]">
          <p className="text-base text-[#0a0a0a] font-medium">
            Private payments at the speed and cost of Solana. No compromises.
          </p>
        </div>
      </div>
    </section>
  )
}