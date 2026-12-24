import { render, screen, within } from "@testing-library/react";
import Home from "@/app/page";
import { siteConfig } from "@/lib/site-config";

describe("Home", () => {
  it("links every nav item to a section that exists", () => {
    const { container } = render(<Home />);
    const nav = screen.getByRole("navigation", { name: "Principal" });

    for (const { label, href } of siteConfig.nav) {
      expect(within(nav).getByRole("link", { name: label })).toHaveAttribute("href", href);
      expect(container.querySelector(href)).toBeInTheDocument();
    }
  });

  it("points the booking link to WhatsApp", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: "Agendar" })).toHaveAttribute(
      "href",
      siteConfig.whatsappUrl,
    );
  });
});
