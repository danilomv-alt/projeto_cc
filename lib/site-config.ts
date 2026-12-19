export type NavLink = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "PetAmigo",
  tagline: "Cuidado com carinho de verdade",
  phone: "(11) 4002-8922",
  whatsappUrl: "https://wa.me/5511940028922",
  address: "Rua dos Bichos, 123 — Vila Feliz, São Paulo/SP",
  hours: ["Seg a Sex: 8h às 19h", "Sábado: 8h às 14h"],
  copyrightYear: 2026,
  nav: [
    { label: "Serviços", href: "#servicos" },
    { label: "Sobre", href: "#sobre" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" },
  ] as NavLink[],
};
