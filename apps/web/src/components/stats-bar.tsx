"use client"

import { motion, useInView } from "motion/react"
import { useRef, useState, useEffect } from "react"

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  duration = 1500,
}: {
  target: number
  prefix?: string
  suffix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      setCount(Math.floor(eased * target))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [isInView, target, duration])

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

const stats: Array<{
  value?: number
  prefix?: string
  suffix?: string
  staticValue?: string
  label: string
  animated: boolean
}> = [
  {
    value: 1,
    prefix: "<",
    suffix: "s",
    label: "Settlement",
    animated: true,
  },
  {
    staticValue: "$0.001",
    label: "Per Transaction",
    animated: false,
  },
  {
    staticValue: "0.25%",
    label: "Claim Fee",
    animated: false,
  },
  {
    staticValue: "Solana",
    label: "Native Chain",
    animated: false,
  },
]

export default function StatsBar() {
  return (
    <section className="bg-white py-32 md:py-40">
      <motion.div
        className="max-w-5xl mx-auto px-6"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="border border-[#e5e5e5] bg-[#fafafa] py-12 px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-semibold text-[#0a0a0a] font-mono">
                  {stat.animated && stat.value ? (
                    <AnimatedCounter
                      target={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  ) : (
                    <span>{stat.staticValue}</span>
                  )}
                </div>
                <div className="text-[11px] text-[#737373] mt-1 font-medium tracking-[0.15em] uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
