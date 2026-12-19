type Service = {
  icon: string;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: "🛁",
    title: "Banho & Tosa",
    description: "Produtos hipoalergênicos, tosa higiênica ou na tesoura e perfume de cheirinho bom.",
  },
  {
    icon: "🩺",
    title: "Veterinário",
    description: "Consultas, vacinas e check-ups com profissionais que amam o que fazem.",
  },
  {
    icon: "🏡",
    title: "Hotelzinho",
    description: "Hospedagem segura e divertida, com monitoramento e muita brincadeira.",
  },
  {
    icon: "🦴",
    title: "Pet Shop",
    description: "Rações, petiscos, brinquedos e acessórios das melhores marcas.",
  },
];

export function ServicesSection() {
  return (
    <section id="servicos" className="scroll-mt-28 md:scroll-mt-16 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Nossos serviços</h2>
          <p className="mt-4 text-zinc-600">Tudo para o bem-estar do seu pet, do focinho ao rabinho.</p>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li
              key={service.title}
              className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <span aria-hidden="true" className="text-4xl">
                {service.icon}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
