"use client"

import { motion } from "motion/react"
import { cardStaggerContainer, cardReveal } from "@/lib/animations"

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white">
      <div className="max-w-5xl mx-auto px-6 py-32 md:py-40">
        {/* Section Header */}
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-medium">
            HOW IT WORKS
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#0a0a0a] mt-3 tracking-tight">
            Three Steps to Confidential Payments
          </h2>
        </div>

        {/* Isometric Platform Flow */}
        <div className="flex justify-center mt-12 mb-12">
          <svg
            width="600"
            height="300"
            viewBox="0 0 600 300"
            fill="none"
          >
            {/* Platform 1 - Deposit */}
            <g transform="translate(80, 120)">
              {/* Platform base */}
              <path
                d="M0 40 L0 60 L30 70 L60 60 L60 40 L30 30 Z"
                fill="#fafafa"
                stroke="#d4d4d4"
                strokeWidth="1"
              />
              <path
                d="M0 40 L30 30 L60 40 L30 50 Z"
                fill="#f0f0f0"
                stroke="#d4d4d4"
                strokeWidth="1"
              />
              
              {/* Arrow down into platform */}
              <g transform="translate(30, 10)">
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="20"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                  markerEnd="url(#arrowhead)"
                />
              </g>
            </g>

            {/* Platform 2 - Lock */}
            <g transform="translate(270, 120)">
              {/* Platform base */}
              <path
                d="M0 40 L0 60 L30 70 L60 60 L60 40 L30 30 Z"
                fill="#fafafa"
                stroke="#d4d4d4"
                strokeWidth="1"
              />
              <path
                d="M0 40 L30 30 L60 40 L30 50 Z"
                fill="#f0f0f0"
                stroke="#d4d4d4"
                strokeWidth="1"
              />
              
              {/* Lock symbol */}
              <g transform="translate(30, 15)">
                <rect
                  x="-8"
                  y="5"
                  width="16"
                  height="12"
                  fill="none"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                />
                <path
                  d="M-6 5 L-6 0 C-6 -4 -2 -8 2 -8 C6 -8 10 -4 10 0 L10 5"
                  fill="none"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                />
                <circle
                  cx="2"
                  cy="11"
                  r="1"
                  fill="#0a0a0a"
                />
              </g>
            </g>

            {/* Platform 3 - Output */}
            <g transform="translate(460, 120)">
              {/* Platform base */}
              <path
                d="M0 40 L0 60 L30 70 L60 60 L60 40 L30 30 Z"
                fill="#fafafa"
                stroke="#d4d4d4"
                strokeWidth="1"
              />
              <path
                d="M0 40 L30 30 L60 40 L30 50 Z"
                fill="#f0f0f0"
                stroke="#d4d4d4"
                strokeWidth="1"
              />
              
              {/* Arrows out from center */}
              <g transform="translate(30, 20)">
                {/* Up arrow */}
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-15"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                  markerEnd="url(#arrowhead)"
                />
                {/* Right arrow */}
                <line
                  x1="0"
                  y1="0"
                  x2="15"
                  y2="0"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                  markerEnd="url(#arrowhead)"
                />
                {/* Down arrow */}
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="15"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                  markerEnd="url(#arrowhead)"
                />
                {/* Left arrow */}
                <line
                  x1="0"
                  y1="0"
                  x2="-15"
                  y2="0"
                  stroke="#0a0a0a"
                  strokeWidth="1.5"
                  markerEnd="url(#arrowhead)"
                />
              </g>
            </g>

            {/* Connector lines between platforms */}
            <line
              x1="170"
              y1="170"
              x2="240"
              y2="170"
              stroke="#d4d4d4"
              strokeWidth="1"
              strokeDasharray="3,3"
            />
            <line
              x1="360"
              y1="170"
              x2="430"
              y2="170"
              stroke="#d4d4d4"
              strokeWidth="1"
              strokeDasharray="3,3"
            />

            {/* Technical annotation labels */}
            <text
              x="110"
              y="100"
              className="fill-[#737373]"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
              textAnchor="middle"
            >
              CREATE
            </text>
            <text
              x="300"
              y="100"
              className="fill-[#737373]"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
              textAnchor="middle"
            >
              SHARE
            </text>
            <text
              x="490"
              y="100"
              className="fill-[#737373]"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
              textAnchor="middle"
            >
              CLAIM
            </text>

            {/* Arrow marker definition */}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="6"
                markerHeight="4"
                refX="6"
                refY="2"
                orient="auto"
              >
                <polygon
                  points="0 0, 6 2, 0 4"
                  fill="#0a0a0a"
                />
              </marker>
            </defs>
          </svg>
        </div>

        {/* 3-Step Description */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mt-8"
          variants={cardStaggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Step 1: Create */}
          <motion.div className="text-center" variants={cardReveal}>
            <div className="w-8 h-8 border border-[#d4d4d4] text-[#0a0a0a] font-semibold flex items-center justify-center mx-auto text-sm">
              1
            </div>

            <h3 className="text-xl font-semibold text-[#0a0a0a] mt-4">
              Create a Payment Link
            </h3>
            <p className="text-base text-[#525252] leading-relaxed mt-2">
              Deposit tokens into an on-chain escrow. A unique payment link is generated with a claim secret.
            </p>
          </motion.div>

          {/* Step 2: Share */}
          <motion.div className="text-center" variants={cardReveal}>
            <div className="w-8 h-8 border border-[#d4d4d4] text-[#0a0a0a] font-semibold flex items-center justify-center mx-auto text-sm">
              2
            </div>

            <h3 className="text-xl font-semibold text-[#0a0a0a] mt-4">
              Share the Link
            </h3>
            <p className="text-base text-[#525252] leading-relaxed mt-2">
              Send the link via Telegram, email, or any channel. The recipient doesn't need to share their wallet address.
            </p>
          </motion.div>

          {/* Step 3: Claim */}
          <motion.div className="text-center" variants={cardReveal}>
            <div className="w-8 h-8 border border-[#d4d4d4] text-[#0a0a0a] font-semibold flex items-center justify-center mx-auto text-sm">
              3
            </div>

            <h3 className="text-xl font-semibold text-[#0a0a0a] mt-4">
              Claim Privately
            </h3>
            <p className="text-base text-[#525252] leading-relaxed mt-2">
              The recipient claims through a stealth address. The gas relayer sponsors the transaction. No identity link between sender and receiver.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}