import { ArrowRight, Check } from "lucide-react";
import { materials } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { openLeadForm } from "@/lib/lead-intent";

export function MaterialsSection() { return <section id="materials" className="section"><Container><SectionHeading eyebrow="Ассортимент" title="Основные группы протирочных материалов" description="На первом этапе мы показываем основные категории. Конкретный материал подбирается по задаче, поверхности, способу применения и требуемым характеристикам." /><div className="material-grid">{materials.map((item, index) => <article key={item.code} className="material-card"><div className={`material-visual material-visual--${index + 1}`}><span>{item.label}</span><i /></div><div className="material-card__body"><h3>{item.title}</h3><p>{item.description}</p><ul>{item.features.map((feature) => <li key={feature}><Check />{feature}</li>)}</ul><button type="button" className="text-link" onClick={() => openLeadForm({ sourceSection: "materials", selectedMaterial: item.title, intent: "material-selection" })}>Запросить подбор <ArrowRight /></button></div></article>)}</div>
  <div className="consultation-strip"><div><p className="eyebrow">Индивидуальный запрос</p><h3>Не нашли подходящую категорию?</h3><p>Опишите задачу — менеджер уточнит условия применения и предложит варианты.</p></div><Button type="button" variant="secondary" onClick={() => openLeadForm({ sourceSection: "materials-other", intent: "consultation" })}>Получить консультацию</Button></div>
</Container></section>; }
