import { ArrowDown, Check, Factory, Layers3, Ruler, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { openLeadForm } from "@/lib/lead-intent";

export function HeroSection() { return <section id="top" className="hero"><Container className="hero__grid">
  <div className="hero__content"><p className="eyebrow">Профессиональные решения для промышленности и сервиса</p><h1>Протирочные материалы для производственных и сервисных задач</h1><p className="hero__lead">Подбираем и поставляем салфетки в рулонах и пачках, пропитанные и специальные материалы для очистки, подготовки поверхностей и регулярного обслуживания оборудования.</p>
    <div className="hero__actions"><Button type="button" onClick={() => openLeadForm({ sourceSection: "hero", intent: "material-selection" })}>Подобрать материал <ArrowDown /></Button><Button type="button" variant="secondary" onClick={() => openLeadForm({ sourceSection: "hero", intent: "commercial-offer" })}>Запросить КП</Button></div>
    <ul className="hero__benefits">{["Подбор под отрасль и задачу", "Работа с юридическими лицами", "Документы и сертификаты"].map((item) => <li key={item}><Check />{item}</li>)}</ul><p className="hero__micro">Ответим на заявку, уточним условия применения и предложим подходящие варианты.</p>
  </div>
  <div className="hero-visual" role="img" aria-label="Профессиональные протирочные материалы в промышленной упаковке">
    <div className="hero-visual__meta"><span>ITS / INDUSTRIAL</span><span>01—04</span></div><div className="wipes-model"><span className="wipes-model__core" /><span className="wipes-model__sheet">PRO<br />WIPES</span></div>
    <div className="hero-visual__stats"><span><Factory />Для производства</span><span><Layers3 />4 группы материалов</span><span><Ruler />Подбор характеристик</span><span><ShieldCheck />Документы по запросу</span></div>
  </div>
</Container></section>; }
