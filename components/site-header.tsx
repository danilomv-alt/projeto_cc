import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/90 backdrop-blur">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center px-6 md:flex md:h-16 md:justify-between">
        <a href="#" className="flex h-16 items-center gap-2 text-xl font-bold text-brand-dark">
          <span aria-hidden="true">🐾</span>
          {siteConfig.name}
        </a>
        <nav
          aria-label="Principal"
          className="col-span-2 row-start-2 flex justify-between gap-2 overflow-x-auto md:gap-8"
        >
          {siteConfig.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex h-11 shrink-0 items-center text-sm font-medium text-zinc-600 transition-colors hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={siteConfig.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Agendar
        </a>
      </div>
    </header>
  );
}
