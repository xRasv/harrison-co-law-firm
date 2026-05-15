import Logo from "./Logo";

const nav = ["About", "Services", "Our Approach", "Insights", "Contact"];

export default function Footer() {
  return (
    <footer className="bg-[color:var(--color-inverse)] text-[color:var(--color-on-primary)]">
      <div className="container-page py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="[&_*]:!text-[color:var(--color-on-primary)]">
            <FooterLogo />
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-[13.5px]">
            {nav.map((n) => (
              <a
                key={n}
                href="#"
                className="text-[color:var(--color-on-primary)]/75 hover:text-[color:var(--color-secondary)] transition-colors"
              >
                {n}
              </a>
            ))}
          </nav>
          <div className="text-[12px] text-[color:var(--color-on-primary)]/55">
            © 2026 Harrison & Co.
            <br className="md:hidden" /> All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLogo() {
  return (
    <div className="opacity-95">
      <Logo inverse />
    </div>
  );
}
