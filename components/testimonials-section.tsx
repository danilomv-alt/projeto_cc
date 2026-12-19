type Testimonial = {
  quote: string;
  author: string;
  pet: string;
};

const testimonials: Testimonial[] = [
  {
    quote: "A Mel volta do banho cheirosa e super tranquila. Atendimento impecável!",
    author: "Carla S.",
    pet: "tutora da Mel 🐩",
  },
  {
    quote: "Deixei o Thor no hotelzinho durante a viagem e recebi fotos todos os dias.",
    author: "Ricardo M.",
    pet: "tutor do Thor 🐕",
  },
  {
    quote: "Veterinários atenciosos e preço justo. Não troco por nada!",
    author: "Juliana P.",
    pet: "tutora da Luna 🐈",
  },
];

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="scroll-mt-28 md:scroll-mt-16 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-zinc-900">
          O que dizem os tutores
        </h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.author}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-orange-100 p-6">
                <blockquote className="leading-7 text-zinc-700">“{t.quote}”</blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-semibold text-zinc-900">{t.author}</span>
                  <span className="text-zinc-500"> — {t.pet}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
