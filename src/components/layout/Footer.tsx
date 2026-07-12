import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { trackEvent } from "@/lib/analytics";

export function Footer() { return <footer id="contacts" className="footer"><Container>
  <div className="footer__top"><div><a className="logo logo--light" href="#top">ITS <b>Wipes</b></a><p>Профессиональные протирочные материалы<br />для промышленности и сервиса.</p></div><div className="footer__contacts">
    <a href="tel:[PHONE]" onClick={() => trackEvent("phone_click", { source: "footer" })}><Phone />[PHONE]</a>
    <a href="mailto:[EMAIL]" onClick={() => trackEvent("email_click", { source: "footer" })}><Mail />[EMAIL]</a>
    <span><MapPin />[ADDRESS]</span><a href="[MESSENGER_URL]" onClick={() => trackEvent("messenger_click", { source: "footer" })}><MessageCircle />Написать в мессенджер</a>
  </div></div>
  <div className="footer__legal"><span>[COMPANY_LEGAL_NAME]</span><div><a href="[PRIVACY_URL]">Политика конфиденциальности</a><a href="#">Реквизиты</a><a href="#">Основной сайт «ПромТехСнабжение»</a></div></div>
  <div className="footer__bottom"><span>© 2026 ITS Wipes. Все права защищены.</span><a href="#top">Наверх ↑</a></div>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "ITS Wipes", url: "https://itswipes.ru/", telephone: "[PHONE]", email: "[EMAIL]", address: "[ADDRESS]" }) }} />
  </Container></footer>; }
