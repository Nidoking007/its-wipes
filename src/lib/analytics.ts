export type AnalyticsEvent = "cta_click" | "phone_click" | "email_click" | "messenger_click" | "industry_select" | "material_select" | "form_start" | "form_submit_success" | "form_submit_error";

declare global { interface Window { ym?: (id: number, method: string, event: string, params?: Record<string, string>) => void } }

export function trackEvent(event: AnalyticsEvent, params: Record<string, string> = {}) {
  const metrikaId = Number(import.meta.env.VITE_METRIKA_ID);
  if (typeof window !== "undefined" && window.ym && Number.isFinite(metrikaId)) window.ym(metrikaId, "reachGoal", event, params);
}
