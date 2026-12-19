import { siteConfig } from "@/lib/site-config";

export function ContactSection() {
  return (
    <section id="contato" className="scroll-mt-28 md:scroll-mt-16 bg-brand py-20 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Venha nos visitar!</h2>
          <p className="mt-4 text-orange-50">
            Agende pelo WhatsApp ou passe aqui para conhecer nosso espaço.
          </p>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-white px-6 font-semibold text-brand-dark transition-colors hover:bg-orange-50"
          >
            Falar no WhatsApp
          </a>
        </div>
        <address className="space-y-4 not-italic">
          <p>
            <span className="block text-sm font-semibold uppercase tracking-wide text-orange-100">
              Endereço
            </span>
            {siteConfig.address}
          </p>
          <p>
            <span className="block text-sm font-semibold uppercase tracking-wide text-orange-100">
              Telefone
            </span>
            {siteConfig.phone}
          </p>
          <div>
            <span className="block text-sm font-semibold uppercase tracking-wide text-orange-100">
              Horário
            </span>
            {siteConfig.hours.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </address>
      </div>
    </section>
  );
}
