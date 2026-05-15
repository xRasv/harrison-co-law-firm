"use client";

import Image from "next/image";
import {
  ShieldCheck,
  MapPin,
  MessagesSquare,
  ReceiptText,
  Landmark,
} from "lucide-react";
import Reveal from "./Reveal";

const items = [
  {
    icon: ShieldCheck,
    title: "Licensed\nprofessionals",
    body:
      "Admitted and in good standing,\nwith an engaged bar\nand local courts.",
  },
  {
    icon: MapPin,
    title: "Local\nexpertise",
    body:
      "Deep knowledge of local\ncourts, officials and\ncommunity resources.",
  },
  {
    icon: MessagesSquare,
    title: "Responsive\nservice",
    body:
      "We return calls, answer\nquestions, and keep you\nupdated as matters move.",
  },
  {
    icon: ReceiptText,
    title: "Clear\nfees",
    body: "We quote up front.\nNo surprises\nlater.",
  },
  {
    icon: Landmark,
    title: "Established\nreputation",
    body:
      "Years of practice.\nGenerations of\nlocal trust.",
  },
];

export default function TrustStrip() {
  return (
    <section className="relative py-16 md:py-24 lg:py-28 bg-[color:var(--color-neutral)]">
      <div className="container-page">
        <Reveal>
          <div className="eyebrow text-center mb-10">
            ROOTED HERE.  COMMITTED TO YOU.
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="h-lg">
                Trusted counsel.
                <br />
                <em className="not-italic" style={{ fontStyle: "italic" }}>
                  Proven locally.
                </em>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="body-lg">
                Our practice is built on experience, integrity, and
                a deep understanding of our community.
                We show up prepared — so you can move forward
                with confidence.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-2 hidden lg:block">
            <Reveal delay={0.15}>
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[8px] ring-outline">
                <Image
                  src="https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=600&q=80"
                  alt="Civic facade column detail"
                  fill
                  sizes="20vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 sm:gap-x-8 gap-y-10 md:gap-y-12">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <div className="flex flex-col">
                <span className="inline-grid place-items-center h-12 w-12 rounded-full border border-[color:var(--color-outline)] text-[color:var(--color-secondary)] mb-5">
                  <it.icon size={18} strokeWidth={1.4} />
                </span>
                <h3
                  className="text-[18px] leading-[1.2] text-[color:var(--color-ink)] whitespace-pre-line"
                  style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
                >
                  {it.title}
                </h3>
                <p className="mt-4 text-[13px] leading-[1.6] text-[color:var(--color-ink-muted)] whitespace-pre-line">
                  {it.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 hairline" />

        <div className="mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-[13px] text-[color:var(--color-ink-muted)]">
          <div>
            We're here when you need us.{" "}
            <span className="text-[color:var(--color-ink)] font-medium">
              (207) 555-0123
            </span>
          </div>
          <div>
            Mon — Fri · 9:00am — 5:30pm · By appointment
          </div>
          <a
            href="#contact"
            className="eyebrow flex items-center gap-2 text-[color:var(--color-ink)] hover:text-[color:var(--color-secondary)]"
          >
            Schedule a consultation
            <span className="w-8 h-px bg-[color:var(--color-secondary)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
