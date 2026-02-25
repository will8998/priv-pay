"use client"

import { motion } from "motion/react"
import { wordRevealContainer, wordRevealItem } from "@/lib/animations"

export default function Reframe() {
  const text = "Every bank encrypts wire transfers. Every business locks its books. Blockchain made financial privacy the exception. We're making it the standard again."
  
  // Split text into words and identify the last sentence
  const words = text.split(" ")
  const lastSentenceStart = words.findIndex(word => word === "We're")
  
  return (
    <section className="bg-white py-32 md:py-40">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.div
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-snug"
          variants={wordRevealContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {words.map((word, index) => (
            <motion.span
              key={index}
              className={`inline-block mr-2 md:mr-3 ${
                index >= lastSentenceStart ? "text-[#0a0a0a]" : "text-[#0a0a0a]"
              }`}
              variants={wordRevealItem}
              custom={index}
            >
              {word}
            </motion.span>
          ))}
        </motion.div>

        {/* Decorative Line with Isometric Diamonds */}
        <motion.div
          className="flex items-center justify-center mt-12 opacity-40"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.4, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <svg
            width="200"
            height="20"
            viewBox="0 0 200 20"
            fill="none"
          >
            {/* Dotted line */}
            <line
              x1="0"
              y1="10"
              x2="200"
              y2="10"
              stroke="#d4d4d4"
              strokeWidth="1"
              strokeDasharray="2,3"
            />
            
            {/* Isometric diamonds at intervals */}
            <g transform="translate(40, 10)">
              <path
                d="M0 -3 L3 0 L0 3 L-3 0 Z"
                fill="none"
                stroke="#d4d4d4"
                strokeWidth="1"
              />
            </g>
            <g transform="translate(100, 10)">
              <path
                d="M0 -3 L3 0 L0 3 L-3 0 Z"
                fill="none"
                stroke="#d4d4d4"
                strokeWidth="1"
              />
            </g>
            <g transform="translate(160, 10)">
              <path
                d="M0 -3 L3 0 L0 3 L-3 0 Z"
                fill="none"
                stroke="#d4d4d4"
                strokeWidth="1"
              />
            </g>
          </svg>
        </motion.div>
      </div>
    </section>
  );
}