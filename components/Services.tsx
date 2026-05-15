"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Home,
  Calculator,
  ClipboardList,
  Briefcase,
  Scale,
  Users,
} from "lucide-react";
import Reveal from "./Reveal";
import { motion } from "motion/react";

type Service = {
  title: string;
  body: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  image: string;
  /** image cards have full-bleed dark photo + light text overlay */
  feature?: boolean;
};

const services: Service[] = [
  {
    title: "Legal Advisory",
    body: "Practical legal guidance for individuals and businesses.",
    Icon: Scale,
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1100&q=80",
    feature: true,
  },
  {
    title: "Tax & Accounting",
    body: "Clear, compliant and strategic financial management.",
    Icon: Calculator,
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1100&q=80",
  },
  {
    title: "Property Guidance",
    body: "Buying, selling and investing with confidence.",
    Icon: Home,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=80",
  },
  {
    title: "Planning & Permits",
    body: "Approvals and documentation made simple.",
    Icon: ClipboardList,
    image:
      "https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&w=1100&q=80",
  },
  {
    title: "Business Consulting",
    body: "Strategy, structure and solutions for sustainable growth.",
    Icon: Briefcase,
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=80",
  },
  {
    title: "Estate & Family",
    body: "Protecting what matters most, for generations.",
    Icon: Users,
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1100&q=80",
    feature: true,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-20 md:py-28 lg:py-32 bg-[color:var(--color-neutral)]"
    >
      <div className="container-page grid lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
          <Reveal>
            <div className="eyebrow mb-5">SERVICES</div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h-lg">
              Services shaped
              <br />
              around your
              <br />
              <em style={{ fontStyle: "italic" }}>next decision.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="body-md mt-6 max-w-[380px]">
              A focused suite of services across law, finance, property and
              advisory — delivered with local insight and professional care.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <a href="#contact" className="btn btn-primary mt-8 group">
              View all services
              <ArrowUpRight
                size={16}
                className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  if (service.feature) {
    return (
      <motion.a
        href="#contact"
        whileHover={{ y: -3 }}
        transition={{ duration: 0.5 }}
        className="group relative block overflow-hidden rounded-[10px] aspect-[4/5] ring-outline"
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
          className="object-cover transition-transform duration-[1400ms] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a17]/95 via-[#0a1a17]/35 to-transparent" />
        <div className="absolute inset-0 p-6 md:p-7 flex flex-col justify-between text-[color:var(--color-on-primary)]">
          <span className="inline-grid place-items-center h-10 w-10 rounded-md bg-[color:var(--color-on-primary)]/15 backdrop-blur-sm border border-[color:var(--color-on-primary)]/25">
            <service.Icon size={16} strokeWidth={1.4} />
          </span>
          <div>
            <h3
              className="text-[24px] md:text-[26px] leading-tight"
              style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
            >
              {service.title}
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.55] opacity-80 max-w-[260px]">
              {service.body}
            </p>
          </div>
        </div>
        <span className="absolute top-5 right-5 h-9 w-9 grid place-items-center rounded-full bg-[color:var(--color-on-primary)] text-[color:var(--color-primary)] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-500">
          <ArrowUpRight size={14} />
        </span>
      </motion.a>
    );
  }

  // Split card: photo header (top ~55%) + light content (bottom)
  return (
    <motion.a
      href="#contact"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.5 }}
      className="group relative block overflow-hidden rounded-[10px] aspect-[4/5] ring-outline bg-[color:var(--color-surface)] flex flex-col"
    >
      <div className="relative h-[54%] overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
          className="object-cover transition-transform duration-[1400ms] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-surface)]/40 via-transparent to-transparent" />
        <span className="absolute left-5 bottom-5 inline-grid place-items-center h-10 w-10 rounded-md bg-[color:var(--color-surface)]/95 border border-[color:var(--color-outline)] text-[color:var(--color-secondary)] shadow-[0_6px_20px_rgba(17,42,37,0.08)]">
          <service.Icon size={16} strokeWidth={1.4} />
        </span>
        <span className="absolute top-5 right-5 h-9 w-9 grid place-items-center rounded-full bg-[color:var(--color-surface)]/95 text-[color:var(--color-primary)] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-500">
          <ArrowUpRight size={14} />
        </span>
      </div>

      <div className="flex-1 px-6 md:px-7 pt-6 pb-6 md:pb-7 flex flex-col justify-end">
        <h3
          className="text-[22px] md:text-[24px] leading-tight text-[color:var(--color-ink)]"
          style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
        >
          {service.title}
        </h3>
        <p className="mt-2 text-[13.5px] leading-[1.55] text-[color:var(--color-ink-muted)] max-w-[280px]">
          {service.body}
        </p>
      </div>

      <span className="pointer-events-none absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[color:var(--color-secondary)]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.a>
  );
}
