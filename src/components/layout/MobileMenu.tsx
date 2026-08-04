import { X } from "lucide-react";
import { navigation } from "@/data/site";
import { openLeadForm } from "@/lib/lead-intent";

interface Props { open: boolean; onClose: () => void }
export function MobileMenu({ open, onClose }: Props) {
  const isCatalog = window.location.pathname.replace(/\/+$/, "") === "/catalog";
  return <div className={`mobile-menu ${open ? "mobile-menu--open" : ""}`} aria-hidden={!open}>
    <div className="mobile-menu__top"><span className="logo logo--light">ITS <b>Pure</b></span><button type="button" className="icon-button" onClick={onClose} aria-label="Закрыть меню"><X /></button></div>
    <nav aria-label="Мобильная навигация"><a href="/catalog" aria-current={isCatalog ? "page" : undefined} onClick={onClose}>Каталог</a>{navigation.map(([label, id]) => <a key={id} href={isCatalog ? `/#${id}` : `#${id}`} onClick={onClose}>{label}</a>)}</nav>
    <button type="button" className="button button--primary" onClick={() => { onClose(); openLeadForm({ sourceSection: "mobile-menu", intent: "commercial-offer" }); }}>Запросить КП</button>
  </div>;
}
