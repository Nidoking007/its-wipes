import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { trackEvent } from "@/lib/analytics";

export function Footer() { return <footer id="contacts" className="footer"><Container>
  <div className="footer__top"><div><a className="logo logo--light" href="#top">ITS <b>Wipes</b></a><p>Профессиональные протирочные материалы<br />для промышленности и сервиса.</p></div><div className="footer__contacts">
    <a href="tel:+78002221807" onClick={() => trackEvent("phone_click", { source: "footer" })}><Phone />8 (800) 222-18-07</a>
    <a href="mailto:sales@itswipes.ru" onClick={() => trackEvent("email_click", { source: "footer" })}><Mail />sales@itswipes.ru</a>
    <span><MapPin />Россия, Санкт-Петербург, улица Савушкина, 126Б</span><a href="[MESSENGER_URL]" onClick={() => trackEvent("messenger_click", { source: "footer" })}><MessageCircle />Написать в мессенджер</a>
  </div></div>
  <div className="footer__legal"><span>[COMPANY_LEGAL_NAME]</span><div><a href="[PRIVACY_URL]">Политика конфиденциальности</a><a href="#">Реквизиты</a><a href="#">Основной сайт «ПромТехСнабжение»</a></div></div>
  <div className="footer__bottom"><span>© 2026 ITS Wipes. Все права защищены.</span><a href="#top">Наверх ↑</a></div>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "ITS Wipes", url: "https://itswipes.ru/", telephone: "+78002221807", email: "sales@itswipes.ru", address: "Россия, Санкт-Петербург, улица Савушкина, 126Б" }) }} />
  </Container></footer>; }
