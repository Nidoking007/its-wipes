import { applications } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export function ApplicationsSection() { return <section id="applications" className="section"><Container><SectionHeading eyebrow="Применение" title="Решения для ежедневных и ответственных процессов" description="Протирочный материал должен соответствовать поверхности, типу загрязнения и требованиям конкретного процесса. Мы помогаем подобрать вариант под реальные условия эксплуатации." /><div className="application-grid">{applications.map(({ title, description, icon: Icon }, index) => <Card key={title} className="application-card"><span className="card-index">0{index + 1}</span><Icon className="application-card__icon" /><h3>{title}</h3><p>{description}</p></Card>)}</div></Container></section>; }
