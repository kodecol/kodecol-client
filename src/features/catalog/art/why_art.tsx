/*
  Ilustraciones de «Por qué Kodecol». Decorativas (aria-hidden): el texto que
  las explica vive en content.ts. Los colores son tokens --cat-* de catalog.css.
*/
/** Cuadrícula de plantillas grises con una sola pieza menta: ideas, no plantillas. */
export function WhyArtIdeas() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true" focusable="false">
    <defs>
    <linearGradient id="wg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--cat-mint-soft)"/><stop offset="1" stopColor="var(--cat-mint-mid)"/></linearGradient>
    <radialGradient id="wh1"><stop offset="0" stopColor="var(--cat-mint)" stopOpacity=".45"/><stop offset="1" stopColor="var(--cat-mint)" stopOpacity="0"/></radialGradient>
    </defs>
    <g className="tpl">
    <rect x="20" y="16" width="28" height="28" rx="7"/><rect x="56" y="16" width="28" height="28" rx="7"/><rect x="92" y="16" width="28" height="28" rx="7"/><rect x="128" y="16" width="28" height="28" rx="7"/><rect x="164" y="16" width="28" height="28" rx="7"/>
    <rect x="20" y="56" width="28" height="28" rx="7"/><rect x="56" y="56" width="28" height="28" rx="7"/><rect x="128" y="56" width="28" height="28" rx="7"/><rect x="164" y="56" width="28" height="28" rx="7"/>
    <rect x="20" y="96" width="28" height="28" rx="7"/><rect x="56" y="96" width="28" height="28" rx="7"/><rect x="92" y="96" width="28" height="28" rx="7"/><rect x="128" y="96" width="28" height="28" rx="7"/><rect x="164" y="96" width="28" height="28" rx="7"/>
    </g>
    <g className="tpl-l">
    <path d="M27 34h14M63 34h14M99 34h14M135 34h14M171 34h14M27 74h14M63 74h14M135 74h14M171 74h14M27 114h14M63 114h14M99 114h14M135 114h14M171 114h14"/>
    </g>
    <circle className="halo" cx="106" cy="70" r="46" fill="url(#wh1)"/>
    <g className="gem">
    <rect x="82" y="46" width="48" height="48" rx="13" fill="url(#wg1)"/>
    <path d="M106 56c1.6 8.6 5.4 12.4 14 14-8.6 1.6-12.4 5.4-14 14-1.6-8.6-5.4-12.4-14-14 8.6-1.6 12.4-5.4 14-14z" fill="var(--cat-bg)"/>
    </g>
    </svg>
  );
}


/** Curva que se dibuja de la visita a WhatsApp: dinámicas que convierten. */
export function WhyArtConversion() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true" focusable="false">
    <defs>
    <linearGradient id="wg2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="var(--cat-mint)" stopOpacity=".35"/><stop offset="1" stopColor="var(--cat-mint-soft)"/></linearGradient>
    <linearGradient id="wa2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-mint)" stopOpacity=".28"/><stop offset="1" stopColor="var(--cat-mint)" stopOpacity="0"/></linearGradient>
    </defs>
    <path className="grid-l" d="M16 36h188M16 70h188M16 104h188"/>
    <path className="area" d="M18 114C58 111 78 100 106 82S164 42 200 30V122H18z" fill="url(#wa2)"/>
    <path className="line" d="M18 114C58 111 78 100 106 82S164 42 200 30" pathLength="1" stroke="url(#wg2)"/>
    <circle className="pt" cx="18" cy="114" r="4"/>
    <circle className="pt" cx="106" cy="82" r="4"/>
    <circle className="end-halo" cx="200" cy="30" r="12"/>
    <circle className="end" cx="200" cy="30" r="6"/>
    <text x="18" y="134" className="lbl">Visita</text>
    <text x="96" y="134" className="lbl" textAnchor="middle">Interacción</text>
    <text x="204" y="134" className="lbl lbl-on" textAnchor="end">WhatsApp</text>
    </svg>
  );
}


/** Velocímetro que va de «Lenta» a «Kodecol»: calidad que se siente. */
export function WhyArtQuality() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true" focusable="false">
    <defs>
    <linearGradient id="wg3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="var(--cat-mint-mid)"/><stop offset="1" stopColor="var(--cat-mint-soft)"/></linearGradient>
    </defs>
    <path className="ticks" d="M30.0 118.0L22.0 118.0 M36.1 87.4L28.7 84.3 M53.4 61.4L47.8 55.8 M79.4 44.1L76.3 36.7 M110.0 38.0L110.0 30.0 M140.6 44.1L143.7 36.7 M166.6 61.4L172.2 55.8 M183.9 87.4L191.3 84.3 M190.0 118.0L198.0 118.0"/>
    <path className="g-track" d="M40 118a70 70 0 0 1 140 0"/>
    <path className="g-arc" d="M40 118a70 70 0 0 1 140 0" pathLength="1" stroke="url(#wg3)"/>
    <g className="needle"><path d="M110 118L110 62"/><circle cx="110" cy="118" r="9"/><circle cx="110" cy="118" r="3.5" className="hub"/></g>
    <text x="40" y="136" className="lbl" textAnchor="middle">Lenta</text>
    <text x="180" y="136" className="lbl lbl-on" textAnchor="middle">Kodecol</text>
    </svg>
  );
}
