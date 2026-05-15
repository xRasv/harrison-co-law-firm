"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, BookOpenCheck, Wallet, Video, Clock4, Phone, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

type FAQItem = {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  q: string;
  a: string;
};

const faqs: FAQItem[] = [
  {
    icon: Phone,
    q: "How do I book a consultation?",
    a: "Call, email, or send a WhatsApp message — we'll reply within one business day and offer a few times that suit you.",
  },
  {
    icon: BookOpenCheck,
    q: "What should I bring?",
    a: "Please bring any relevant documents, correspondence, or notices related to your matter. If you're unsure, start with what you have — we'll guide you through the rest.",
  },
  {
    icon: Wallet,
    q: "Are fees discussed upfront?",
    a: "Yes. We quote in writing before any work begins, with clear scope and no surprises.",
  },
  {
    icon: Video,
    q: "Can we meet remotely?",
    a: "Of course. Many clients prefer video or phone meetings — we accommodate either.",
  },
  {
    icon: Clock4,
    q: "How quickly will you respond?",
    a: "We aim to acknowledge every enquiry within one business day, and usually sooner.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(1);

  return (
    <section className="relative py-16 md:py-24 lg:py-32 bg-[color:var(--color-neutral)]">
      <div className="container-page grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="eyebrow mb-7">FAQ</div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h-lg">
              Questions
              <br />
              before <em style={{ fontStyle: "italic" }}>you call?</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="body-md mt-7 max-w-[380px]">
              Practical answers to common questions so you can
              book with confidence.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="relative mt-12 aspect-[5/4] w-full overflow-hidden rounded-[10px] ring-outline">
              <Image
                src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1100&q=80"
                alt="Notebook, brass bell and pen on a wooden desk"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <ul className="divide-y divide-[color:var(--color-outline)]/70">
            {faqs.map((f, i) => {
              const isOpen = i === open;
              return (
                <Reveal as="li" key={f.q} delay={i * 0.06}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full text-left py-5 md:py-6 flex items-start gap-3 sm:gap-5 group"
                  >
                    <span className="mt-1 shrink-0 h-9 w-9 rounded-full border border-[color:var(--color-outline)] grid place-items-center text-[color:var(--color-secondary)]">
                      <f.icon size={14} strokeWidth={1.4} />
                    </span>
                    <span className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-4 sm:gap-6">
                        <span
                          className="text-[16.5px] md:text-[19px] text-[color:var(--color-ink)] leading-tight pr-2"
                          style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                        >
                          {f.q}
                        </span>
                        <span className="shrink-0 h-8 w-8 rounded-full border border-[color:var(--color-outline)] grid place-items-center text-[color:var(--color-ink)] group-hover:border-[color:var(--color-primary)] transition-colors">
                          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                        </span>
                      </div>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pt-4 pr-8 text-[14.5px] leading-[1.65] text-[color:var(--color-ink-muted)] max-w-[560px]">
                              {f.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </ul>

          <Reveal delay={0.4}>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 sm:gap-6 bg-[color:var(--color-surface)] rounded-[8px] ring-outline px-5 sm:px-6 py-5">
              <div className="flex items-center gap-4">
                <span className="h-10 w-10 rounded-full border border-[color:var(--color-outline)] grid place-items-center text-[color:var(--color-secondary)]">
                  <Phone size={14} strokeWidth={1.4} />
                </span>
                <div>
                  <div
                    className="text-[17px] text-[color:var(--color-ink)] leading-tight"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    Still have a question?
                  </div>
                  <div className="text-[12.5px] text-[color:var(--color-ink-muted)] mt-1">
                    We're here to help.
                  </div>
                </div>
              </div>
              <a href="#contact" className="btn btn-primary group w-full sm:w-auto">
                Ask a question
                <ArrowRight
                  size={15}
                  className="transition-transform duration-500 group-hover:translate-x-1"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
