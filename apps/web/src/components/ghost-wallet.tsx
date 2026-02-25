"use client"

import { motion } from "motion/react"
import { fadeUpVariants, slideInLeft } from "@/lib/animations"

export default function GhostWallet() {
  return (
    <section className="bg-white py-24 md:py-32 overflow-hidden" id="features">
      <motion.div 
        className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Left column — Visual Card */}
        <motion.div 
          className="border border-[#e2e8f0] rounded-2xl bg-[#f8fafc] p-6 md:p-8 relative"
          variants={slideInLeft}
        >
          {/* Green shield indicator in top-right */}
          <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-[#ecfdf5] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#059669]">
              <path
                d="m13.854 3.646-7.5 7.5L3.146 7.854l.708-.708L6.5 9.793l6.646-6.647.708.708Z"
                fill="currentColor"
              />
            </svg>
          </div>

          {/* Ghost Address Label */}
          <div className="text-xs uppercase tracking-widest text-[#059669] font-bold mb-4">
            GHOST ADDRESS
          </div>

          {/* Address Display */}
          <div className="flex items-center gap-3 text-sm text-[#6b7280] font-mono py-2 mb-3">
            <span>0x7a3b...</span>
            <span className="inline-block bg-[#111827]/10 rounded h-4 w-16 align-middle mx-1" />
            <span className="inline-block bg-[#111827]/10 rounded h-4 w-12 align-middle mx-1" />
          </div>

          {/* Redacted Data Rows */}
          <div className="space-y-2 mb-6">
            <div className="flex items-center gap-3 text-sm text-[#6b7280] font-mono py-2">
              <span>Balance:</span>
              <span className="inline-block bg-[#111827]/10 rounded-sm h-4 w-32" />
            </div>
            <div className="flex items-center gap-3 text-sm text-[#6b7280] font-mono py-2">
              <span>History:</span>
              <span className="inline-block bg-[#111827]/10 rounded-sm h-4 w-40" />
            </div>
            <div className="flex items-center gap-3 text-sm text-[#6b7280] font-mono py-2">
              <span>Sends to:</span>
              <span className="inline-block bg-[#111827]/10 rounded-sm h-4 w-28" />
            </div>
            <div className="flex items-center gap-3 text-sm text-[#6b7280] font-mono py-2">
              <span>Receives from:</span>
              <span className="inline-block bg-[#111827]/10 rounded-sm h-4 w-36" />
            </div>
          </div>

          {/* Private by Default */}
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#6b7280]">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <line x1="2" y1="2" x2="14" y2="14" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="text-xs text-[#6b7280]">Private by default</span>
          </div>
        </motion.div>

        {/* Right column — Copy */}
        <motion.div variants={fadeUpVariants}>
          <div className="text-xs uppercase tracking-widest text-[#059669] font-bold">
            FEATURE 01
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Ghost Wallet Address
          </h2>
          
          <p className="text-lg text-[#374151] italic mt-3">
            A black hole for incoming capital.
          </p>
          
          <p className="text-base text-[#374151] leading-relaxed mt-4">
            Post one static address publicly. Anyone can send to it. Nobody sees your balance, 
            history, or where the money goes after it hits that address.
          </p>

          <div className="space-y-3 mt-6">
            <div className="flex items-start gap-3 text-sm text-[#374151]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#059669] mt-0.5">
                <path
                  d="m13.854 3.646-7.5 7.5L3.146 7.854l.708-.708L6.5 9.793l6.646-6.647.708.708Z"
                  fill="currentColor"
                />
              </svg>
              <span>Post it on Twitter, your website, anywhere</span>
            </div>
            
            <div className="flex items-start gap-3 text-sm text-[#374151]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#059669] mt-0.5">
                <path
                  d="m13.854 3.646-7.5 7.5L3.146 7.854l.708-.708L6.5 9.793l6.646-6.647.708.708Z"
                  fill="currentColor"
                />
              </svg>
              <span>Every sender gets a unique derived address</span>
            </div>
            
            <div className="flex items-start gap-3 text-sm text-[#374151]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#059669] mt-0.5">
                <path
                  d="m13.854 3.646-7.5 7.5L3.146 7.854l.708-.708L6.5 9.793l6.646-6.647.708.708Z"
                  fill="currentColor"
                />
              </svg>
              <span>Zero linkable transaction history</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}