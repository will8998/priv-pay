"use client"

import { motion } from "motion/react"
import { staggerItem } from "@/lib/animations"

// Custom stagger container with longer delay
const customStaggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2, delayChildren: 0.1 } },
};

export default function Comparison() {
  return (
    <section id="compare" className="bg-[#f8fafc] py-24 md:py-32">
      <motion.div 
        className="max-w-3xl mx-auto px-6 text-center"
        variants={customStaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Competitor line with strikethrough */}
        <motion.div 
          className="text-2xl md:text-3xl font-medium text-[#6b7280] line-through decoration-[#6b7280]/40 decoration-1"
          variants={staggerItem}
        >
          INVSBL is a mixer you visit.
        </motion.div>

        {/* Divider with "vs" text */}
        <motion.div 
          className="flex items-center gap-4 my-8 md:my-10"
          variants={staggerItem}
        >
          <div className="flex-1 h-px bg-[#e2e8f0]" />
          <span className="text-xs uppercase tracking-widest text-[#6b7280] font-medium">vs</span>
          <div className="flex-1 h-px bg-[#e2e8f0]" />
        </motion.div>

        {/* PRIV line with highlighted "layer" */}
        <motion.div 
          className="text-3xl md:text-4xl font-bold text-[#111827]"
          variants={staggerItem}
        >
          PRIV is a <span className="text-[#059669]">layer</span> you live on.
        </motion.div>

        {/* Bottom tagline */}
        <motion.div 
          className="text-base text-[#6b7280] mt-8"
          variants={staggerItem}
        >
          You don't go to PRIV. You just turn it on.
        </motion.div>
      </motion.div>
    </section>
  );
}