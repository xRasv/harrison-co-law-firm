"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-[104px] md:pt-[150px] pb-16 md:pb-32">
      <div className="container-page grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left */}
        <div className="lg:col-span-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-6 md:mb-7"
          >
            <span className="eyebrow">LEGAL</span>
            <span className="w-1 h-1 rounded-full bg-[color:var(--color-secondary)]" />
            <span className="eyebrow">TAX</span>
            <span className="w-1 h-1 rounded-full bg-[color:var(--color-secondary)]" />
            <span className="eyebrow">PROPERTY</span>
            <span className="w-1 h-1 rounded-full bg-[color:var(--color-secondary)]" />
            <span className="eyebrow">CONSULTING</span>
          </motion.div>

          <h1 className="h-display text-[color:var(--color-ink)] max-w-[640px]">
            <SerifReveal text="Trusted counsel," delay={0.05} />
            <br />
            <SerifReveal text="close to home." delay={0.25} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="body-lg mt-6 md:mt-8 max-w-[460px]"
          >
            Practical advice. Personal relationships.
            <br />
            Proudly supporting our local community.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-8 md:mt-10 flex flex-wrap items-center gap-3 md:gap-4"
          >
            <a href="#contact" className="btn btn-primary group">
              <span>Book a consultation</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </a>
            <a
              href="tel:+12075550123"
              className="btn btn-ghost group"
            >
              <span className="inline-grid place-items-center h-7 w-7 rounded-full border border-[color:var(--color-outline)] text-[color:var(--color-secondary)] group-hover:border-[color:var(--color-secondary)] transition-colors">
                <Phone size={12} />
              </span>
              Call today
            </a>
          </motion.div>

          {/* Architectural sketch */}
          <motion.svg
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            transition={{ delay: 1.1, duration: 1.2 }}
            className="hidden md:block absolute -bottom-10 -left-4 w-[260px] text-[color:var(--color-secondary)]"
            viewBox="0 0 260 90"
            fill="none"
            aria-hidden
          >
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.0, duration: 2.2, ease: "easeInOut" }}
              d="M2 88 L40 70 L60 50 L60 20 L70 20 L70 10 L80 10 L80 20 L100 20 L100 50 L120 50 L130 35 L140 50 L160 50 L160 20 L200 20 L200 50 L230 65 L258 88"
              stroke="currentColor"
              strokeWidth="0.7"
              fill="none"
              opacity="0.7"
            />
            <line x1="0" y1="88" x2="260" y2="88" stroke="currentColor" strokeWidth="0.7" />
          </motion.svg>
        </div>

        {/* Right image */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative aspect-[5/6] md:aspect-[6/7] w-full overflow-hidden rounded-[10px] ring-outline"
          >
            <Image
              src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1400&q=80"
              alt="Warm law office consultation room"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[color:var(--color-primary)]/10 via-transparent to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SerifReveal({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ delay, duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {text}
      </motion.span>
    </span>
  );
}
