import type { CSSProperties } from "react";

/* Retardo escalonado de la animación de entrada (ver catalog.css: --g × 70 ms). */
const g = (step: number) => ({ "--g": step }) as CSSProperties;

/*
  Ilustraciones de «Forma de trabajo», dibujadas para Kodecol (no son el arte
  del componente de referencia). Se animan cuando su panel tiene la clase
  `.on`: primero los trazos, luego los rellenos y por último las etiquetas.
  Decorativas (aria-hidden): el texto del paso vive en content.ts.
*/

/** Paso 1 · videollamada, reloj de 30 min y objetivos. */
export function StepArtDiagnosis() {
  return (
    <svg viewBox="0 0 480 300" aria-hidden="true" focusable="false">
    <defs>
    <pattern id="ht0" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="var(--cat-phosphor)"/></pattern>
    <pattern id="gd0" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r=".8" fill="var(--cat-phosphor)" fillOpacity=".09"/></pattern>
    <linearGradient id="pg0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-panel)"/><stop offset=".45" stopColor="var(--cat-panel-2)"/><stop offset="1" stopColor="var(--cat-panel-3)"/></linearGradient>
    <linearGradient id="pk0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-screen)"/><stop offset="1" stopColor="var(--cat-screen-2)"/></linearGradient>
    <linearGradient id="mg0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--cat-mint-light)"/><stop offset=".55" stopColor="var(--cat-mint)"/><stop offset="1" stopColor="var(--cat-mint-shade)"/></linearGradient>
    <linearGradient id="ar0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-mint)" stopOpacity=".38"/><stop offset="1" stopColor="var(--cat-mint)" stopOpacity="0"/></linearGradient>
    <radialGradient id="gl0"><stop offset="0" stopColor="var(--cat-mint)" stopOpacity=".45"/><stop offset="1" stopColor="var(--cat-mint)" stopOpacity="0"/></radialGradient>
    <radialGradient id="vg0" cx=".5" cy=".5" r=".6"><stop offset=".55" stopColor="var(--cat-black)" stopOpacity="0"/><stop offset="1" stopColor="var(--cat-bg)" stopOpacity=".9"/></radialGradient>
    <filter id="bl0" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <rect className="fpan" style={g(0)} width="480" height="300" fill="url(#gd0)"/>
    <rect width="480" height="300" fill="url(#vg0)"/><ellipse className="fpan" style={g(1)} cx="164" cy="222" rx="124" ry="7" fill="var(--cat-black)" fillOpacity=".55" filter="url(#bl0)"/><ellipse className="fpan" style={g(1)} cx="372" cy="184" rx="44" ry="7" fill="var(--cat-black)" fillOpacity=".55" filter="url(#bl0)"/>
    <g className="float">
    <rect className="fpan" style={g(1)} x="56" y="54" width="216" height="142" rx="11" fill="url(#pg0)"/>
    <path className="dl" style={g(0)} d="M67 54h194a11 11 0 0 1 11 11v131H56V65a11 11 0 0 1 11-11z" pathLength="1"/>
    <rect className="fpan" style={g(2)} x="65" y="63" width="198" height="124" rx="5" fill="url(#pk0)"/>
    <path className="dl" style={g(1)} d="M70 63h188a5 5 0 0 1 5 5v119H65V68a5 5 0 0 1 5-5z" pathLength="1"/>
    <circle className="fm" style={g(3)} cx="164" cy="58.5" r="1.6"/>
    <circle className="fpan" style={g(3)} cx="140" cy="108" r="21" fill="url(#ht0)" fillOpacity=".55"/>
    <path className="dl" style={g(3)} d="M140 87a21 21 0 1 1 0 42a21 21 0 1 1 0-42z" pathLength="1"/>
    <path className="fpan" style={g(4)} d="M102 187c3-30 20-44 38-44s35 14 38 44z" fill="url(#ht0)" fillOpacity=".3"/>
    <path className="dl" style={g(4)} d="M102 187c3-30 20-44 38-44s35 14 38 44" pathLength="1"/>
    <rect className="fpan" style={g(5)} x="200" y="71" width="55" height="40" rx="5" fill="var(--cat-screen-tile)"/>
    <path className="dm" style={g(5)} d="M205 71h45a5 5 0 0 1 5 5v30a5 5 0 0 1-5 5h-45a5 5 0 0 1-5-5V76a5 5 0 0 1 5-5z" pathLength="1"/>
    <circle className="fpan" style={g(6)} cx="227.5" cy="86" r="7" fill="url(#ht0)" fillOpacity=".6"/>
    <path className="dm" style={g(6)} d="M216 111c2-9 6-13 11.5-13s9.5 4 11.5 13" pathLength="1"/>
    <rect className="fpan" style={g(6)} x="186" y="160" width="68" height="20" rx="10" fill="var(--cat-bg)" fillOpacity=".85"/>
    <path className="dl" style={g(6)} d="M196 160h48a10 10 0 0 1 0 20h-48a10 10 0 0 1 0-20z" pathLength="1"/>
    <circle className="fpan" style={g(7)} cx="202" cy="170" r="5" fill="var(--cat-phosphor)" fillOpacity=".18"/><circle className="fpan" style={g(7.4)} cx="220" cy="170" r="5" fill="var(--cat-phosphor)" fillOpacity=".18"/><circle className="fm" style={g(7.8)} cx="238" cy="170" r="5"/>
    <circle className="fm rec" style={g(7)} cx="78" cy="76" r="3"/>
    <path className="fpan" style={g(2)} d="M36 196h256l-12 16H48z" fill="url(#pg0)"/>
    <path className="dl" style={g(2)} d="M36 196h256l-12 16H48zM144 200h40" pathLength="1"/>
    <path className="fpan" style={g(3)} d="M70 200h188l-4 6H74z" fill="url(#ht0)" fillOpacity=".35"/>
    </g>
    <circle className="fpan" style={g(4)} cx="372" cy="110" r="60" fill="url(#gl0)"/>
    <g className="float f2">
    <circle className="fpan" style={g(4)} cx="372" cy="110" r="44" fill="url(#pg0)"/>
    <path className="dl" style={g(4)} d="M372 66a44 44 0 1 1 0 88a44 44 0 1 1 0-88z" pathLength="1"/>
    <path className="dl" style={g(5)} d="M372 72v6M410 110h-6M372 148v-6M334 110h6M391 77.1l-2 3.5M404.9 91l-3.5 2M404.9 129l-3.5-2M391 142.9l-2-3.5M353 142.9l2-3.5M339.1 129l3.5-2M339.1 91l3.5 2M353 77.1l2 3.5" pathLength="1"/>
    <path className="dm thick" style={g(6)} d="M372 58a52 52 0 0 1 0 104" pathLength="1"/>
    <circle className="fm" style={g(8)} cx="372" cy="162" r="4.5"/>
    <path className="dl" style={g(7)} d="M372 110V84M372 110l17 11" pathLength="1"/>
    <circle className="fm" style={g(8)} cx="372" cy="110" r="4.5"/>
    </g>
    <g className="float f3">
    <rect className="fpan" style={g(6)} x="290" y="196" width="152" height="36" rx="18" fill="url(#pg0)"/>
    <path className="dl" style={g(6)} d="M308 196h116a18 18 0 0 1 0 36H308a18 18 0 0 1 0-36z" pathLength="1"/>
    <path className="dl" style={g(7)} d="M306 209h88M306 219h60" pathLength="1"/>
    <rect className="fmint" style={g(8)} x="344" y="240" width="92" height="30" rx="15"/>
    <circle className="typ" style={g(9)} cx="374" cy="255" r="3.2"/><circle className="typ t2" style={g(9)} cx="390" cy="255" r="3.2"/><circle className="typ t3" style={g(9)} cx="406" cy="255" r="3.2"/>
    </g>
    <path className="dd" style={g(8)} d="M118 44v14"/><g className="chip" style={g(8)}><rect x="76" y="22" width="84" height="22" rx="11"/><text x="118" y="36.5" textAnchor="middle">Llamada</text></g><path className="dd" style={g(8)} d="M372 46v10"/><g className="chip" style={g(8)}><rect x="338" y="24" width="68" height="22" rx="11"/><text x="372" y="38.5" textAnchor="middle">30 min</text></g><path className="dd" style={g(9)} d="M300 255h42"/><g className="chip" style={g(9)}><rect x="212" y="244" width="86" height="22" rx="11"/><text x="255" y="258.5" textAnchor="middle">Objetivos</text></g>
    </svg>
  );
}

