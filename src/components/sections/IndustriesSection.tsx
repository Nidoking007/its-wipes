import { ArrowUpRight } from "lucide-react";
import { industries } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { openLeadForm } from "@/lib/lead-intent";

export function IndustriesSection() { return <section id="industries" className="section section--ice"><Container><SectionHeading eyebrow="Отраслевые решения" title="Подбираем материалы с учётом вашей отрасли" description="У разных производств свои требования к прочности, впитываемости, ворсистости, совместимости с составами и чистоте поверхности." /><div className="industry-grid">{industries.map((item, index) => <article key={item.code} className={`industry-card industry-card--${index + 1}`}><div className="industry-card__visual"><span>{item.label}</span><div className="industry-lines" /></div><div className="industry-card__body"><h3>{item.title}</h3><p>{item.description}</p><button type="button" className="text-link" onClick={() => openLeadForm({ sourceSection: "industries", selectedIndustry: item.title, intent: "industry-selection" })}>Подобрать решение <ArrowUpRight /></button></div></article>)}</div></Container></section>; }
