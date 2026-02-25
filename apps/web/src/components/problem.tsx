"use client"

import { motion } from "motion/react"
import { staggerContainer, staggerItem } from "@/lib/animations"

export default function Problem() {
  const exposureItems = [
    "Your wallet address? Indexed.",
    "Your counterparties? Mapped.",
    "Your treasury balance? Calculated.",
    "Your payment patterns? Analyzed.",
    "Every dollar. Every relationship. Forever."
  ]

  return (
    <section className="bg-white py-32 md:py-40">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Left Column - Copy */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-medium"
            variants={staggerItem}
          >
            THE PROBLEM
          </motion.div>
          <motion.h2
            className="text-3xl md:text-4xl font-semibold text-[#0a0a0a] mt-3 leading-tight tracking-tight"
            variants={staggerItem}
          >
            Every Transaction You Make Is Permanently Public
          </motion.h2>
          <motion.div className="space-y-4 mt-8" variants={staggerItem}>
            {exposureItems.map((item, index) => (
              <motion.div
                key={index}
                className="border-l border-[#d4d4d4] pl-4 text-[#525252] py-2"
                variants={staggerItem}
                custom={index}
              >
                {item}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column - Isometric Magnifying Glass Illustration */}
        <motion.div
          className="border border-[#e5e5e5] bg-white p-6 md:p-8"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="text-[11px] uppercase tracking-[0.15em] text-[#737373] font-medium">
              BLOCKCHAIN EXPLORER
            </span>
            <div className="w-1.5 h-1.5 bg-[#525252]"></div>
          </div>

          {/* Isometric Magnifying Glass examining blockchain data */}
          <div className="flex justify-center mb-6">
            <svg
              width="280"
              height="200"
              viewBox="0 0 280 200"
              fill="none"
            >
              {/* Blockchain ledger/blocks (isometric) */}
              <g>
                {/* Block 1 */}
                <path
                  d="M40 100 L40 120 L60 130 L80 120 L80 100 L60 90 Z"
                  fill="none"
                  stroke="#d4d4d4"
                  strokeWidth="1"
                />
                <path
                  d="M40 100 L60 90 L80 100 L60 110 Z"
                  fill="#fafafa"
                  stroke="#d4d4d4"
                  strokeWidth="1"
                />
                
                {/* Block 2 */}
                <path
                  d="M90 105 L90 125 L110 135 L130 125 L130 105 L110 95 Z"
                  fill="none"
                  stroke="#d4d4d4"
                  strokeWidth="1"
                />
                <path
                  d="M90 105 L110 95 L130 105 L110 115 Z"
                  fill="#fafafa"
                  stroke="#d4d4d4"
                  strokeWidth="1"
                />
                
                {/* Block 3 */}
                <path
                  d="M140 110 L140 130 L160 140 L180 130 L180 110 L160 100 Z"
                  fill="none"
                  stroke="#d4d4d4"
                  strokeWidth="1"
                />
                <path
                  d="M140 110 L160 100 L180 110 L160 120 Z"
                  fill="#fafafa"
                  stroke="#d4d4d4"
                  strokeWidth="1"
                />
              </g>

              {/* Magnifying glass */}
              <g>
                {/* Glass lens */}
                <circle
                  cx="200"
                  cy="80"
                  r="25"
                  fill="none"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                />
                <circle
                  cx="200"
                  cy="80"
                  r="22"
                  fill="#fafafa"
                  fillOpacity="0.3"
                />
                
                {/* Handle */}
                <line
                  x1="220"
                  y1="100"
                  x2="240"
                  y2="120"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                />
              </g>

              {/* Annotation lines from magnifying glass to data points */}
              <line
                x1="185"
                y1="70"
                x2="120"
                y2="100"
                stroke="#d4d4d4"
                strokeWidth="1"
                strokeDasharray="2,2"
              />
              <line
                x1="190"
                y1="95"
                x2="150"
                y2="115"
                stroke="#d4d4d4"
                strokeWidth="1"
                strokeDasharray="2,2"
              />
              <line
                x1="175"
                y1="80"
                x2="90"
                y2="110"
                stroke="#d4d4d4"
                strokeWidth="1"
                strokeDasharray="2,2"
              />

              {/* Annotation labels */}
              <text
                x="25"
                y="90"
                className="fill-[#737373]"
                fontSize="8"
                fontFamily="ui-monospace, monospace"
              >
                $2.4M
              </text>
              <text
                x="80"
                y="85"
                className="fill-[#737373]"
                fontSize="8"
                fontFamily="ui-monospace, monospace"
              >
                7Xf9
              </text>
              <text
                x="135"
                y="90"
                className="fill-[#737373]"
                fontSize="8"
                fontFamily="ui-monospace, monospace"
              >
                12 TX
              </text>
            </svg>
          </div>

          {/* Data exposure list */}
          <div className="space-y-0">
            <div className="border-b border-[#f0f0f0] py-3">
              <span className="font-mono text-sm text-[#525252]">
                Address: 7Xf9...kL3m
              </span>
            </div>
            <div className="border-b border-[#f0f0f0] py-3">
              <span className="font-mono text-sm text-[#0a0a0a] font-medium">
                Balance: $2,400,000 USDC
              </span>
            </div>
            <div className="border-b border-[#f0f0f0] py-3">
              <span className="font-mono text-sm text-[#525252]">
                Last Transfer: $50,000 → 9Bw2...pQ7j
              </span>
            </div>
            <div className="border-b border-[#f0f0f0] py-3">
              <span className="font-mono text-sm text-[#525252]">
                Counterparties: 12 unique addresses
              </span>
            </div>
            <div className="border-b border-[#f0f0f0] py-3">
              <span className="font-mono text-sm text-[#525252]">
                Monthly Volume: $3,200,000
              </span>
            </div>
          </div>

          <div className="text-[11px] text-[#525252] mt-4 font-medium uppercase tracking-[0.15em]">
            All data permanently visible on-chain
          </div>
        </motion.div>
      </div>
    </section>
  );
}