import { ArrowRight, Check } from "lucide-react";
import { materials } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { openLeadForm } from "@/lib/lead-intent";

const materialImages: Record<string, { src: string; alt: string }> = {
  rolls: { src: "/images/material-rolls.png", alt: "Протирочные салфетки в рулонах" },
  packs: { src: "/images/material-packs.png", alt: "Протирочные салфетки в пачках" },
  preimpregnated: { src: "/images/material-preimpregnated.png", alt: "Пропитанные протирочные салфетки" },
  special: { src: "/images/material-special.png", alt: "Специальные протирочные салфетки" },
};

export function MaterialsSection() { return <section id="materials" className="section"><Container><SectionHeading eyebrow="Ассортимент" title="Протирочные материалы — ключевое направление ITS Pure" description="На первом этапе мы показываем основные категории. Конкретный материал подбирается по задаче, поверхности, способу применения и требуемым характеристикам." /><div className="material-grid">{materials.map((item) => { const image = materialImages[item.code]; return <article key={item.code} className="material-card"><div className="material-visual"><img src={image.src} alt={image.alt} loading="lazy" decoding="async" /><span>{item.label}</span></div><div className="material-card__body"><h3>{item.title}</h3><p>{item.description}</p><ul>{item.features.map((feature) => <li key={feature}><Check />{feature}</li>)}</ul><button type="button" className="text-link" onClick={() => openLeadForm({ sourceSection: "materials", selectedMaterial: item.title, intent: "material-selection" })}>Запросить подбор <ArrowRight /></button></div></article>; })}</div>
  <div className="materials-catalog-link"><a className="button button--primary" href="/catalog">Смотреть весь каталог <ArrowRight /></a></div><div className="consultation-strip"><div><p className="eyebrow">Индивидуальный запрос</p><h3>Не нашли подходящую категорию?</h3><p>Опишите задачу — менеджер уточнит условия применения и предложит варианты.</p></div><Button type="button" variant="secondary" onClick={() => openLeadForm({ sourceSection: "materials-other", intent: "consultation" })}>Получить консультацию</Button></div>
</Container></section>; }
