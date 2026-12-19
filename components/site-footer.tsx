import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-orange-100 py-8">
      <p className="text-center text-sm text-zinc-500">
        © {siteConfig.copyrightYear} {siteConfig.name}. Feito com 🧡 para os pets.
      </p>
    </footer>
  );
}
