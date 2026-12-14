import Image from "next/image";
import { StaticPicture } from "@/shared/ui/static_picture";
import { CatalogFolder } from "../catalog_folder";
import { CATALOG_HERO } from "../content";

const PRINT_CLASSES = ["p1", "p2", "p3", "p4"] as const;

/** Héroe del catálogo: la promesa y la carpeta de vidrio con cuatro trabajos reales. */
export function HeroSection() {
  const { folder } = CATALOG_HERO;

  return (
    <section id="inicio" className="hero" aria-labelledby="catalogo-titulo">
      <StaticPicture
        src_base="/images/scenes/cta_desktop"
        fallback_extension="jpg"
        alt=""
        width={1600}
        height={900}
        priority
        className="hero-bg"
      />
      <div className="hero-veil" aria-hidden />
      <div className="wrap">
        <div className="hero-copy">
          <p className="eb">{CATALOG_HERO.eyebrow}</p>
          <h1 id="catalogo-titulo" className="h1">
            {CATALOG_HERO.title_lead}{" "}
            <span className="serif serif-block">{CATALOG_HERO.title_accent}</span>
          </h1>
          <p className="lead">{CATALOG_HERO.lead}</p>
          <div className="ctas">
            <a className="btn btn-p" href={CATALOG_HERO.primary.href}>
              {CATALOG_HERO.primary.label}
            </a>
            <a className="btn btn-g" href={CATALOG_HERO.secondary.href}>
              {CATALOG_HERO.secondary.label}
            </a>
          </div>
        </div>

        <CatalogFolder open_label={folder.open_label} close_label={folder.close_label}>
          <span className="f-back" aria-hidden />
          <span className="f-tab" aria-hidden />
          <span className="f-paper" aria-hidden />
          {folder.prints.map((print, index) => (
            <span key={print.title} className={`f-print ${PRINT_CLASSES[index]}`}>
              <StaticPicture
                src_base={print.image_base}
                fallback_extension="jpg"
                alt={print.alt}
                width={400}
                height={250}
              />
              <span className="f-k">{print.kicker}</span>
              <span className="f-t">{print.title}</span>
            </span>
          ))}
          <span className="f-cover" aria-hidden>
            <span className="f-sheen" />
            <span className="f-clip" />
            <span className="f-head">
              <span className="f-title">{folder.title}</span>
              <span className="f-sub">{folder.lines[0]}</span>
              <span className="f-sub">{folder.lines[1]}</span>
            </span>
            <span className="f-foot">
              <span className="f-word">{folder.wordmark}</span>
              <Image src="/images/logo/isotipo-white-trim.png" alt="" width={511} height={534} />
            </span>
          </span>
          <span className="f-spine" aria-hidden />
        </CatalogFolder>
      </div>
    </section>
  );
}
