import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Container } from "@/components/ui/Container";
import { submitLead } from "@/lib/api";
import { trackEvent } from "@/lib/analytics";
import type { LeadIntentDetail, LeadPayload } from "@/types";

const schema = z.object({
  name: z.string().trim().min(2, "Укажите имя"), company: z.string().trim().min(2, "Укажите компанию"),
  phone: z.string().min(11, "Укажите полный номер телефона"), email: z.union([z.literal(""), z.email("Проверьте адрес электронной почты")]),
  industry: z.string(), request: z.string().trim().min(5, "Кратко опишите, что нужно подобрать"), comment: z.string(),
  privacyConsent: z.boolean().refine(Boolean, "Необходимо согласие на обработку данных"), sourceSection: z.string(),
  selectedIndustry: z.string(), selectedMaterial: z.string(), intent: z.string(),
});
type LeadFormValues = z.infer<typeof schema>;

const defaults: LeadFormValues = { name: "", company: "", phone: "", email: "", industry: "", request: "", comment: "", privacyConsent: false, sourceSection: "direct", selectedIndustry: "", selectedMaterial: "", intent: "material-selection" };

function formatPhone(value: string) { const digits = value.replace(/\D/g, "").replace(/^8/, "7").slice(0, 11); const body = digits.startsWith("7") ? digits.slice(1) : digits; let result = "+7"; if (body.length) result += ` (${body.slice(0, 3)}`; if (body.length >= 3) result += ")"; if (body.length > 3) result += ` ${body.slice(3, 6)}`; if (body.length > 6) result += `-${body.slice(6, 8)}`; if (body.length > 8) result += `-${body.slice(8, 10)}`; return result; }

export function LeadFormSection() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting }, reset } = useForm<LeadFormValues>({ resolver: zodResolver(schema), defaultValues: defaults });
  useEffect(() => { const applyIntent = (detail: LeadIntentDetail) => { setValue("sourceSection", detail.sourceSection); setValue("selectedIndustry", detail.selectedIndustry ?? ""); setValue("selectedMaterial", detail.selectedMaterial ?? ""); setSelectedMaterial(detail.selectedMaterial ?? ""); setValue("intent", detail.intent ?? "material-selection"); if (detail.selectedIndustry) setValue("industry", detail.selectedIndustry); if (detail.requestText) setValue("request", detail.requestText, { shouldValidate: true }); setStatus("idle"); }; const update = (event: Event) => applyIntent((event as CustomEvent<LeadIntentDetail>).detail); const stored = sessionStorage.getItem("its-pure-lead-intent"); if (stored) { try { applyIntent(JSON.parse(stored) as LeadIntentDetail); } finally { sessionStorage.removeItem("its-pure-lead-intent"); } } window.addEventListener("lead-intent", update); return () => window.removeEventListener("lead-intent", update); }, [setValue]);
  const onStart = (event: React.FocusEvent<HTMLFormElement>) => { if (!event.currentTarget.dataset.started) { event.currentTarget.dataset.started = "true"; trackEvent("form_start", { source: "lead-form" }); } };
  const onSubmit = async (values: LeadFormValues) => { setStatus("idle"); try { await submitLead(values as LeadPayload); trackEvent("form_submit_success", { source: values.sourceSection }); setStatus("success"); reset(defaults); setSelectedMaterial(""); } catch { trackEvent("form_submit_error", { source: values.sourceSection }); setStatus("error"); } };
  return <section id="lead-form" className="section lead-section"><Container className="lead-layout"><div className="lead-intro"><p className="eyebrow">Подбор материала</p><h2>Расскажите о задаче — подготовим варианты и коммерческое предложение</h2><p>Чем подробнее вы опишете условия применения, тем точнее будет первичный подбор.</p><div className="lead-promise"><span>01</span><p><b>Разберём задачу</b><br />Уточним поверхность, загрязнение и объём.</p><span>02</span><p><b>Предложим варианты</b><br />Подготовим понятное предложение для согласования.</p></div></div>
    <form className="lead-form" onSubmit={handleSubmit(onSubmit)} onFocus={onStart} noValidate>
      <div className="form-grid"><Field label="Имя*" error={errors.name?.message}><input autoComplete="name" {...register("name")} /></Field><Field label="Компания*" error={errors.company?.message}><input autoComplete="organization" {...register("company")} /></Field>
      <Field label="Телефон*" error={errors.phone?.message}><input type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 (___) ___-__-__" {...register("phone")} onChange={(e) => setValue("phone", formatPhone(e.target.value), { shouldValidate: true })} /></Field><Field label="Email" error={errors.email?.message}><input type="email" autoComplete="email" placeholder="name@company.ru" {...register("email")} /></Field></div>
      <Field label="Отрасль" error={errors.industry?.message}><select {...register("industry")}><option value="">Выберите отрасль</option>{["Автомобилестроение и транспорт", "Вагонстроение и вагоноремонт", "Авиастроение и авиаремонт", "Судостроение и судоремонт", "HoReCa", "Другая отрасль"].map((item) => <option key={item}>{item}</option>)}</select></Field>
      {selectedMaterial && <p className="lead-selection" role="status">Вы выбрали: <b>{selectedMaterial}</b></p>}<Field label="Что нужно подобрать?*" error={errors.request?.message}><textarea rows={5} placeholder="Например: требуется материал для удаления масла с металлических деталей перед окраской, расход около 20 рулонов в месяц." {...register("request")} /></Field>
      <Field label="Комментарий" error={errors.comment?.message}><textarea rows={3} placeholder="Дополнительные требования, объём или сроки" {...register("comment")} /></Field>
      <input type="hidden" {...register("sourceSection")} /><input type="hidden" {...register("selectedIndustry")} /><input type="hidden" {...register("selectedMaterial")} /><input type="hidden" {...register("intent")} />
      <label className={`checkbox ${errors.privacyConsent ? "checkbox--error" : ""}`}><input type="checkbox" {...register("privacyConsent")} /><span>Согласен с <a href="[PRIVACY_URL]">политикой конфиденциальности</a> и обработкой персональных данных*</span></label>{errors.privacyConsent && <span className="field-error">{errors.privacyConsent.message}</span>}
      <button type="submit" className="button button--primary submit-button" disabled={isSubmitting}>{isSubmitting ? "Отправляем заявку…" : <>Получить консультацию по материалам <Send /></>}</button><p className="form-micro">Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.</p>
      {status === "success" && <div className="form-status form-status--success" role="status"><CheckCircle2 /><b>Спасибо! Заявка отправлена. Мы свяжемся с вами, чтобы уточнить задачу.</b></div>}{status === "error" && <div className="form-status form-status--error" role="alert"><b>Не удалось отправить заявку. Позвоните нам по номеру 8 (800) 222-18-07 или напишите на sales@its-pure.ru.</b></div>}
    </form></Container></section>;
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactElement }) { return <label className={`field ${error ? "field--error" : ""}`}><span>{label}</span>{children}{error && <small className="field-error">{error}</small>}</label>; }
