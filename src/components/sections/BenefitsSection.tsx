import { benefits } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BenefitsSection() { return <section id="benefits" className="section section--navy"><Container><SectionHeading light eyebrow="Преимущества" title="Не просто поставка, а подбор под задачу" /><div className="benefit-grid">{benefits.map(({ title, description, icon: Icon }, index) => <article key={title} className="benefit-card"><div><Icon /><span>0{index + 1}</span></div><h3>{title}</h3><p>{description}</p></article>)}</div></Container></section>; }
