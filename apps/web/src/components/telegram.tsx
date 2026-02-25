"use client"

import { motion } from "motion/react"
import { slideInLeft, slideInRight } from "@/lib/animations"

export default function Telegram() {
  return (
    <section className="bg-[#fafafa]">
      <div className="max-w-5xl mx-auto px-6 py-32 md:py-40">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Column - Copy */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-medium">
              TELEGRAM
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0a0a0a] tracking-tight mt-3">
              Confidential Payments via Telegram
            </h2>
            <p className="text-base text-[#525252] leading-relaxed mt-4">
              Create payment links and check balances directly from Telegram. The bot guides you to the web app for wallet operations.
            </p>
            
            {/* Isometric Phone Illustration */}
            <div className="flex justify-start mt-8 mb-6">
              <svg width="120" height="80" viewBox="0 0 120 80" className="">
                <g transform="translate(30, 10)">
                  {/* Isometric phone */}
                  <path d="M10 15 L25 0 L50 15 L50 55 L25 70 L10 55 Z" fill="none" stroke="#0a0a0a" strokeWidth="1.5" />
                  <path d="M25 0 L25 15 L50 55" fill="none" stroke="#0a0a0a" strokeWidth="1" />
                  <path d="M10 15 L25 15 L50 55" fill="none" stroke="#0a0a0a" strokeWidth="1" />
                  {/* Screen */}
                  <path d="M15 20 L22 15 L42 25 L42 45 L22 55 L15 45 Z" fill="none" stroke="#d4d4d4" strokeWidth="1" />
                  {/* Chat bubbles */}
                  <circle cx="25" cy="30" r="2" fill="#f0f0f0" stroke="#d4d4d4" strokeWidth="0.5" />
                  <circle cx="35" cy="35" r="2" fill="#e5e5e5" stroke="#d4d4d4" strokeWidth="0.5" />
                  <circle cx="25" cy="40" r="2" fill="#f0f0f0" stroke="#d4d4d4" strokeWidth="0.5" />
                  
                  {/* Annotation */}
                  <line x1="55" y1="35" x2="70" y2="35" stroke="#d4d4d4" strokeWidth="1" />
                  <text x="75" y="40" className="fill-[#737373] text-[11px] font-medium tracking-[0.15em]">MOBILE</text>
                </g>
              </svg>
            </div>
            
            {/* Feature List */}
            <div className="space-y-3 mt-6">
              <div className="flex items-start space-x-3">
                <div className="w-1 h-1 bg-[#0a0a0a] flex-shrink-0 mt-2"></div>
                <p className="text-base text-[#525252]">
                  Create Payment Links — generate escrow-backed links from chat
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-1 h-1 bg-[#0a0a0a] flex-shrink-0 mt-2"></div>
                <p className="text-base text-[#525252]">
                  Check Balances — view your payment activity
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-1 h-1 bg-[#0a0a0a] flex-shrink-0 mt-2"></div>
                <p className="text-base text-[#525252]">
                  Claim via Web App — bot links you to the pay app for wallet signing
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <button className="inline-flex bg-[#0a0a0a] text-white px-6 py-3 text-base font-semibold mt-6 hover:bg-[#262626] transition-colors border border-[#0a0a0a]">
              Add to Telegram →
            </button>
          </motion.div>

          {/* Right Column - Chat Mockup */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="border border-[#e5e5e5] bg-white overflow-hidden">
              {/* Chat Header */}
              <div className="bg-[#fafafa] border-b border-[#e5e5e5] p-4 flex items-center space-x-3">
                <div className="w-8 h-8 border border-[#e5e5e5] flex items-center justify-center">
                  <span className="text-[#0a0a0a] font-semibold text-sm">P</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold text-[#0a0a0a] text-sm tracking-[0.05em]">PRIV BOT</h3>
                    <div className="w-2 h-2 bg-[#0a0a0a]"></div>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="p-4 space-y-4">
                {/* User Message 1 */}
                <div className="flex justify-end">
                  <div className="bg-[#f0f0f0] border border-[#e5e5e5] px-4 py-2 max-w-xs">
                    <p className="text-sm text-[#0a0a0a] font-mono">/create 100 USDC</p>
                  </div>
                </div>

                {/* Bot Response 1 */}
                <div className="flex justify-start">
                  <div className="bg-[#fafafa] border border-[#e5e5e5] px-4 py-2 max-w-xs">
                    <p className="text-sm text-[#0a0a0a]">
                      ✓ Payment link created.<br />
                      priv.link/x7k2...
                    </p>
                  </div>
                </div>

                {/* User Message 2 */}
                <div className="flex justify-end">
                  <div className="bg-[#f0f0f0] border border-[#e5e5e5] px-4 py-2 max-w-xs">
                    <p className="text-sm text-[#0a0a0a] font-mono">/claim x7k2</p>
                  </div>
                </div>

                {/* Bot Response 2 */}
                <div className="flex justify-start">
                  <div className="bg-[#fafafa] border border-[#e5e5e5] px-4 py-2 max-w-xs">
                    <p className="text-sm text-[#0a0a0a]">
                      Open the link below to claim:<br />
                      pay.priv.sh/claim/x7k2...
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}