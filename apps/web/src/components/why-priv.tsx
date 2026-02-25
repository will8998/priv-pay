"use client"

import { motion } from "motion/react"
import { fadeUpVariants, staggerContainer, scaleUpVariants } from "@/lib/animations"

export default function WhyPriv() {
  return (
    <section className="bg-white py-24 md:py-32" id="how-it-works">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          className="text-center"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="text-xs uppercase tracking-widest text-[#6b7280] font-semibold text-center">
            WHY PRIV WINS
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] text-center mt-3">
            The Unfair Advantages
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <motion.div 
          className="grid md:grid-cols-3 gap-6 mt-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Card 1 - Invisible ZK-Rollups */}
          <motion.div 
            className="border border-[#e2e8f0] rounded-2xl p-8 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            variants={scaleUpVariants}
          >
            {/* Circuit/Network Icon */}
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Triangle of connected dots */}
              <circle cx="20" cy="8" r="2" fill="#059669" />
              <circle cx="12" cy="28" r="2" fill="#059669" />
              <circle cx="28" cy="28" r="2" fill="#059669" />
              {/* Connecting lines */}
              <line x1="20" y1="8" x2="12" y2="28" stroke="#059669" strokeWidth="1.5" />
              <line x1="20" y1="8" x2="28" y2="28" stroke="#059669" strokeWidth="1.5" />
              <line x1="12" y1="28" x2="28" y2="28" stroke="#059669" strokeWidth="1.5" />
            </svg>
            <h3 className="text-xl font-bold text-[#111827] mt-4">
              Invisible ZK-Rollups
            </h3>
            <p className="text-base text-[#374151] leading-relaxed mt-2">
              Privacy happens in the mempool layer. No shielding transactions needed. Your activity never touches the public chain.
            </p>
          </motion.div>

          {/* Card 2 - Privacy Flywheel */}
          <motion.div 
            className="border border-[#e2e8f0] rounded-2xl p-8 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            variants={scaleUpVariants}
          >
            {/* Circular Arrows Icon */}
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Top curved arrow */}
              <path
                d="M8 20C8 13.3726 13.3726 8 20 8C26.6274 8 32 13.3726 32 20"
                stroke="#059669"
                strokeWidth="1.5"
                fill="none"
              />
              {/* Arrow head for top arrow */}
              <path
                d="M28 16L32 20L28 24"
                stroke="#059669"
                strokeWidth="1.5"
                fill="none"
              />
              {/* Bottom curved arrow */}
              <path
                d="M32 20C32 26.6274 26.6274 32 20 32C13.3726 32 8 26.6274 8 20"
                stroke="#059669"
                strokeWidth="1.5"
                fill="none"
              />
              {/* Arrow head for bottom arrow */}
              <path
                d="M12 24L8 20L12 16"
                stroke="#059669"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>
            <h3 className="text-xl font-bold text-[#111827] mt-4">
              Privacy Flywheel
            </h3>
            <p className="text-base text-[#374151] leading-relaxed mt-2">
              More liquidity in vaults means stronger privacy for everyone. Every deposit strengthens the anonymity set for all users.
            </p>
          </motion.div>

          {/* Card 3 - Not a Tool. A Lifestyle. */}
          <motion.div 
            className="border border-[#e2e8f0] rounded-2xl p-8 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            variants={scaleUpVariants}
          >
            {/* Toggle Switch Icon */}
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Toggle background */}
              <rect
                x="8"
                y="16"
                width="24"
                height="8"
                rx="4"
                stroke="#059669"
                strokeWidth="1.5"
                fill="none"
              />
              {/* Toggle circle (on position) */}
              <circle
                cx="28"
                cy="20"
                r="3"
                fill="#059669"
              />
            </svg>
            <h3 className="text-xl font-bold text-[#111827] mt-4">
              Not a Tool. A Lifestyle.
            </h3>
            <p className="text-base text-[#374151] leading-relaxed mt-2">
              PRIV isn&apos;t something you visit. It&apos;s a layer you live on. One toggle, and every transaction is private by default.
            </p>
        </motion.div>
        </motion.div>
      </div>
    </section>
  );
}