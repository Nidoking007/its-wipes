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
import { CatalogPage } from "@/components/sections/CatalogPage";
import { NotFoundPage } from "@/components/sections/NotFoundPage";

export default function App() { const pathname = window.location.pathname.replace(/\/+$/, "") || "/"; const page = pathname === "/" ? <main id="main"><HeroSection /><DirectionsSection /><ApplicationsSection /><IndustriesSection /><MaterialsSection /><BenefitsSection /><ProcessSection /><TrustSection /><LeadFormSection /></main> : pathname === "/catalog" ? <><CatalogPage /><LeadFormSection /></> : <NotFoundPage />; return <><a className="skip-link" href="#main">Перейти к содержимому</a><Header />{page}<Footer /></>; }
