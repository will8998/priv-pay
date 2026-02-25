"use client"

import { motion } from "motion/react"
import { staggerContainer, staggerItem } from "@/lib/animations"

export default function Hero() {
  return (
    <section className="pt-32 md:pt-40 pb-32 md:pb-40 bg-white">
      <motion.div
        className="max-w-5xl mx-auto px-6 text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Main Headline */}
        <motion.div variants={staggerItem}>
          <h1
            className="text-3xl md:text-4xl font-semibold tracking-tight text-[#0a0a0a] text-balance"
          >
            Get Paid in Crypto Without Sharing Your Wallet
          </h1>
        </motion.div>

        {/* Subheadline */}
        <motion.div variants={staggerItem}>
          <p className="text-base text-[#525252] leading-relaxed max-w-2xl mx-auto mt-6">
            Create confidential payment links on Solana. Receiver identity hidden. Amounts protected. No wallet exposure.
          </p>
        </motion.div>

        {/* Isometric Payment Link Illustration */}
        <motion.div variants={staggerItem} className="mt-12 mb-12">
          <div className="max-w-lg mx-auto relative">
            {/* Central Isometric Vault */}
            <div className="flex justify-center">
              <svg
                width="320"
                height="280"
                viewBox="0 0 320 280"
                fill="none"
                className=""
              >
                {/* Envelope Main Body */}
                <path
                  d="M80 140 L80 180 L160 200 L240 180 L240 140 L160 120 Z"
                  fill="none"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                />
                
                {/* Envelope Front Face */}
                <path
                  d="M80 140 L80 180 L160 160 L160 120 Z"
                  fill="#fafafa"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                />
                
                {/* Envelope Top Face */}
                <path
                  d="M80 140 L160 120 L240 140 L160 160 Z"
                  fill="#f0f0f0"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                />
                
                {/* Envelope Right Face */}
                <path
                  d="M160 160 L240 140 L240 180 L160 200 Z"
                  fill="#e5e5e5"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                />
                
                {/* Envelope Flap */}
                <path
                  d="M80 140 L160 100 L240 140 L160 120 Z"
                  fill="none"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                />
                
                {/* Link Symbol */}
                <path
                  d="M125 150 L135 150 M130 145 L130 155"
                  stroke="#0a0a0a"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                
                {/* Shield overlay */}
                <path
                  d="M190 120 L200 115 L210 120 L210 135 C210 142 200 148 200 148 S190 142 190 135 Z"
                  fill="#fafafa"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                />
                <path
                  d="M196 130 L198 132 L204 126"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                
                {/* Annotation Lines */}
                <line
                  x1="40"
                  y1="60"
                  x2="90"
                  y2="115"
                  stroke="#d4d4d4"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
                <line
                  x1="260"
                  y1="80"
                  x2="220"
                  y2="130"
                  stroke="#d4d4d4"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
                <line
                  x1="60"
                  y1="220"
                  x2="100"
                  y2="170"
                  stroke="#d4d4d4"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
                <line
                  x1="280"
                  y1="180"
                  x2="230"
                  y2="150"
                  stroke="#d4d4d4"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />

                {/* Annotation Labels */}
                <text
                  x="30"
                  y="55"
                  className="fill-[#737373]"
                  fontSize="10"
                  fontFamily="ui-sans-serif, system-ui"
>
                  STEALTH
                </text>
                <text
                  x="265"
                  y="75"
                  className="fill-[#737373]"
                  fontSize="10"
                  fontFamily="ui-sans-serif, system-ui"
>
                  {"< 1S"}
                </text>
                <text
                  x="40"
                  y="235"
                  className="fill-[#737373]"
                  fontSize="10"
                  fontFamily="ui-sans-serif, system-ui"
>
                  ESCROW
                </text>
                <text
                  x="285"
                  y="175"
                  className="fill-[#737373]"
                  fontSize="10"
                  fontFamily="ui-sans-serif, system-ui"
>
                  SOLANA
                </text>
              </svg>
            </div>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div variants={staggerItem}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-[#059669] text-white px-8 py-4 border border-[#059669] text-base font-semibold hover:bg-[#065f46] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]">
              Create a Payment Link →
            </button>
            <button className="text-[#525252] border border-[#e5e5e5] px-8 py-4 text-base font-medium hover:bg-[#fafafa] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]">
              Read the Docs
            </button>
          </div>
        </motion.div>

        {/* Trust Micro-Bar */}
        <motion.div variants={staggerItem}>
          <div className="flex items-center justify-center gap-6 md:gap-8 mt-12 flex-wrap">
            <span className="text-[11px] uppercase tracking-[0.15em] text-[#737373]">Open Source</span>
            <span className="text-[#d4d4d4] hidden sm:inline">·</span>
            <span className="text-[11px] uppercase tracking-[0.15em] text-[#737373]">{"< 1s"} Settlement</span>
            <span className="text-[#d4d4d4] hidden sm:inline">·</span>
            <span className="text-[11px] uppercase tracking-[0.15em] text-[#737373]">Solana</span>
            <span className="text-[#d4d4d4] hidden sm:inline">·</span>
            <span className="text-[11px] uppercase tracking-[0.15em] text-[#737373]">0.25% Fee</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}