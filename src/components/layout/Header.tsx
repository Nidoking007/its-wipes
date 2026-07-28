import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { openLeadForm } from "@/lib/lead-intent";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false); const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const update = () => setScrolled(window.scrollY > 16); update(); window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []);
  useEffect(() => { const close = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false); window.addEventListener("keydown", close); document.body.classList.toggle("menu-open", menuOpen); return () => { window.removeEventListener("keydown", close); document.body.classList.remove("menu-open"); }; }, [menuOpen]);
  return <><header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}><Container className="site-header__inner">
    <a className="logo" href="#top" aria-label="ITS Wipes — на главную">ITS <b>Wipes</b></a>
    <nav className="desktop-nav" aria-label="Основная навигация">{navigation.slice(0, 5).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
    <div className="header-actions"><a className="header-phone" href="tel:+78002221807" onClick={() => trackEvent("phone_click", { source: "header" })}>8 (800) 222-18-07</a><button type="button" className="button button--primary header-cta" onClick={() => openLeadForm({ sourceSection: "header", intent: "commercial-offer" })}>Запросить КП</button><button type="button" className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Открыть меню" aria-expanded={menuOpen}><Menu /></button></div>
  </Container></header><MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} /></>;
}
