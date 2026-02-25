"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { fadeUpVariants, staggerContainer, staggerItem } from "@/lib/animations"

interface FAQItem {
  question: string
  answer: string
}

interface FAQCategory {
  title: string
  items: FAQItem[]
}

const faqData: FAQCategory[] = [
  {
    title: "How It Works",
    items: [
      {
        question: "What are stealth addresses?",
        answer:
          "Stealth addresses use ECDH (Elliptic Curve Diffie-Hellman) cryptography to derive a unique one-time address for every payment. You share a meta-address publicly, and each sender generates a fresh address that only you can detect and claim.",
      },
      {
        question: "How do payment links work?",
        answer:
          "When you create a payment link, tokens are deposited into an on-chain escrow program. The link contains a claim secret. Anyone with the link can claim the funds to a stealth address. The escrow ensures funds are locked until claimed or refunded after expiry.",
      },
      {
        question: "What are the costs?",
        answer:
          "PRIV charges a 0.25% fee on claimed payments. Solana transaction fees are approximately $0.001. The gas relayer sponsors claim transactions, so recipients don't need SOL.",
      },
      {
        question: "Which wallets work with PRIV?",
        answer:
          "Any Solana wallet that supports the Wallet Adapter standard — Phantom, Solflare, Backpack, and more. For receiving via payment links, no wallet connection is needed until claim time.",
      },
    ],
  },
  {
    title: "Privacy & Security",
    items: [
      {
        question: "Can PRIV see my transactions?",
        answer:
          "No. PRIV is fully on-chain and self-custodial. The escrow program is a deterministic Anchor smart contract. We never have access to your funds or transaction details.",
      },
      {
        question: "Can I revoke a payment link?",
        answer:
          "Yes. Unclaimed payment links can be refunded by the creator at any time after the expiry period. The funds return to the creator's wallet."
      },
      {
        question: "Is the code audited?",
        answer:
          "PRIV is currently on devnet and has not been formally audited. The code is fully open-source on GitHub. We plan to engage professional auditors before mainnet launch.",
      },
      {
        question: "Is this different from Tornado Cash?",
        answer:
          "Yes. PRIV does not pool funds or mix transactions. Each payment is a direct escrow between sender and a stealth address. There is no shared liquidity pool.",
      },
    ],
  },
  {
    title: "Getting Started",
    items: [
      {
        question: "How do I receive my first payment?",
        answer:
          "Connect your wallet on the PRIV web app, and your stealth meta-address is automatically generated. Share a payment link with the sender, and claim when funds arrive.",
      },
      {
        question: "Do I need SOL to claim?",
        answer:
          "No. The PRIV gas relayer sponsors claim transactions. You can claim payments without holding any SOL.",
      },
    ],
  },
]

function AccordionItem({ item }: { item: FAQItem }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-[#f0f0f0] last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-base font-medium text-[#0a0a0a] pr-4 group-hover:text-[#525252] transition-colors">
          {item.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[#737373] flex-shrink-0"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 3v10M3 8h10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="text-base text-[#525252] leading-relaxed pb-5">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  return (
    <section className="bg-[#fafafa] py-32 md:py-40" id="faq">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-medium">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#0a0a0a] tracking-tight mt-3">
            Questions & Answers
          </h2>
          <p className="text-base text-[#525252] leading-relaxed mt-3">
            Everything you need to know about PRIV.
          </p>
        </motion.div>

        {/* FAQ Categories */}
        <motion.div
          className="mt-12 space-y-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {faqData.map((category) => (
            <motion.div key={category.title} variants={staggerItem}>
              <h3 className="text-lg font-semibold text-[#0a0a0a] mb-4 tracking-[0.05em]">
                {category.title}
              </h3>
              <div className="border border-[#e5e5e5] bg-white px-6">
                {category.items.map((item) => (
                  <AccordionItem key={item.question} item={item} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
