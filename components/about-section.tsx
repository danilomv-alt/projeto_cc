import { siteConfig } from "@/lib/site-config";

type Stat = {
  value: string;
  label: string;
};

const stats: Stat[] = [
  { value: "10+", label: "anos de experiência" },
  { value: "5 mil", label: "pets atendidos" },
  { value: "4,9★", label: "avaliação dos clientes" },
];

export function AboutSection() {
  return (
    <section id="sobre" className="scroll-mt-28 md:scroll-mt-16 bg-cream py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
            Sobre o {siteConfig.name}
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Nascemos do amor pelos animais. Aqui, cada pet é tratado como parte da família: com
            paciência, segurança e uma equipe treinada para deixar o atendimento leve e sem
            estresse.
          </p>
        </div>
        <dl className="grid grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-white px-2 py-5 text-center lg:px-5 shadow-sm">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="whitespace-nowrap text-2xl font-bold text-brand md:text-3xl">{stat.value}</dd>
              <dd className="mt-1 text-xs text-zinc-600 md:text-sm">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