/** Paso 2 · propuesta con concepto, alcance, tiempos y precio cerrado. */
export function StepArtProposal() {
  return (
    <svg viewBox="0 0 480 300" aria-hidden="true" focusable="false">
    <defs>
    <pattern id="ht1" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="var(--cat-phosphor)"/></pattern>
    <pattern id="gd1" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r=".8" fill="var(--cat-phosphor)" fillOpacity=".09"/></pattern>
    <linearGradient id="pg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-panel)"/><stop offset=".45" stopColor="var(--cat-panel-2)"/><stop offset="1" stopColor="var(--cat-panel-3)"/></linearGradient>
    <linearGradient id="pk1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-screen)"/><stop offset="1" stopColor="var(--cat-screen-2)"/></linearGradient>
    <linearGradient id="mg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--cat-mint-light)"/><stop offset=".55" stopColor="var(--cat-mint)"/><stop offset="1" stopColor="var(--cat-mint-shade)"/></linearGradient>
    <linearGradient id="ar1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-mint)" stopOpacity=".38"/><stop offset="1" stopColor="var(--cat-mint)" stopOpacity="0"/></linearGradient>
    <radialGradient id="gl1"><stop offset="0" stopColor="var(--cat-mint)" stopOpacity=".45"/><stop offset="1" stopColor="var(--cat-mint)" stopOpacity="0"/></radialGradient>
    <radialGradient id="vg1" cx=".5" cy=".5" r=".6"><stop offset=".55" stopColor="var(--cat-black)" stopOpacity="0"/><stop offset="1" stopColor="var(--cat-bg)" stopOpacity=".9"/></radialGradient>
    <filter id="bl1" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <rect className="fpan" style={g(0)} width="480" height="300" fill="url(#gd1)"/>
    <rect width="480" height="300" fill="url(#vg1)"/><ellipse className="fpan" style={g(1)} cx="240" cy="270" rx="110" ry="7" fill="var(--cat-black)" fillOpacity=".55" filter="url(#bl1)"/><ellipse className="fpan" style={g(1)} cx="84" cy="268" rx="34" ry="7" fill="var(--cat-black)" fillOpacity=".55" filter="url(#bl1)"/>
    <g className="float">
    <g transform="rotate(-7 230 150)">
    <rect className="fpan" style={g(0)} x="150" y="34" width="156" height="226" rx="10" fill="url(#pk1)"/>
    <path className="dl" style={g(0)} d="M160 34h136a10 10 0 0 1 10 10v206a10 10 0 0 1-10 10H160a10 10 0 0 1-10-10V44a10 10 0 0 1 10-10z" pathLength="1"/>
    </g>
    <rect className="fpan" style={g(1)} x="172" y="26" width="160" height="240" rx="11" fill="url(#pg1)"/>
    <path className="dl" style={g(1)} d="M183 26h138a11 11 0 0 1 11 11v218a11 11 0 0 1-11 11H183a11 11 0 0 1-11-11V37a11 11 0 0 1 11-11z" pathLength="1"/>
    <rect className="fpan" style={g(2)} x="188" y="42" width="16" height="16" rx="5" fill="url(#mg1)"/>
    <rect className="fpan" style={g(2)} x="210" y="44" width="72" height="5" rx="2.5" fill="var(--cat-phosphor)" fillOpacity=".75"/>
    <rect className="fpan" style={g(2)} x="210" y="53" width="44" height="4" rx="2" fill="var(--cat-phosphor)" fillOpacity=".3"/>
    <path className="dl" style={g(2)} d="M188 68h128" pathLength="1"/>
    <rect className="fpan" style={g(3)} x="188" y="78" width="128" height="46" rx="7" fill="url(#ht1)" fillOpacity=".35"/>
    <path className="dl" style={g(3)} d="M195 78h114a7 7 0 0 1 7 7v32a7 7 0 0 1-7 7H195a7 7 0 0 1-7-7V85a7 7 0 0 1 7-7z" pathLength="1"/>
    <path className="dm" style={g(4)} d="M196 118l18-17 13 11 11-8 19 14" pathLength="1"/>
    <circle className="fm" style={g(5)} cx="296" cy="92" r="5"/>
    <rect className="fpan" style={g(4)} x="188" y="136" width="11" height="11" rx="3" fill="var(--cat-mint)" fillOpacity=".16"/><path className="dl" style={g(4)} d="M191 136h5a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3z" pathLength="1"/><path className="dm" style={g(5)} d="M190.5 141.5l2.6 2.6 4.4-5" pathLength="1"/><path className="dl" style={g(5)} d="M207 141.5h92" pathLength="1"/>
    <rect className="fpan" style={g(5)} x="188" y="154" width="11" height="11" rx="3" fill="var(--cat-mint)" fillOpacity=".16"/><path className="dl" style={g(5)} d="M191 154h5a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3z" pathLength="1"/><path className="dm" style={g(6)} d="M190.5 159.5l2.6 2.6 4.4-5" pathLength="1"/><path className="dl" style={g(6)} d="M207 159.5h76" pathLength="1"/>
    <rect className="fpan" style={g(6)} x="188" y="172" width="11" height="11" rx="3" fill="var(--cat-mint)" fillOpacity=".16"/><path className="dl" style={g(6)} d="M191 172h5a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3z" pathLength="1"/><path className="dm" style={g(7)} d="M190.5 177.5l2.6 2.6 4.4-5" pathLength="1"/><path className="dl" style={g(7)} d="M207 177.5h86" pathLength="1"/>
    <rect className="fpan" style={g(7)} x="188" y="196" width="40" height="6" rx="3" fill="url(#mg1)"/>
    <rect className="fpan" style={g(7.5)} x="232" y="196" width="40" height="6" rx="3" fill="url(#mg1)"/>
    <rect className="fpan" style={g(8)} x="276" y="196" width="40" height="6" rx="3" fill="var(--cat-phosphor)" fillOpacity=".14"/>
    <rect className="fpan" style={g(8)} x="188" y="216" width="128" height="34" rx="9" fill="url(#mg1)"/>
    <text className="tin" x="252" y="237.5" textAnchor="middle">Precio cerrado</text>
    </g>
    <g transform="rotate(-32 84 176)"><g className="float f2">
    <rect className="fpan" style={g(5)} x="76" y="94" width="17" height="132" rx="8.5" fill="url(#pg1)"/>
    <path className="dl" style={g(5)} d="M84.5 94a8.5 8.5 0 0 1 8.5 8.5V226H76V102.5a8.5 8.5 0 0 1 8.5-8.5z" pathLength="1"/>
    <rect className="fpan" style={g(6)} x="76" y="116" width="17" height="9" fill="url(#mg1)"/>
    <path className="dl" style={g(6)} d="M91 102v38" pathLength="1"/>
    <path className="fpan" style={g(6)} d="M76 226l8.5 24 8.5-24z" fill="url(#ht1)" fillOpacity=".5"/>
    <path className="dl" style={g(6)} d="M76 226l8.5 24 8.5-24M81.5 242h6" pathLength="1"/>
    </g></g>
    <circle className="fo" style={g(9)} cx="332" cy="101" r="3.5"/><path className="dd" style={g(9)} d="M336 101h22"/><g className="chip" style={g(9)}><rect x="360" y="90" width="82" height="22" rx="11"/><text x="401" y="104.5" textAnchor="middle">Concepto</text></g><circle className="fo" style={g(9.5)} cx="332" cy="160" r="3.5"/><path className="dd" style={g(9.5)} d="M336 160h22"/><g className="chip" style={g(9.5)}><rect x="360" y="149" width="78" height="22" rx="11"/><text x="399" y="163.5" textAnchor="middle">Alcance</text></g><circle className="fo" style={g(10)} cx="332" cy="199" r="3.5"/><path className="dd" style={g(10)} d="M336 199h22"/><g className="chip" style={g(10)}><rect x="360" y="188" width="78" height="22" rx="11"/><text x="399" y="202.5" textAnchor="middle">Tiempos</text></g><circle className="fo" style={g(10.5)} cx="332" cy="233" r="3.5"/><path className="dd" style={g(10.5)} d="M336 233h22"/><g className="chip" style={g(10.5)}><rect x="360" y="222" width="72" height="22" rx="11"/><text x="396" y="236.5" textAnchor="middle">Precio</text></g>
    </svg>
  );
}

