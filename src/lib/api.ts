import type { LeadPayload } from "@/types";

export async function submitLead(payload: LeadPayload): Promise<{ success: true }> {
  // TODO: replace this delay with fetch(import.meta.env.VITE_FORM_ENDPOINT, ...) when the endpoint is ready.
  await new Promise((resolve) => window.setTimeout(resolve, 900));
  if (!payload.phone) throw new Error("Phone is required");
  return { success: true };
}
