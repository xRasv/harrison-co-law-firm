"use client";

import Image from "next/image";
import { Clock, ShieldCheck, ArrowRight, Compass } from "lucide-react";
import Reveal from "./Reveal";

const points = [
  {
    icon: Clock,
    title: "20+ years",
    body: "of guiding clients through life's important decisions.",
  },
  {
    icon: ShieldCheck,
    title: "Private client care",
    body: "Thoughtful relationships. Tailored to you.",
  },
  {
    icon: Compass,
    title: "Clear next steps",
    body: "Practical guidance you can act on with confidence.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-[color:var(--color-inverse)] text-[color:var(--color-on-primary)]">
      <div className="grid lg:grid-cols-12">
        {/* Left photo */}
        <div className="relative lg:col-span-5 min-h-[360px] md:min-h-[480px] lg:min-h-[720px]">
          <Image
            src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=1200&q=80"
            alt="Three partners portrait in office"
            fill
            sizes="(min-width:1024px) 42vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--color-inverse)]/40 via-transparent to-[color:var(--color-inverse)]/70" />
          <div className="absolute top-7 left-7 leading-tight">
            <div className="eyebrow text-[color:var(--color-secondary)]">EST.</div>
            <div className="eyebrow text-[color:var(--color-secondary)]">2001</div>
            <div className="mt-4 h-10 w-px bg-[color:var(--color-secondary)]/60" />
          </div>
          <div className="absolute bottom-7 left-7">
            <svg width="46" height="46" viewBox="0 0 40 40" aria-hidden>
              <rect x="1" y="1" width="38" height="38" rx="2" fill="none" stroke="#A87934" strokeWidth="0.8" />
              <text
                x="20"
                y="25"
                textAnchor="middle"
                fontFamily="var(--font-serif)"
                fontSize="14"
                fill="#A87934"
              >
                H&W
              </text>
            </svg>
          </div>
        </div>

        {/* Right content */}
        <div className="lg:col-span-7 py-16 md:py-24 lg:py-28 px-5 md:px-14 lg:px-20 relative">
          {/* Architectural sketch */}
          <svg
            viewBox="0 0 280 200"
            className="hidden lg:block absolute right-8 top-12 w-[280px] text-[color:var(--color-secondary)] opacity-25"
            fill="none"
            aria-hidden
          >
            <path d="M40 180 L40 90 L20 90 L60 30 L100 90 L80 90 L80 180 Z" stroke="currentColor" strokeWidth="0.6" />
            <path d="M40 100 L40 180 M50 100 L50 180 M60 100 L60 180 M70 100 L70 180 M80 100 L80 180" stroke="currentColor" strokeWidth="0.4" />
            <path d="M120 180 L120 70 L160 70 L160 180 Z" stroke="currentColor" strokeWidth="0.6" />
            <circle cx="140" cy="120" r="14" stroke="currentColor" strokeWidth="0.5" />
            <path d="M0 180 L280 180" stroke="currentColor" strokeWidth="0.6" />
          </svg>

          <Reveal>
            <div className="eyebrow text-[color:var(--color-secondary)] mb-7">ABOUT US</div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h-lg max-w-[560px]">
              Local experience,
              <br />
              <em style={{ fontStyle: "italic" }}>measured advice.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-[420px] text-[16px] leading-[1.65] text-[color:var(--color-on-primary)]/70">
              We're a local firm with deep roots in this
              community and a long view for the people
              and families we serve.
            </p>
          </Reveal>

          <div className="mt-12 brass-line max-w-[440px]" />

          <div className="mt-10 space-y-7 max-w-[440px]">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={0.1 + i * 0.08}>
                <div className="flex gap-5">
                  <span className="shrink-0 h-11 w-11 rounded-full border border-[color:var(--color-secondary)]/50 grid place-items-center text-[color:var(--color-secondary)]">
                    <p.icon size={16} strokeWidth={1.4} />
                  </span>
                  <div>
                    <h3
                      className="text-[22px] leading-tight"
                      style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                    >
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[color:var(--color-on-primary)]/65">
                      {p.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.35}>
            <a
              href="#contact"
              className="mt-12 inline-flex items-center gap-3 group"
            >
              <span className="eyebrow text-[color:var(--color-on-primary)]">MEET THE FIRM</span>
              <span className="inline-grid place-items-center h-9 w-9 rounded-full bg-[color:var(--color-secondary)] text-[color:var(--color-on-secondary)] transition-transform group-hover:translate-x-1">
                <ArrowRight size={14} />
              </span>
            </a>
          </Reveal>

          <div className="hidden lg:block absolute right-10 bottom-12 eyebrow text-[color:var(--color-secondary)]">
            CHARLOTTESVILLE
          </div>
        </div>
      </div>
    </section>
  );
}