/** Paso 3 · sitio en construcción, editor de código y semanas. */
export function StepArtBuild() {
  return (
    <svg viewBox="0 0 480 300" aria-hidden="true" focusable="false">
    <defs>
    <pattern id="ht2" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="var(--cat-phosphor)"/></pattern>
    <pattern id="gd2" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r=".8" fill="var(--cat-phosphor)" fillOpacity=".09"/></pattern>
    <linearGradient id="pg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-panel)"/><stop offset=".45" stopColor="var(--cat-panel-2)"/><stop offset="1" stopColor="var(--cat-panel-3)"/></linearGradient>
    <linearGradient id="pk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-screen)"/><stop offset="1" stopColor="var(--cat-screen-2)"/></linearGradient>
    <linearGradient id="mg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--cat-mint-light)"/><stop offset=".55" stopColor="var(--cat-mint)"/><stop offset="1" stopColor="var(--cat-mint-shade)"/></linearGradient>
    <linearGradient id="ar2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-mint)" stopOpacity=".38"/><stop offset="1" stopColor="var(--cat-mint)" stopOpacity="0"/></linearGradient>
    <radialGradient id="gl2"><stop offset="0" stopColor="var(--cat-mint)" stopOpacity=".45"/><stop offset="1" stopColor="var(--cat-mint)" stopOpacity="0"/></radialGradient>
    <radialGradient id="vg2" cx=".5" cy=".5" r=".6"><stop offset=".55" stopColor="var(--cat-black)" stopOpacity="0"/><stop offset="1" stopColor="var(--cat-bg)" stopOpacity=".9"/></radialGradient>
    <filter id="bl2" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <rect className="fpan" style={g(0)} width="480" height="300" fill="url(#gd2)"/>
    <rect width="480" height="300" fill="url(#vg2)"/><ellipse className="fpan" style={g(1)} cx="170" cy="226" rx="128" ry="7" fill="var(--cat-black)" fillOpacity=".55" filter="url(#bl2)"/><ellipse className="fpan" style={g(1)} cx="370" cy="240" rx="80" ry="7" fill="var(--cat-black)" fillOpacity=".55" filter="url(#bl2)"/>
    <g className="float">
    <rect className="fpan" style={g(0)} x="34" y="22" width="272" height="194" rx="12" fill="url(#pg2)"/>
    <path className="dl" style={g(0)} d="M46 22h248a12 12 0 0 1 12 12v170a12 12 0 0 1-12 12H46a12 12 0 0 1-12-12V34a12 12 0 0 1 12-12z" pathLength="1"/>
    <path className="dl" style={g(1)} d="M34 46h272" pathLength="1"/>
    <circle className="fpan" style={g(1)} cx="48" cy="34" r="3" fill="var(--cat-phosphor)" fillOpacity=".3"/><circle className="fpan" style={g(1)} cx="59" cy="34" r="3" fill="var(--cat-phosphor)" fillOpacity=".3"/><circle className="fpan" style={g(1)} cx="70" cy="34" r="3" fill="var(--cat-phosphor)" fillOpacity=".3"/>
    <rect className="fpan" style={g(1)} x="98" y="28" width="150" height="12" rx="6" fill="var(--cat-bg)" fillOpacity=".7"/>
    <path className="dl" style={g(1)} d="M104 28h138a6 6 0 0 1 0 12H104a6 6 0 0 1 0-12z" pathLength="1"/>
    <path className="dm" style={g(2)} d="M108 36.5v-2.5h5v2.5zM109 34v-1.5a1.5 1.5 0 0 1 3 0V34" pathLength="1"/>
    <rect className="fpan" style={g(2)} x="118" y="32.5" width="56" height="3" rx="1.5" fill="var(--cat-phosphor)" fillOpacity=".35"/>
    <rect className="fpan" style={g(2)} x="48" y="56" width="244" height="82" rx="8" fill="url(#ht2)" fillOpacity=".3"/>
    <path className="dl" style={g(2)} d="M56 56h228a8 8 0 0 1 8 8v66a8 8 0 0 1-8 8H56a8 8 0 0 1-8-8V64a8 8 0 0 1 8-8z" pathLength="1"/>
    <rect className="fpan" style={g(3)} x="62" y="70" width="116" height="9" rx="4.5" fill="var(--cat-phosphor)" fillOpacity=".85"/>
    <rect className="fpan" style={g(3.5)} x="62" y="84" width="84" height="9" rx="4.5" fill="var(--cat-phosphor)" fillOpacity=".85"/>
    <rect className="fpan" style={g(4)} x="62" y="100" width="100" height="4" rx="2" fill="var(--cat-phosphor)" fillOpacity=".3"/>
    <rect className="fpan" style={g(4.5)} x="62" y="114" width="56" height="14" rx="7" fill="url(#mg2)"/>
    <circle className="fpan" style={g(4)} cx="244" cy="97" r="26" fill="url(#gl2)"/>
    <rect className="fpan" style={g(4)} x="226" y="79" width="36" height="36" rx="10" fill="url(#mg2)"/>
    <path className="fpan" style={g(5)} d="M244 87c1.2 6.2 3.8 8.8 10 10-6.2 1.2-8.8 3.8-10 10-1.2-6.2-3.8-8.8-10-10 6.2-1.2 8.8-3.8 10-10z" fill="var(--cat-bg)"/>
    <g className="fpan" style={g(5)}>
    <rect x="48" y="148" width="76" height="58" rx="7" fill="var(--cat-bg)" fillOpacity=".45"/><rect x="132" y="148" width="76" height="58" rx="7" fill="var(--cat-bg)" fillOpacity=".45"/><rect x="216" y="148" width="76" height="58" rx="7" fill="var(--cat-bg)" fillOpacity=".45"/>
    <rect x="54" y="154" width="64" height="26" rx="4" fill="url(#ht2)" fillOpacity=".35"/><rect x="138" y="154" width="64" height="26" rx="4" fill="url(#ht2)" fillOpacity=".35"/><rect x="222" y="154" width="64" height="26" rx="4" fill="url(#ht2)" fillOpacity=".35"/>
    <rect x="54" y="186" width="44" height="4" rx="2" fill="var(--cat-phosphor)" fillOpacity=".55"/><rect x="138" y="186" width="50" height="4" rx="2" fill="var(--cat-phosphor)" fillOpacity=".55"/><rect x="222" y="186" width="40" height="4" rx="2" fill="var(--cat-phosphor)" fillOpacity=".55"/>
    <rect x="54" y="194" width="30" height="3" rx="1.5" fill="var(--cat-phosphor)" fillOpacity=".25"/><rect x="138" y="194" width="34" height="3" rx="1.5" fill="var(--cat-phosphor)" fillOpacity=".25"/><rect x="222" y="194" width="28" height="3" rx="1.5" fill="var(--cat-phosphor)" fillOpacity=".25"/>
    </g>
    <path className="dl" style={g(5)} d="M55 148h62a7 7 0 0 1 7 7v44a7 7 0 0 1-7 7H55a7 7 0 0 1-7-7v-44a7 7 0 0 1 7-7zM139 148h62a7 7 0 0 1 7 7v44a7 7 0 0 1-7 7h-62a7 7 0 0 1-7-7v-44a7 7 0 0 1 7-7zM223 148h62a7 7 0 0 1 7 7v44a7 7 0 0 1-7 7h-62a7 7 0 0 1-7-7v-44a7 7 0 0 1 7-7z" pathLength="1"/>
    <circle className="ping" style={g(7)} cx="96" cy="121" r="9"/>
    <path className="fpan" style={g(7)} d="M100 118v20l5.2-5 4.2 8.6 3.6-1.7-4.2-8.4h7.2z" fill="var(--cat-text)" stroke="var(--cat-bg)" strokeWidth="1.2"/>
    </g>
    <g className="float f2">
    <rect className="fpan" style={g(4)} x="280" y="92" width="174" height="142" rx="12" fill="url(#pk2)"/>
    <path className="dl" style={g(4)} d="M292 92h150a12 12 0 0 1 12 12v118a12 12 0 0 1-12 12H292a12 12 0 0 1-12-12V104a12 12 0 0 1 12-12z" pathLength="1"/>
    <path className="dl" style={g(5)} d="M280 112h174" pathLength="1"/>
    <rect className="fpan" style={g(5)} x="290" y="98" width="46" height="9" rx="3" fill="var(--cat-mint)" fillOpacity=".18"/>
    <rect className="fpan" style={g(5)} x="296" y="101" width="34" height="3" rx="1.5" fill="var(--cat-mint)"/>
    <g className="fpan" style={g(6)}>
    <rect x="292" y="122" width="6" height="3" rx="1" fill="var(--cat-phosphor)" fillOpacity=".2"/><rect x="292" y="135" width="6" height="3" rx="1" fill="var(--cat-phosphor)" fillOpacity=".2"/><rect x="292" y="148" width="6" height="3" rx="1" fill="var(--cat-phosphor)" fillOpacity=".2"/><rect x="292" y="161" width="6" height="3" rx="1" fill="var(--cat-phosphor)" fillOpacity=".2"/><rect x="292" y="174" width="6" height="3" rx="1" fill="var(--cat-phosphor)" fillOpacity=".2"/><rect x="292" y="187" width="6" height="3" rx="1" fill="var(--cat-phosphor)" fillOpacity=".2"/><rect x="292" y="200" width="6" height="3" rx="1" fill="var(--cat-phosphor)" fillOpacity=".2"/><rect x="292" y="213" width="6" height="3" rx="1" fill="var(--cat-phosphor)" fillOpacity=".2"/>
    <rect x="306" y="121" width="22" height="5" rx="2.5" fill="var(--cat-mint)"/><rect x="332" y="121" width="44" height="5" rx="2.5" fill="var(--cat-phosphor)" fillOpacity=".7"/>
    <rect x="316" y="134" width="30" height="5" rx="2.5" fill="var(--cat-green-pale)" fillOpacity=".8"/><rect x="350" y="134" width="60" height="5" rx="2.5" fill="var(--cat-phosphor)" fillOpacity=".35"/>
    <rect x="316" y="147" width="18" height="5" rx="2.5" fill="var(--cat-mint)"/><rect x="338" y="147" width="78" height="5" rx="2.5" fill="var(--cat-phosphor)" fillOpacity=".55"/>
    <rect x="326" y="160" width="52" height="5" rx="2.5" fill="var(--cat-phosphor)" fillOpacity=".35"/><rect x="382" y="160" width="26" height="5" rx="2.5" fill="var(--cat-green-pale)" fillOpacity=".8"/>
    <rect x="326" y="173" width="70" height="5" rx="2.5" fill="var(--cat-phosphor)" fillOpacity=".55"/>
    <rect x="316" y="186" width="24" height="5" rx="2.5" fill="var(--cat-mint)"/><rect x="344" y="186" width="38" height="5" rx="2.5" fill="var(--cat-phosphor)" fillOpacity=".35"/>
    <rect x="306" y="199" width="40" height="5" rx="2.5" fill="var(--cat-green-pale)" fillOpacity=".8"/><rect x="350" y="199" width="20" height="5" rx="2.5" fill="var(--cat-phosphor)" fillOpacity=".55"/>
    </g>
    <rect className="caret" style={g(8)} x="306" y="211" width="2" height="9" rx="1"/>
    </g>
    <path className="dl" style={g(6)} d="M60 268h360" pathLength="1" opacity=".5"/>
    <path className="dm thick" style={g(7)} d="M60 268h270" pathLength="1"/>
    <circle className="fm" style={g(7)} cx="60" cy="268" r="5"/><circle className="fm" style={g(7.5)} cx="150" cy="268" r="5"/><circle className="fm" style={g(8)} cx="240" cy="268" r="5"/>
    <circle className="fpan" style={g(8.5)} cx="330" cy="268" r="14" fill="url(#gl2)"/><circle className="fm" style={g(8.5)} cx="330" cy="268" r="6"/>
    <circle className="fo" style={g(9)} cx="420" cy="268" r="5"/>
    <text className="tl" x="60" y="292" textAnchor="middle">S1</text><text className="tl" x="150" y="292" textAnchor="middle">S2</text><text className="tl" x="240" y="292" textAnchor="middle">S3</text><text className="tl on" x="330" y="292" textAnchor="middle">S4</text><text className="tl" x="420" y="292" textAnchor="middle">Entrega</text>
    </svg>
  );
}

