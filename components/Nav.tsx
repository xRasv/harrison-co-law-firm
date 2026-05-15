"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reputation", href: "#reputation" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-[color:var(--color-neutral)]/85 border-b border-[color:var(--color-outline)]/60"
          : "bg-transparent"
      }`}
    >
      <div className="container-page flex items-center justify-between h-[72px]">
        <a href="#" aria-label="Harrison & Co. home">
          <Logo />
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14px] font-medium text-[color:var(--color-ink)] hover:text-[color:var(--color-secondary)] transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 right-0 h-[1px] bg-[color:var(--color-secondary)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <div className="text-right leading-tight">
            <div className="eyebrow text-[10px]">Local experts</div>
            <div className="text-[13px] text-[color:var(--color-ink)] font-medium">
              Taking calls
            </div>
          </div>
          <a
            href="tel:+27765234567"
            className="h-10 w-10 rounded-full grid place-items-center bg-[color:var(--color-primary)] text-[color:var(--color-on-primary)] hover:scale-105 transition-transform"
            aria-label="Call us"
          >
            <Phone size={15} />
          </a>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="md:hidden h-10 w-10 grid place-items-center text-[color:var(--color-ink)]"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] md:hidden bg-[color:var(--color-neutral)]"
          >
            <div className="container-page flex items-center justify-between h-[72px]">
              <Logo />
              <button
                onClick={() => setOpen(false)}
                className="h-10 w-10 grid place-items-center"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>
            <nav className="container-page mt-10 flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                  className="py-4 text-[32px] border-b border-[color:var(--color-outline)]/60"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn btn-primary mt-8 w-full"
              >
                Book a consultation
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
