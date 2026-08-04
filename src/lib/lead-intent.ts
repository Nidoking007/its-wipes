import type { LeadIntentDetail } from "@/types";
import { trackEvent } from "./analytics";

export function openLeadForm(detail: LeadIntentDetail) {
  const event = detail.selectedIndustry ? "industry_select" : detail.selectedMaterial ? "material_select" : "cta_click";
  trackEvent(event, { source: detail.sourceSection });
  if (!document.querySelector("#lead-form")) {
    sessionStorage.setItem("its-pure-lead-intent", JSON.stringify(detail));
    window.location.assign("/#lead-form");
    return;
  }
  window.dispatchEvent(new CustomEvent<LeadIntentDetail>("lead-intent", { detail }));
  document.querySelector("#lead-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