/** Paso 4 · analítica, sitio publicado y la llave a tu nombre. */
export function StepArtLaunch() {
  return (
    <svg viewBox="0 0 480 300" aria-hidden="true" focusable="false">
    <defs>
    <pattern id="ht3" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="var(--cat-phosphor)"/></pattern>
    <pattern id="gd3" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r=".8" fill="var(--cat-phosphor)" fillOpacity=".09"/></pattern>
    <linearGradient id="pg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-panel)"/><stop offset=".45" stopColor="var(--cat-panel-2)"/><stop offset="1" stopColor="var(--cat-panel-3)"/></linearGradient>
    <linearGradient id="pk3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-screen)"/><stop offset="1" stopColor="var(--cat-screen-2)"/></linearGradient>
    <linearGradient id="mg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--cat-mint-light)"/><stop offset=".55" stopColor="var(--cat-mint)"/><stop offset="1" stopColor="var(--cat-mint-shade)"/></linearGradient>
    <linearGradient id="ar3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat-mint)" stopOpacity=".38"/><stop offset="1" stopColor="var(--cat-mint)" stopOpacity="0"/></linearGradient>
    <radialGradient id="gl3"><stop offset="0" stopColor="var(--cat-mint)" stopOpacity=".45"/><stop offset="1" stopColor="var(--cat-mint)" stopOpacity="0"/></radialGradient>
    <radialGradient id="vg3" cx=".5" cy=".5" r=".6"><stop offset=".55" stopColor="var(--cat-black)" stopOpacity="0"/><stop offset="1" stopColor="var(--cat-bg)" stopOpacity=".9"/></radialGradient>
    <filter id="bl3" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <rect className="fpan" style={g(0)} width="480" height="300" fill="url(#gd3)"/>
    <rect width="480" height="300" fill="url(#vg3)"/><ellipse className="fpan" style={g(1)} cx="166" cy="232" rx="126" ry="7" fill="var(--cat-black)" fillOpacity=".55" filter="url(#bl3)"/><ellipse className="fpan" style={g(1)} cx="381" cy="270" rx="58" ry="7" fill="var(--cat-black)" fillOpacity=".55" filter="url(#bl3)"/>
    <g className="float">
    <rect className="fpan" style={g(0)} x="30" y="38" width="272" height="186" rx="12" fill="url(#pg3)"/>
    <path className="dl" style={g(0)} d="M42 38h248a12 12 0 0 1 12 12v162a12 12 0 0 1-12 12H42a12 12 0 0 1-12-12V50a12 12 0 0 1 12-12z" pathLength="1"/>
    <path className="dl" style={g(1)} d="M30 62h272" pathLength="1"/>
    <circle className="fpan" style={g(1)} cx="44" cy="50" r="3" fill="var(--cat-phosphor)" fillOpacity=".3"/><circle className="fpan" style={g(1)} cx="55" cy="50" r="3" fill="var(--cat-phosphor)" fillOpacity=".3"/><circle className="fpan" style={g(1)} cx="66" cy="50" r="3" fill="var(--cat-phosphor)" fillOpacity=".3"/>
    <rect className="fpan" style={g(1)} x="96" y="44" width="140" height="12" rx="6" fill="var(--cat-bg)" fillOpacity=".7"/>
    <path className="dl" style={g(1)} d="M102 44h128a6 6 0 0 1 0 12H102a6 6 0 0 1 0-12z" pathLength="1"/>
    <text className="turl" x="166" y="53" textAnchor="middle">tumarca.com</text>
    <g className="fpan" style={g(2)}>
    <rect x="44" y="72" width="76" height="36" rx="7" fill="var(--cat-bg)" fillOpacity=".5"/><rect x="128" y="72" width="76" height="36" rx="7" fill="var(--cat-bg)" fillOpacity=".5"/><rect x="212" y="72" width="76" height="36" rx="7" fill="var(--cat-bg)" fillOpacity=".5"/>
    <rect x="52" y="80" width="30" height="3" rx="1.5" fill="var(--cat-phosphor)" fillOpacity=".35"/><rect x="136" y="80" width="26" height="3" rx="1.5" fill="var(--cat-phosphor)" fillOpacity=".35"/><rect x="220" y="80" width="34" height="3" rx="1.5" fill="var(--cat-phosphor)" fillOpacity=".35"/>
    <rect x="52" y="90" width="44" height="9" rx="4.5" fill="var(--cat-phosphor)" fillOpacity=".85"/><rect x="136" y="90" width="36" height="9" rx="4.5" fill="var(--cat-phosphor)" fillOpacity=".85"/><rect x="220" y="90" width="48" height="9" rx="4.5" fill="url(#mg3)"/>
    </g>
    <path className="dl" style={g(2)} d="M44 140h244M44 168h244M44 196h244" pathLength="1" opacity=".22"/>
    <path className="fpan" style={g(5)} d="M46 210C84 206 104 194 130 180S180 150 206 142S256 118 284 112V214H46z" fill="url(#ar3)"/>
    <path className="dm thick" style={g(3)} d="M46 210C84 206 104 194 130 180S180 150 206 142S256 118 284 112" pathLength="1"/>
    <circle className="fpan" style={g(6)} cx="284" cy="112" r="16" fill="url(#gl3)"/>
    <circle className="fm pulse" style={g(6)} cx="284" cy="112" r="5.5"/>
    <circle className="fo" style={g(5)} cx="130" cy="180" r="3.5"/><circle className="fo" style={g(5.5)} cx="206" cy="142" r="3.5"/>
    </g>
    <g className="float f2">
    <rect className="fpan" style={g(3)} x="322" y="26" width="118" height="238" rx="20" fill="url(#pk3)"/>
    <path className="dl" style={g(3)} d="M342 26h78a20 20 0 0 1 20 20v198a20 20 0 0 1-20 20h-78a20 20 0 0 1-20-20V46a20 20 0 0 1 20-20z" pathLength="1"/>
    <rect className="fpan" style={g(4)} x="364" y="34" width="34" height="9" rx="4.5" fill="var(--cat-bg)"/>
    <rect className="fpan" style={g(4)} x="332" y="52" width="98" height="78" rx="9" fill="url(#ht3)" fillOpacity=".35"/>
    <path className="dl" style={g(4)} d="M341 52h80a9 9 0 0 1 9 9v60a9 9 0 0 1-9 9h-80a9 9 0 0 1-9-9V61a9 9 0 0 1 9-9z" pathLength="1"/>
    <circle className="fpan" style={g(5)} cx="381" cy="91" r="22" fill="url(#gl3)"/>
    <rect className="fpan" style={g(5)} x="368" y="78" width="26" height="26" rx="8" fill="url(#mg3)"/>
    <path className="fpan" style={g(5.5)} d="M381 84c.9 4.6 2.8 6.5 7.4 7.4-4.6.9-6.5 2.8-7.4 7.4-.9-4.6-2.8-6.5-7.4-7.4 4.6-.9 6.5-2.8 7.4-7.4z" fill="var(--cat-bg)"/>
    <rect className="fpan" style={g(6)} x="334" y="142" width="80" height="8" rx="4" fill="var(--cat-phosphor)" fillOpacity=".85"/>
    <rect className="fpan" style={g(6)} x="334" y="155" width="58" height="8" rx="4" fill="var(--cat-phosphor)" fillOpacity=".85"/>
    <rect className="fpan" style={g(6.5)} x="334" y="170" width="86" height="3.5" rx="1.75" fill="var(--cat-phosphor)" fillOpacity=".3"/>
    <rect className="fpan" style={g(6.5)} x="334" y="178" width="70" height="3.5" rx="1.75" fill="var(--cat-phosphor)" fillOpacity=".3"/>
    <rect className="fmint" style={g(7)} x="334" y="200" width="94" height="30" rx="15"/>
    <text className="tin" x="381" y="219.5" textAnchor="middle">Escríbenos</text>
    <rect className="fpan" style={g(7)} x="364" y="248" width="34" height="4" rx="2" fill="var(--cat-phosphor)" fillOpacity=".35"/>
    </g>
    <g className="chip live" style={g(9)}><rect x="292" y="14" width="78" height="22" rx="11"/><circle cx="305" cy="25" r="3.2"/><text x="337" y="28.5" textAnchor="middle">En vivo</text></g>
    <g className="float f3">
    <circle className="fpan" style={g(7)} cx="60" cy="262" r="18" fill="url(#gl3)"/>
    <path className="fpan" style={g(7)} d="M60 250a12 12 0 1 1 0 24a12 12 0 1 1 0-24zM60 257a5 5 0 1 0 0 10a5 5 0 1 0 0-10z" fill="url(#mg3)" fillRule="evenodd"/>
    <path className="fpan" style={g(7.5)} d="M72 259h58v6h-8v8h-7v-8h-6v6h-7v-6H72z" fill="url(#mg3)"/>
    </g>
    <path className="dd" style={g(10)} d="M138 262h14"/><g className="chip" style={g(10)}><rect x="154" y="251" width="96" height="22" rx="11"/><text x="202" y="265.5" textAnchor="middle">A tu nombre</text></g><path className="dd" style={g(9)} d="M166 30v8"/><g className="chip" style={g(9)}><rect x="122" y="8" width="88" height="22" rx="11"/><text x="166" y="22.5" textAnchor="middle">Analítica</text></g>
    </svg>
  );
}
