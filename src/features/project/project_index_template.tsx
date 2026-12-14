import { SITE_CONFIG } from "@/shared/config/site_config";
import { Button } from "@/shared/ui/button";
import { Eyebrow } from "@/shared/ui/eyebrow";
import { Fireflies } from "@/shared/ui/fireflies";
import { GiantWord } from "@/shared/ui/giant_word";
import { LiquidGlassCarousel, type LiquidGlassItem } from "@/shared/ui/liquid_glass_carousel";
import { StaticPicture } from "@/shared/ui/static_picture";
import { WhatsappIcon } from "@/shared/ui/whatsapp_icon";
import { PROJECT_INDEX_HERO } from "./index_content";

interface ProjectIndexTemplateProps {
  /** Pantallas del carrusel del héroe (las arma features/marketplace en la página). */
  hero_items: readonly LiquidGlassItem[];
  /** El marketplace de proyectos (features/marketplace), compuesto en la página. */
  marketplace: React.ReactNode;
}

/**
 * /proyectos: héroe con el carrusel de vidrio líquido (capturas reales de cada
 * sitio y demo), el marketplace de proyectos (el mismo componente de la landing,
 * que la página pasa en `marketplace`) y un cierre con el orbe de luz en la pradera.
 */
export function ProjectIndexTemplate({ hero_items, marketplace }: ProjectIndexTemplateProps) {
  const hero = PROJECT_INDEX_HERO;
  return (
    <>
      <section aria-labelledby="proyectos-title" className="relative isolate overflow-hidden pt-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[80%] bg-[radial-gradient(60%_55%_at_50%_45%,color-mix(in_srgb,var(--color-mint-500)_10%,transparent),transparent_70%)]"
        />
        <div className="mx-auto grid max-w-[1200px] justify-items-center px-6 text-center">
          <Eyebrow className="justify-center">{hero.eyebrow}</Eyebrow>
          <h1
            id="proyectos-title"
            className="mt-[18px] font-display text-[clamp(40px,5.4vw,84px)] font-extrabold leading-[.95] tracking-[-0.045em] text-text-primary"
          >
            {hero.title_lead}
            <em className="block font-serif text-[.82em] font-normal italic tracking-[-0.02em] text-green-200">
              {hero.title_accent}
            </em>
          </h1>
          <p className="mt-4 max-w-[56ch] text-text-secondary">{hero.description}</p>
        </div>
        <LiquidGlassCarousel
          items={hero_items}
          label={hero.carousel_label}
          open_label={hero.open_label}
          previous_label={hero.previous_label}
          next_label={hero.next_label}
          className="h-[440px] sm:h-[clamp(480px,calc(100svh-330px),640px)]"
        />
      </section>

      {marketplace}

      <div className="mx-auto max-w-[1200px] px-6">
        <section
          aria-labelledby="proyectos-cta-title"
          className="relative isolate mb-[120px] h-[clamp(640px,90svh,900px)] overflow-hidden rounded-[40px]"
        >
          <StaticPicture
            src_base="/images/scenes/cta_desktop"
            fallback_extension="jpg"
            width={1600}
            height={900}
            alt=""
            fill
            className="-z-10 object-cover object-[50%_70%]"
          />
          <Fireflies />
          <div className="relative grid justify-items-center gap-[18px] px-5 pt-[12%] text-center">
            <h2 id="proyectos-cta-title" className="sr-only">
              ¿El siguiente es el tuyo?
            </h2>
            <p aria-hidden className="font-serif text-[clamp(30px,3.6vw,54px)] italic leading-none text-cream-ink">
              ¿el siguiente
            </p>
            <GiantWord text="es el tuyo?" className="text-[clamp(70px,12vw,190px)]" />
            <p className="max-w-[54ch] text-lg text-green-100">
              Escríbenos qué vendes y dónde se te está escapando el cliente. Te decimos qué construiríamos.
            </p>
            <Button href={SITE_CONFIG.whatsapp_url} external>
              <WhatsappIcon size={20} />
              Hablemos por WhatsApp
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
