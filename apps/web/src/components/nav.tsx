"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"

interface NavLink {
  href: string
  label: string
}

const navLinks: NavLink[] = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
]

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault()
    const id = href.replace("#", "")
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      {/* Main Navigation */}
      <nav
        className={`fixed left-0 right-0 z-50 transition-all duration-300 top-0 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-sm border-b border-[#e5e5e5]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#0a0a0a] font-medium">
              PRIV
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="text-[11px] uppercase tracking-[0.15em] text-[#737373] hover:text-[#0a0a0a] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop Right Side */}
            <div className="hidden md:flex items-center gap-6">
              {/* Live Status */}
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-[#737373]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="relative inline-flex h-1.5 w-1.5 bg-[#0a0a0a]"></span>
                </span>
                Devnet
              </div>

              {/* CTA */}
              <button className="bg-[#059669] text-white px-5 py-2.5 border border-[#059669] text-[11px] uppercase tracking-[0.15em] font-medium hover:bg-[#065f46] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]">
                Open App
              </button>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2"
              aria-label="Open menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-[#525252]"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 12h18M3 6h18M3 18h18"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-white"
          >
            <div className="flex flex-col h-full">
              {/* Header with close button */}
              <div className="flex justify-between items-center p-6 border-b border-[#e5e5e5]">
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#0a0a0a] font-medium">
                  PRIV
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2"
                  aria-label="Close menu"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-[#525252]"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex-1 flex flex-col justify-center items-center space-y-8">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-xl font-semibold text-[#525252] hover:text-[#0a0a0a] transition-colors"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    {link.label}
                  </motion.a>
                ))}

                {/* Live status on mobile */}
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-[#737373] mt-4">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="relative inline-flex h-1.5 w-1.5 bg-[#0a0a0a]"></span>
                  </span>
                  Devnet
                </div>
              </div>

              {/* CTA Button */}
              <div className="p-6">
                <button className="w-full bg-[#059669] text-white px-5 py-4 border border-[#059669] text-base font-semibold hover:bg-[#065f46] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]">
                  Open App
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
