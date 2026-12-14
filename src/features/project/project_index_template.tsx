import type { ClientProject } from "@/core/domain/client_project";
import { SITE_CONFIG } from "@/shared/config/site_config";
import { Button } from "@/shared/ui/button";
import { Eyebrow } from "@/shared/ui/eyebrow";
import { Fireflies } from "@/shared/ui/fireflies";
import { GiantWord } from "@/shared/ui/giant_word";
import { PerspectiveTunnel, type TunnelImage } from "@/shared/ui/perspective_tunnel";
import { StaticPicture } from "@/shared/ui/static_picture";
import { WhatsappIcon } from "@/shared/ui/whatsapp_icon";

interface ProjectIndexTemplateProps {
  projects: readonly ClientProject[];
  /** El marketplace de proyectos (features/portfolio), compuesto en la página. */
  marketplace: React.ReactNode;
}

/**
 * /proyectos: el túnel en perspectiva (las capturas reales vienen desde el
 * fondo con el scroll), el marketplace de proyectos (el mismo componente de la
 * landing, que la página pasa en `marketplace`) y un cierre con el orbe de luz en la pradera.
 */
export function ProjectIndexTemplate({ projects, marketplace }: ProjectIndexTemplateProps) {
  /* Intercaladas: una de cada proyecto por vuelta, y la de celular al final. */
  const tunnel_images: TunnelImage[] = [];
  for (let round = 0; round < 3; round++) {
    for (const project of projects) {
      const shot = project.detail.desktop_shots[round];
      if (shot) tunnel_images.push({ src: `${shot.src_base}.webp`, label: project.name });
    }
  }
  for (const project of projects) {
    tunnel_images.push({ src: `${project.detail.mobile_shot.src_base}.webp`, label: project.name, portrait: true });
  }

  return (
    <>
      <section aria-labelledby="proyectos-title">
        <PerspectiveTunnel images={tunnel_images}>
          <div>
            <Eyebrow className="justify-center">Proyectos Kodecol</Eyebrow>
            <h1
              id="proyectos-title"
              className="mt-[18px] font-display text-[clamp(48px,8.4vw,124px)] font-extrabold leading-[.95] tracking-[-0.045em] text-text-primary"
            >
              Hecho aquí.
              <em className="block font-serif text-[.82em] font-normal italic tracking-[-0.02em] text-green-200">
                Funcionando allá afuera.
              </em>
            </h1>
            <p className="mt-5 text-text-secondary">Baja para atravesar el trabajo.</p>
          </div>
        </PerspectiveTunnel>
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
