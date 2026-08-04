import type { LucideIcon } from "lucide-react";

export interface Application { title: string; description: string; icon: LucideIcon }
export interface Industry { title: string; description: string; code: string; label: string }
export interface Material { title: string; description: string; features: string[]; code: string; label: string }
export interface Benefit { title: string; description: string; icon: LucideIcon }
export interface ProcessStep { title: string; description: string }

export interface LeadPayload {
  name: string; company: string; phone: string; email?: string; industry?: string;
  request: string; comment?: string; privacyConsent: boolean; sourceSection: string;
  selectedIndustry?: string; selectedMaterial?: string; intent: string;
}

export interface LeadIntentDetail { sourceSection: string; selectedIndustry?: string; selectedMaterial?: string; intent?: string; requestText?: string }
