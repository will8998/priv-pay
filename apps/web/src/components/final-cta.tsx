"use client"

import { motion } from "motion/react"
import { fadeUpVariants } from "@/lib/animations"

export default function FinalCta() {
  return (
    <section className="bg-white py-32 md:py-40 relative">
      <motion.div
        className="max-w-3xl mx-auto px-6 text-center relative"
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <h2 className="text-4xl md:text-5xl font-semibold text-[#0a0a0a] tracking-tight">
          Start Receiving Confidential Payments
        </h2>

        <p className="text-base text-[#525252] leading-relaxed mt-4 max-w-xl mx-auto">
          Create your first payment link in under sixty seconds. No registration required. Just connect your wallet.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <a
            href="#"
            className="inline-flex items-center bg-[#059669] text-white px-8 py-4 text-lg font-semibold hover:bg-[#065f46] transition-colors border border-[#059669] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
          >
            Create a Payment Link
            <svg
              className="ml-2 w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
          <a
            href="#"
            className="inline-flex items-center text-[#525252] border border-[#e5e5e5] px-8 py-4 text-lg font-medium hover:bg-[#fafafa] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#525252]"
          >
            Talk to Us on Telegram
          </a>
        </div>

        <p className="text-[11px] text-[#737373] mt-8 tracking-[0.1em] uppercase">
          Open Source · Self-Custodial · Built on Solana ·{" "}
          <a href="#" className="underline hover:text-[#0a0a0a] transition-colors">
            Read the Docs
          </a>
        </p>
      </motion.div>
    </section>
  )
}
