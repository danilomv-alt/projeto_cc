import { siteConfig } from "@/lib/site-config";

export function HeroSection() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full bg-orange-100 px-4 py-1 text-sm font-medium text-brand-dark">
            {siteConfig.tagline}
          </span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-zinc-900 md:text-5xl">
            Seu pet feliz, limpinho e saudável.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600">
            Banho e tosa, atendimento veterinário, hotelzinho e tudo que seu melhor amigo precisa
            — num só lugar, com muito carinho.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center rounded-full bg-brand px-6 font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Agendar banho
            </a>
            <a
              href="#servicos"
              className="flex h-12 items-center justify-center rounded-full border border-orange-200 px-6 font-semibold text-brand-dark transition-colors hover:bg-orange-100"
            >
              Ver serviços
            </a>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="flex aspect-square items-center justify-center rounded-full bg-orange-100 whitespace-nowrap text-[5rem] leading-none sm:text-[8rem] md:text-[6rem] lg:text-[8rem] xl:text-[10rem]"
        >
          🐶🐱
        </div>
      </div>
    </section>
  );
}
