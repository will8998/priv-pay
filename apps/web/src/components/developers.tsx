"use client"

import { motion } from "motion/react"
import { slideInLeft, slideInRight } from "@/lib/animations"

export default function Developers() {
  return (
    <section className="bg-white">
      <div className="max-w-5xl mx-auto px-6 py-32 md:py-40">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* LEFT COLUMN */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-medium">
              DEVELOPERS
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0a0a0a] tracking-tight mt-3">
              Programmable Privacy
            </h2>
            <p className="text-base text-[#525252] leading-relaxed mt-3">
              Integrate confidential payments into any Solana app with the @priv/sdk.
            </p>
            
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-1 h-1 bg-[#0a0a0a] flex-shrink-0 mt-2"></div>
                <span className="text-[#525252]">TypeScript SDK</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1 h-1 bg-[#0a0a0a] flex-shrink-0 mt-2"></div>
                <span className="text-[#525252]">Anchor programs on Solana</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1 h-1 bg-[#0a0a0a] flex-shrink-0 mt-2"></div>
                <span className="text-[#525252]">REST API for indexing</span>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <a href="#" className="text-[#0a0a0a] font-semibold text-sm underline hover:no-underline transition-all">
                View SDK on GitHub →
              </a>
              <a href="#" className="text-[#0a0a0a] font-semibold text-sm underline hover:no-underline transition-all">
API Reference →
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-[#0a0a0a] border border-[#262626] overflow-hidden"
          >
            {/* Header bar */}
            <div className="bg-[#262626] px-4 py-3 flex gap-4 border-b border-[#525252]">
              <span className="text-white text-sm font-medium">TypeScript</span>
            </div>
            
            {/* Code block */}
            <div className="p-6">
              <pre className="font-mono text-sm leading-relaxed">
                <code>
                  <span className="text-[#737373]">// Create a confidential payment link</span>
                  {"\n"}
                  <span className="text-[#c084fc]">import</span> <span className="text-[#9ca3af]">{'{'}</span> <span className="text-[#93c5fd]">PrivClient</span> <span className="text-[#9ca3af]">{'}'}</span> <span className="text-[#c084fc]">from</span> <span className="text-[#34d399]">'@priv/sdk'</span><span className="text-[#9ca3af]">;</span>
                  {"\n\n"}
                  <span className="text-[#c084fc]">const</span> <span className="text-[#93c5fd]">client</span> <span className="text-[#9ca3af]">=</span> <span className="text-[#c084fc]">new</span> <span className="text-[#93c5fd]">PrivClient</span><span className="text-[#9ca3af]">(</span><span className="text-[#9ca3af]">{'{'}</span>
                  {"\n"}
                  {'  '}<span className="text-[#93c5fd]">connection</span><span className="text-[#9ca3af]">,</span>
                  {"\n"}
                  {'  '}<span className="text-[#93c5fd]">wallet</span><span className="text-[#9ca3af]">,</span>
                  {"\n"}
                  <span className="text-[#9ca3af]">{'}'}</span><span className="text-[#9ca3af]">)</span><span className="text-[#9ca3af]">;</span>
                  {"\n\n"}
                  <span className="text-[#c084fc]">const</span> <span className="text-[#9ca3af]">{'{'}</span> <span className="text-[#93c5fd]">link</span><span className="text-[#9ca3af]">,</span> <span className="text-[#93c5fd]">escrow</span> <span className="text-[#9ca3af]">{'}'}</span> <span className="text-[#9ca3af]">=</span> <span className="text-[#c084fc]">await</span> <span className="text-[#93c5fd]">client</span><span className="text-[#9ca3af]">.</span><span className="text-[#93c5fd]">createPaymentLink</span><span className="text-[#9ca3af]">(</span><span className="text-[#9ca3af]">{'{'}</span>
                  {"\n"}
                  {'  '}<span className="text-[#93c5fd]">amount</span><span className="text-[#9ca3af]">:</span> <span className="text-white">1000_000_000</span><span className="text-[#9ca3af]">,</span>
                  {"\n"}
                  {'  '}<span className="text-[#93c5fd]">tokenMint</span><span className="text-[#9ca3af]">:</span> <span className="text-[#93c5fd]">USDC_MINT</span><span className="text-[#9ca3af]">,</span>
                  {"\n"}
                  <span className="text-[#9ca3af]">{'}'}</span><span className="text-[#9ca3af]">)</span><span className="text-[#9ca3af]">;</span>
                  {"\n\n"}
                  <span className="text-[#737373]">// Share `link` — recipient claims privately</span>
                </code>
              </pre>
            </div>

            {/* Footer */}
            <div className="px-6 pb-4 border-t border-[#262626]">
              <p className="text-xs text-[#737373] tracking-[0.1em]">
                BUILT ON SOLANA
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}