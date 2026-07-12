import type { LeadIntentDetail } from "@/types";
import { trackEvent } from "./analytics";

export function openLeadForm(detail: LeadIntentDetail) {
  const event = detail.selectedIndustry ? "industry_select" : detail.selectedMaterial ? "material_select" : "cta_click";
  trackEvent(event, { source: detail.sourceSection });
  window.dispatchEvent(new CustomEvent<LeadIntentDetail>("lead-intent", { detail }));
  document.querySelector("#lead-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
