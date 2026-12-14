import type { NavLink } from "@/shared/config/site_config";
import { Footer } from "@/shared/ui/footer";
import { Navbar } from "@/shared/ui/navbar";
import { MAIN_CONTENT_ID } from "@/shared/ui/skip_link";
import { AutomationSection } from "./sections/automation_section";
import { ClientsSection } from "./sections/clients_section";
import { ComparisonSection } from "./sections/comparison_section";
import { CustomSection } from "./sections/custom_section";
import { FinalCtaSection } from "./sections/final_cta_section";
import { HeroSection } from "./sections/hero_section";
import { PlansSection } from "./sections/plans_section";
import { ProcessSection } from "./sections/process_section";
import { WhySection } from "./sections/why_section";

interface CatalogTemplateProps {
  /** Columna de servicios del footer, resuelta por el composition root. */
  service_links: readonly NavLink[];
}

/*
  Catálogo comercial. El orden es el aprobado en el canvas: promesa → prueba
  social → por qué → planes web → a la medida → automatización → la diferencia
  → forma de trabajo y condiciones → cierre.
*/
export function CatalogTemplate({ service_links }: CatalogTemplateProps) {
  return (
    <div className="cat">
      <Navbar current_href="/catalogo" />
      <main id={MAIN_CONTENT_ID}>
        <HeroSection />
        <ClientsSection />
        <WhySection />
        <PlansSection />
        <CustomSection />
        <AutomationSection />
        <ComparisonSection />
        <ProcessSection />
        <FinalCtaSection />
      </main>
      <Footer service_links={service_links} />
    </div>
  );
}
