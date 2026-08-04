import { Hand, Shirt, Sparkles, Wind } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { openLeadForm } from "@/lib/lead-intent";

const directions = [
  { title: "Протирочные материалы", description: "Салфетки в рулонах и пачках, пропитанные и специальные материалы для очистки и подготовки поверхностей.", icon: Sparkles, primary: true },
  { title: "Перчатки", description: "Профессиональные решения для защиты рук в производственных и сервисных процессах.", icon: Hand },
  { title: "Защитные комбинезоны", description: "Одноразовая и специализированная защитная одежда для производственных задач.", icon: Shirt },
  { title: "Респираторы", description: "Средства защиты органов дыхания для промышленного применения.", icon: Wind },
];

export function DirectionsSection() {
  return <section id="directions" className="section section--ice"><Container><SectionHeading eyebrow="Направления" title="Направления ITS Pure" description="Материалы и средства защиты для производственных, ремонтных и сервисных процессов." /><div className="directions-grid">{directions.map(({ title, description, icon: Icon, primary }) => <article key={title} className={`direction-card ${primary ? "direction-card--primary" : ""}`}><Icon className="direction-card__icon" /><h3>{title}</h3><p>{description}</p>{primary ? <a className="text-link" href="#materials">Перейти к материалам</a> : <button type="button" className="text-link" onClick={() => openLeadForm({ sourceSection: "directions", selectedMaterial: title, intent: "direction-selection" })}>Запросить решение</button>}</article>)}</div></Container></section>;
}
