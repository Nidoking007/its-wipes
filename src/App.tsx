import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { DirectionsSection } from "@/components/sections/DirectionsSection";
import { ApplicationsSection } from "@/components/sections/ApplicationsSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { MaterialsSection } from "@/components/sections/MaterialsSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { LeadFormSection } from "@/components/sections/LeadFormSection";

export default function App() { return <><a className="skip-link" href="#main">Перейти к содержимому</a><Header /><main id="main"><HeroSection /><DirectionsSection /><ApplicationsSection /><IndustriesSection /><MaterialsSection /><BenefitsSection /><ProcessSection /><TrustSection /><LeadFormSection /></main><Footer /></>; }
