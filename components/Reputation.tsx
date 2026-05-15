"use client";

import Image from "next/image";
import { ArrowRight, Award, Trees, MapPin, Quote, BadgeCheck } from "lucide-react";
import Reveal from "./Reveal";

const testimonials = [
  {
    quote: "They made every step clear.",
    name: "Megan T.",
    detail: "Charlottesville, New Alabany",
  },
  {
    quote: "Prepared, responsive, and steady.",
    name: "Thomas R.",
    detail: "Business owner, Suffolk",
  },
];

const stats = [
  { icon: BadgeCheck, value: "90%+", label: "Clients through referral" },
  { icon: Award, value: "40+", label: "Years of local practice" },
  { icon: Trees, value: "Deep roots", label: "Proudly serving local communities" },
  { icon: MapPin, value: "Local standing", label: "Known, trusted, recommended" },
];

export default function Reputation() {
  return (
    <section id="reputation" className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="container-page grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="eyebrow mb-7">OUR CLIENTS</div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h-lg">
              A reputation built
              <br />
              one <em style={{ fontStyle: "italic" }}>relationship</em> at a time.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="body-lg mt-7 max-w-[480px]">
              Our work is personal. Our standards are high.
              Our clients' trust means everything.
            </p>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={0.1 + i * 0.08}>
                <figure className="relative bg-[color:var(--color-surface)] rounded-[10px] ring-outline p-7">
                  <Quote
                    size={26}
                    className="text-[color:var(--color-secondary)] mb-4"
                    strokeWidth={1.2}
                  />
                  <blockquote
                    className="text-[22px] leading-[1.25] text-[color:var(--color-ink)]"
                    style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                  >
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-6 eyebrow text-[10px] text-[color:var(--color-ink-muted)]">
                    {t.name}
                    <span className="mx-2 text-[color:var(--color-outline)]">·</span>
                    {t.detail}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.15 + i * 0.07}>
                <div className="flex items-start gap-3">
                  <span className="shrink-0 h-9 w-9 rounded-full border border-[color:var(--color-outline)] grid place-items-center text-[color:var(--color-secondary)]">
                    <s.icon size={14} strokeWidth={1.4} />
                  </span>
                  <div>
                    <div
                      className="text-[16px] text-[color:var(--color-ink)]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {s.value}
                    </div>
                    <div className="text-[12px] leading-[1.4] text-[color:var(--color-ink-muted)] mt-1">
                      {s.label}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4}>
            <a
              href="#contact"
              className="mt-12 inline-flex items-center gap-3 text-[color:var(--color-ink)] group"
            >
              <span
                className="text-[17px]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Read client stories
              </span>
              <ArrowRight
                size={16}
                className="text-[color:var(--color-secondary)] transition-transform duration-500 group-hover:translate-x-1"
              />
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-5 relative">
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[10px] ring-outline">
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                alt="Calm meeting room with daylight"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-bl from-[color:var(--color-primary)]/10 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
