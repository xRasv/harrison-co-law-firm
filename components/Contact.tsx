"use client";

import Image from "next/image";
import { MessageCircle, Phone, Mail, MapPin, ArrowRight, Compass } from "lucide-react";
import Reveal from "./Reveal";

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    detail: "+27 76 123 4567",
    href: "https://wa.me/27761234567",
  },
  {
    icon: Phone,
    label: "Phone",
    detail: "+27 21 123 4567",
    href: "tel:+27211234567",
  },
  {
    icon: Mail,
    label: "Email",
    detail: "hello@harrisonco.co.za",
    href: "mailto:hello@harrisonco.co.za",
  },
  {
    icon: MapPin,
    label: "Visit us",
    detail: "2 Green Point Avenue,\nCape Town, 8001",
    href: "#",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-16 md:py-24 lg:py-32">
      <div className="container-page">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left content */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="eyebrow mb-7">LET'S TALK</div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h-lg">
                Ready for
                <br />
                clear <em style={{ fontStyle: "italic" }}>next steps?</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="body-md mt-7 max-w-[440px]">
                Practical guidance. Personal attention.
                We're here to help you move forward with confidence.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 relative aspect-[16/9] w-full overflow-hidden rounded-[10px] ring-outline">
                <Image
                  src="https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80"
                  alt="Harrison & Co. office entrance on a quiet street"
                  fill
                  sizes="(min-width:1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Right contact list */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="bg-[color:var(--color-surface)] rounded-[10px] ring-outline overflow-hidden">
                {channels.map((c, i) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className={`flex items-center gap-4 px-5 sm:px-6 py-4 sm:py-5 group hover:bg-[color:var(--color-surface-muted)] transition-colors ${
                      i !== channels.length - 1
                        ? "border-b border-[color:var(--color-outline)]/70"
                        : ""
                    }`}
                  >
                    <span className="h-11 w-11 rounded-full bg-[color:var(--color-primary)] text-[color:var(--color-on-primary)] grid place-items-center shrink-0">
                      <c.icon size={16} />
                    </span>
                    <div className="flex-1">
                      <div className="text-[13px] font-medium text-[color:var(--color-ink)]">
                        {c.label}
                      </div>
                      <div className="text-[13px] text-[color:var(--color-ink-muted)] whitespace-pre-line">
                        {c.detail}
                      </div>
                    </div>
                    <ArrowRight
                      size={16}
                      className="text-[color:var(--color-ink-muted)] transition-transform duration-500 group-hover:translate-x-1 group-hover:text-[color:var(--color-secondary)]"
                    />
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 flex flex-col gap-3">
                <a href="#" className="btn btn-primary group">
                  Book a consultation
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-500 group-hover:translate-x-1"
                  />
                </a>
                <a href="#" className="btn btn-ghost group">
                  <Compass size={15} className="text-[color:var(--color-secondary)]" />
                  Get directions
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-6 relative aspect-[16/9] w-full overflow-hidden rounded-[10px] ring-outline">
                <MapStill />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function MapStill() {
  return (
    <div className="absolute inset-0 bg-[color:var(--color-surface-muted)]">
      <svg
        viewBox="0 0 600 320"
        className="absolute inset-0 w-full h-full text-[color:var(--color-outline)]"
        fill="none"
        aria-hidden
      >
        <defs>
          <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" stroke="currentColor" strokeWidth="0.4" opacity="0.5" />
          </pattern>
        </defs>
        <rect width="600" height="320" fill="url(#map-grid)" />
        <path
          d="M0 200 C 120 180 180 120 280 130 C 380 140 460 200 600 180"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M0 80 C 100 100 200 70 320 80 C 420 90 500 60 600 70"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.7"
        />
        <path d="M260 0 L 280 320" stroke="currentColor" strokeWidth="0.6" />
        <path d="M120 0 L 140 320" stroke="currentColor" strokeWidth="0.4" />
        <path d="M460 0 L 480 320" stroke="currentColor" strokeWidth="0.4" />
      </svg>
      <div className="absolute left-[44%] top-[42%] flex flex-col items-center">
        <div className="h-9 w-9 rounded-full bg-[color:var(--color-primary)] text-[color:var(--color-on-primary)] grid place-items-center shadow-[0_8px_24px_rgba(17,42,37,0.25)]">
          <MapPin size={15} />
        </div>
        <div className="w-px h-6 bg-[color:var(--color-primary)]/40" />
      </div>
    </div>
  );
}
