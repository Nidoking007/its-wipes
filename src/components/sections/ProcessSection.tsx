import { processSteps } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProcessSection() { return <section id="process" className="section"><Container><SectionHeading eyebrow="Процесс" title="От задачи до поставки — пять понятных шагов" /><ol className="process-list">{processSteps.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol></Container></section>; }
