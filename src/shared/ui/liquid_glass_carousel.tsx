"use client";

import { gsap } from "gsap";
import Link from "next/link";
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { has_capable_gpu } from "@/shared/lib/webgl_capability";
import { LineIcon } from "./line_icon";

/*
  Carrusel infinito de capturas con un lente de «vidrio líquido» (WebGL).

  Adaptado del componente LiquidGlassCarousel que eligió Cristian (14 dic. 2026),
  reescrito en WebGL directo como el resto de efectos del sitio (black_hole,
  warp_carousel, sky_clouds): sin three.js (~600 KB) para dibujar rectángulos.
  Dos pasadas: las tarjetas se pintan en un framebuffer y el lente lo refracta.

  Sin GPU real, o con movimiento reducido, queda la fila estática de tarjetas
  (que es también lo que trae el HTML exportado).
*/

export interface LiquidGlassItem {
  /** Captura 16:10 a 1x y a 2x (WebP). */
  src: string;
  src_2x: string;
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
}

interface LiquidGlassCarouselProps {
  items: readonly LiquidGlassItem[];
  /** Etiqueta del carrusel para lectores de pantalla. */
  label: string;
  /** Texto del enlace a la tarjeta del centro. */
  open_label: string;
  previous_label: string;
  next_label: string;
  /** Alto máximo de la tarjeta, en px; se reduce si el contenedor es bajo. */
  panel_height?: number;
  className?: string;
}

const ASPECT = 16 / 10;
const GAP = 18;
const RADIUS = 14;
const AUTOPLAY_MS = 4800;
/* Las tarjetas y el lente van un poco por encima del centro: abajo quedan título y flechas. */
const LIFT = 0.07;

const LENS = {
  size_x: 0.565,
  size_y: 1,
  rotation: 65,
  dispersion: 11,
  glow: 4.2,
  white_glow: 0.24,
  nova_size: 12,
  ring: 6,
  ring_radius: 0.49,
  ring_width: 0.014,
  shimmer_freq: 12,
  shimmer_speed: 3.5,
  shimmer_depth: 0.12,
  rim_start: 0.578,
  rim_tangential: 0.6,
  rim_freq_1: 2,
  rim_freq_2: 1,
  rim_line: 1.4,
  rim_line_pos: 0.488,
  rim_line_width: 0.003,
  samples: 16,
};

/* Zona del lente sin refracción: el borde líquido empieza en rim_start (0,578). */
const LENS_CLEAR = 0.54;

/**
 * Escala del lente para que la tarjeta del centro (16:10, alto `panel_h` en un
 * lienzo de alto `H`) quede entera dentro de la zona limpia. Mismas cuentas que
 * el shader: unidades del alto del lienzo, elipse rotada `LENS.rotation` grados.
 */
function lens_scale_for(panel_h: number, H: number): number {
  const angle = (LENS.rotation * Math.PI) / 180;
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  const hx = (panel_h * ASPECT) / 2 / H;
  const hy = panel_h / 2 / H;
  let farthest = 0;
  for (const [x, y] of [
    [hx, hy],
    [hx, -hy],
  ] as const) {
    const rx = (ca * x + sa * y) / LENS.size_x;
    const ry = (-sa * x + ca * y) / LENS.size_y;
    farthest = Math.max(farthest, Math.hypot(rx, ry));
  }
  return Math.max(1, farthest / LENS_CLEAR);
}

const QUAD_VERTEX = `
attribute vec2 a_pos;
uniform vec4 u_rect;
uniform vec2 u_view;
varying vec2 v_uv;
void main(){
  v_uv = vec2(a_pos.x + 0.5, 0.5 - a_pos.y);
  vec2 px = u_rect.xy + a_pos * u_rect.zw;
  gl_Position = vec4(px / (u_view * 0.5), 0.0, 1.0);
}`;

const PANEL_FRAGMENT = `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform float u_has_tex;
uniform vec3 u_empty;
uniform vec2 u_size;
uniform float u_radius;
uniform float u_alpha;
float sd_round_box(vec2 p, vec2 b, float r){
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}
void main(){
  vec2 p = (v_uv - 0.5) * u_size;
  float d = sd_round_box(p, u_size * 0.5, u_radius);
  float edge = 1.0 - smoothstep(-1.0, 0.5, d);
  vec3 col = u_has_tex > 0.5 ? texture2D(u_tex, v_uv).rgb : u_empty;
  gl_FragColor = vec4(col, edge * u_alpha);
}`;

const LENS_VERTEX = `
attribute vec2 a_pos;
varying vec2 vUv;
void main(){ vUv = a_pos + 0.5; gl_Position = vec4(a_pos * 2.0, 0.0, 1.0); }`;

/* El lente del componente original, sin cambios de fondo (GLSL ES 1.00). */
const LENS_FRAGMENT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform float uSizeX, uSizeY, uAspect, uDispersion, uGlow, uWhiteGlow, uNovaSize, uBlueRing;
uniform float uRingRadius, uRingWidth, uShimmer, uShimmerFreq, uShimmerSpeed, uShimmerDepth, uTime;
uniform float uRimStart, uRimTangential, uRimFreq1, uRimFreq2, uRimLine, uRimLinePos, uRimLineWidth;
uniform float uRotation, uFx, uLift;
uniform vec3 uBlueColor;
const int SAMPLES = 16;
vec3 disc_lens(vec2 center, out float out_a){
  vec2 p = vUv - center;
  p.x *= uAspect;
  float ca = cos(uRotation), sa = sin(uRotation);
  p = mat2(ca, -sa, sa, ca) * p;
  vec2 half_size = vec2(uSizeX, uSizeY);
  float dist = length(p / half_size);
  out_a = 0.0;
  if (dist > 1.0) return vec3(0.0);
  float nd = clamp(dist, 0.0, 1.0);
  vec2 offset = vUv - center;
  vec2 radial = normalize(offset + 1e-6);
  vec2 tangent = vec2(-radial.y, radial.x);
  float angle = atan(p.y, p.x);
  float rim = smoothstep(uRimStart, 1.0, nd);
  float wave = sin(angle * uRimFreq1) * 0.55 + sin(angle * uRimFreq2) * 0.25;
  float r_screen = (uSizeX + uSizeY) * 0.5;
  vec2 base_uv = center + offset + tangent * wave * rim * r_screen * uRimTangential * uFx;
  float rim_mask = smoothstep(0.55, 1.0, nd);
  vec2 disp = offset * uDispersion * uFx * 0.004 * rim_mask;
  vec3 col = vec3(0.0);
  vec3 weight = vec3(0.0);
  for (int i = 0; i < SAMPLES; i++) {
    float t = float(i) / float(SAMPLES - 1);
    vec3 s = texture2D(uTex, base_uv + disp * (t - 0.5)).rgb;
    vec3 w = vec3(exp(-pow(t / 0.38, 2.0)), exp(-pow((t - 0.5) / 0.38, 2.0)), exp(-pow((t - 1.0) / 0.38, 2.0)));
    col += s * w;
    weight += w;
  }
  col /= max(weight, vec3(0.001));
  col *= mix(0.91, 1.0, smoothstep(0.0, 0.38, nd));
  float r2 = nd * nd * 0.25;
  float gs = max(uNovaSize * uGlow * 0.003, 0.004);
  float nova = (exp(-r2 / gs) + exp(-r2 / (gs * 7.0)) * 0.18) * uWhiteGlow * (uGlow / 17.0) * 1.15;
  col += vec3(nova);
  float dc = nd * 0.5;
  float tr = clamp(uRingRadius, 0.1, 0.49);
  float rw = max(uRingWidth, 0.003);
  float ring = exp(-pow((dc - tr) / rw, 2.0)) * uBlueRing * uFx * (uGlow / 17.0) * 1.8;
  if (uShimmer > 0.5) ring *= sin(angle * uShimmerFreq + uTime * uShimmerSpeed) * uShimmerDepth + (1.0 - uShimmerDepth);
  float aura = exp(-pow((dc - tr) / (rw * 6.0), 2.0)) * 0.28 * uBlueRing * uFx * (uGlow / 17.0);
  col += uBlueColor * (ring + aura);
  col += vec3(exp(-pow((dc - uRimLinePos) / max(uRimLineWidth, 0.0001), 2.0)) * uRimLine * uFx);
  out_a = smoothstep(1.0, 0.93, nd);
  return col;
}
void main(){
  vec3 base = texture2D(uTex, vUv).rgb;
  float a = 0.0;
  vec3 c = disc_lens(vec2(0.5, 0.5 + uLift), a);
  gl_FragColor = vec4(mix(base, c, a), 1.0);
}`;

/** Color de un token CSS (`--color-bg`) como RGB 0..1. */
function css_color(element: Element, token: string): [number, number, number] {
  const probe = document.createElement("span");
  probe.style.color = `var(${token})`;
  element.appendChild(probe);
  const match = getComputedStyle(probe).color.match(/[\d.]+/g) ?? ["0", "0", "0"];
  probe.remove();
  return [Number(match[0]) / 255, Number(match[1]) / 255, Number(match[2]) / 255];
}

function compile(gl: WebGLRenderingContext, vertex: string, fragment: string): WebGLProgram | null {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "a_pos");
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

interface Engine {
  step: (direction: number) => void;
  go_to: (index: number) => void;
  destroy: () => void;
}

interface EngineOptions {
  items: readonly LiquidGlassItem[];
  panel_height: number;
  on_active: (index: number) => void;
  on_open: (index: number) => void;
}

function create_engine(host: HTMLElement, canvas: HTMLCanvasElement, options: EngineOptions): Engine | null {
  const gl = (canvas.getContext("webgl", { antialias: true, alpha: false, premultipliedAlpha: false }) ??
    null) as WebGLRenderingContext | null;
  if (!gl) return null;
  const panel_program = compile(gl, QUAD_VERTEX, PANEL_FRAGMENT);
  const lens_program = compile(gl, LENS_VERTEX, LENS_FRAGMENT);
  if (!panel_program || !lens_program) return null;

  const { items } = options;
  const count = items.length;
  const background = css_color(host, "--color-bg");
  const empty = css_color(host, "--color-surface-2");
  const ring_color = css_color(host, "--color-mint-500");

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const uniforms = (program: WebGLProgram, names: string[]) =>
    Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)]));
  const pu = uniforms(panel_program, ["u_rect", "u_view", "u_tex", "u_has_tex", "u_empty", "u_size", "u_radius", "u_alpha"]);
  const lu = uniforms(lens_program, [
    "uTex", "uSizeX", "uSizeY", "uAspect", "uDispersion", "uGlow", "uWhiteGlow", "uNovaSize", "uBlueRing",
    "uRingRadius", "uRingWidth", "uShimmer", "uShimmerFreq", "uShimmerSpeed", "uShimmerDepth", "uTime",
    "uRimStart", "uRimTangential", "uRimFreq1", "uRimFreq2", "uRimLine", "uRimLinePos", "uRimLineWidth",
    "uRotation", "uFx", "uLift", "uBlueColor",
  ]);

  /* Texturas: 1x o 2x según la densidad de la pantalla. */
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const textures: (WebGLTexture | null)[] = items.map(() => null);
  items.forEach((item, index) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      textures[index] = texture;
    };
    image.src = dpr > 1.25 ? item.src_2x : item.src;
  });

  /* Framebuffer donde se pintan las tarjetas antes del lente. */
  const target = gl.createTexture();
  const framebuffer = gl.createFramebuffer();
  let W = 1;
  let H = 1;
  let panel_h = options.panel_height;
  const resize = () => {
    W = Math.max(1, host.clientWidth);
    H = Math.max(1, host.clientHeight);
    panel_h = Math.max(140, Math.min(options.panel_height, Math.round(H * 0.68), Math.round((W * 0.78) / ASPECT)));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    gl.bindTexture(gl.TEXTURE_2D, target);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };
  resize();

  const slot = () => panel_h * ASPECT + GAP;
  const total = () => slot() * count;
  const wrap = (value: number, size: number) => ((value % size) + size) % size;

  let scroll = 0;
  let target_scroll = 0;
  let velocity = 0;
  let energy = 0;
  let previous_scroll = 0;
  let last_active = -1;
  let last_input = performance.now();
  const motion = { fx: 0, rise: items.map(() => 0) };

  /* Entrada: las tarjetas suben escalonadas y el lente se enciende después. */
  const intro = gsap.timeline({ delay: 0.25 });
  items.forEach((_, index) => {
    intro.to(motion.rise, { [index]: 1, duration: 1.1, ease: "power3.out" }, Math.random() * 0.5);
  });
  intro.to(motion, { fx: 1, duration: 1.4, ease: "power2.inOut" }, 0.9);

  const active_index = () => wrap(Math.round(scroll / slot()), count);

  const visible_panels = () => {
    const panels: { index: number; x: number }[] = [];
    const size = total();
    for (let index = 0; index < count; index++) {
      const base = wrap(index * slot() - scroll + size / 2, size) - size / 2;
      for (const copy of [-size, 0, size]) {
        const x = base + copy;
        if (Math.abs(x) < W / 2 + slot()) panels.push({ index, x });
      }
    }
    return panels;
  };

  /* Entrada del usuario: arrastre horizontal, rueda horizontal, clic. */
  let dragging = false;
  let drag_id = -1;
  let drag_x = 0;
  let drag_distance = 0;
  let drag_velocity = 0;
  let hovering = false;

  const snap = () => {
    target_scroll = Math.round(target_scroll / slot()) * slot();
  };
  const on_pointer_down = (event: PointerEvent) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    dragging = true;
    drag_id = event.pointerId;
    drag_x = event.clientX;
    drag_distance = 0;
    drag_velocity = 0;
    velocity = 0;
    last_input = performance.now();
  };
  const on_pointer_move = (event: PointerEvent) => {
    if (!dragging || event.pointerId !== drag_id) return;
    const dx = event.clientX - drag_x;
    drag_x = event.clientX;
    drag_distance += Math.abs(dx);
    if (drag_distance > 6) canvas.setPointerCapture?.(event.pointerId);
    target_scroll -= dx * 1.4;
    drag_velocity = drag_velocity * 0.6 - dx * 1.4 * 0.4;
    last_input = performance.now();
  };
  const on_pointer_up = (event: PointerEvent) => {
    if (!dragging || event.pointerId !== drag_id) return;
    dragging = false;
    velocity = drag_velocity;
    last_input = performance.now();
    if (drag_distance < 8) {
      const rect = canvas.getBoundingClientRect();
      const px = event.clientX - rect.left - W / 2;
      const py = event.clientY - rect.top - H / 2;
      const hit = visible_panels().find(
        (panel) => Math.abs(px - panel.x) < (panel_h * ASPECT) / 2 && Math.abs(py + H * LIFT) < panel_h / 2,
      );
      if (hit) {
        if (Math.abs(hit.x) < slot() / 2) options.on_open(hit.index);
        else {
          target_scroll = scroll + hit.x;
          snap();
        }
      }
    }
  };
  const on_wheel = (event: WheelEvent) => {
    /* Solo la rueda horizontal mueve el carrusel; la vertical sigue bajando la página. */
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    target_scroll += event.deltaX * 1.2;
    last_input = performance.now();
  };
  const on_enter = () => {
    hovering = true;
  };
  const on_leave = () => {
    hovering = false;
  };
  canvas.addEventListener("pointerdown", on_pointer_down);
  window.addEventListener("pointermove", on_pointer_move);
  window.addEventListener("pointerup", on_pointer_up);
  window.addEventListener("pointercancel", on_pointer_up);
  canvas.addEventListener("wheel", on_wheel, { passive: false });
  canvas.addEventListener("pointerenter", on_enter);
  canvas.addEventListener("pointerleave", on_leave);

  const draw = (time: number) => {
    /* Pasada 1: tarjetas en el framebuffer. */
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(background[0], background[1], background[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(panel_program);
    gl.uniform2f(pu.u_view, W, H);
    gl.uniform3f(pu.u_empty, empty[0], empty[1], empty[2]);
    gl.uniform1f(pu.u_radius, RADIUS);
    gl.uniform1i(pu.u_tex, 0);
    const shrink = 1 - 0.18 * energy;
    for (const panel of visible_panels()) {
      const rise = motion.rise[panel.index] ?? 1;
      const h = panel_h * shrink * (0.55 + 0.45 * rise);
      const w = h * ASPECT;
      const y = H * LIFT - H * 0.85 * (1 - rise);
      gl.uniform4f(pu.u_rect, panel.x, y, w, h);
      gl.uniform2f(pu.u_size, w, h);
      gl.uniform1f(pu.u_alpha, Math.min(1, rise * 1.6));
      const texture = textures[panel.index];
      gl.uniform1f(pu.u_has_tex, texture ? 1 : 0);
      if (texture) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.disable(gl.BLEND);

    /* Pasada 2: el lente sobre todo el lienzo. */
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(lens_program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, target);
    gl.uniform1i(lu.uTex, 0);
    /* El lente envuelve la tarjeta del centro: se agranda hasta que sus cuatro
       esquinas quedan dentro de la zona limpia del vidrio, y el aro pasa por los
       costados (como en la referencia), no por encima de la captura. */
    const lens_scale = lens_scale_for(panel_h, H);
    gl.uniform1f(lu.uSizeX, LENS.size_x * lens_scale);
    gl.uniform1f(lu.uSizeY, LENS.size_y * lens_scale);
    gl.uniform1f(lu.uAspect, W / H);
    gl.uniform1f(lu.uDispersion, LENS.dispersion);
    gl.uniform1f(lu.uGlow, LENS.glow);
    gl.uniform1f(lu.uWhiteGlow, LENS.white_glow * motion.fx);
    gl.uniform1f(lu.uNovaSize, LENS.nova_size);
    gl.uniform1f(lu.uBlueRing, LENS.ring);
    gl.uniform1f(lu.uRingRadius, LENS.ring_radius);
    gl.uniform1f(lu.uRingWidth, LENS.ring_width);
    gl.uniform1f(lu.uShimmer, 1);
    gl.uniform1f(lu.uShimmerFreq, LENS.shimmer_freq);
    gl.uniform1f(lu.uShimmerSpeed, LENS.shimmer_speed);
    gl.uniform1f(lu.uShimmerDepth, LENS.shimmer_depth);
    gl.uniform1f(lu.uTime, time / 1000);
    gl.uniform1f(lu.uRimStart, LENS.rim_start);
    gl.uniform1f(lu.uRimTangential, LENS.rim_tangential);
    gl.uniform1f(lu.uRimFreq1, LENS.rim_freq_1);
    gl.uniform1f(lu.uRimFreq2, LENS.rim_freq_2);
    gl.uniform1f(lu.uRimLine, LENS.rim_line);
    gl.uniform1f(lu.uRimLinePos, LENS.rim_line_pos);
    gl.uniform1f(lu.uRimLineWidth, LENS.rim_line_width);
    gl.uniform1f(lu.uRotation, (LENS.rotation * Math.PI) / 180);
    gl.uniform1f(lu.uFx, motion.fx);
    gl.uniform1f(lu.uLift, LIFT);
    gl.uniform3f(lu.uBlueColor, ring_color[0], ring_color[1], ring_color[2]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  let raf = 0;
  let in_view = true;
  let alive = true;
  let last_auto = performance.now();
  const tick = (time: number) => {
    raf = 0;
    if (!alive || !in_view || document.hidden) return;
    if (!dragging) {
      target_scroll += velocity;
      velocity *= 0.865;
      if (Math.abs(velocity) < 0.05) velocity = 0;
      if (time - last_input > 140 && velocity === 0) snap();
      /* Avance solo, cuando nadie lo está tocando. */
      if (!hovering && time - last_input > AUTOPLAY_MS && time - last_auto > AUTOPLAY_MS && motion.fx > 0.99) {
        target_scroll = Math.round(target_scroll / slot()) * slot() + slot();
        last_auto = time;
      }
    } else {
      last_auto = time;
    }
    scroll += (target_scroll - scroll) * (dragging ? 0.2 : 0.07);
    const speed = Math.min(1, Math.abs(scroll - previous_scroll) / 60);
    previous_scroll = scroll;
    energy += (speed - energy) * (speed > energy ? 0.25 : 0.06);
    const active = active_index();
    if (active !== last_active) {
      last_active = active;
      options.on_active(active);
    }
    canvas.style.cursor = hovering ? (dragging ? "grabbing" : "pointer") : "";
    draw(time);
    raf = requestAnimationFrame(tick);
  };
  const start = () => {
    if (!raf && alive) raf = requestAnimationFrame(tick);
  };

  const resize_observer = new ResizeObserver(() => {
    resize();
    target_scroll = Math.round(target_scroll / slot()) * slot();
    scroll = target_scroll;
  });
  resize_observer.observe(host);
  const intersection = new IntersectionObserver(([entry]) => {
    in_view = entry?.isIntersecting ?? true;
    if (in_view) start();
  });
  intersection.observe(host);
  const on_visibility = () => start();
  document.addEventListener("visibilitychange", on_visibility);
  start();

  return {
    step(direction) {
      last_input = performance.now();
      target_scroll = Math.round(target_scroll / slot()) * slot() + direction * slot();
    },
    go_to(index) {
      last_input = performance.now();
      const current = active_index();
      let delta = index - current;
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
      target_scroll = Math.round(target_scroll / slot()) * slot() + delta * slot();
    },
    destroy() {
      alive = false;
      cancelAnimationFrame(raf);
      intro.kill();
      resize_observer.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", on_visibility);
      canvas.removeEventListener("pointerdown", on_pointer_down);
      window.removeEventListener("pointermove", on_pointer_move);
      window.removeEventListener("pointerup", on_pointer_up);
      window.removeEventListener("pointercancel", on_pointer_up);
      canvas.removeEventListener("wheel", on_wheel);
      canvas.removeEventListener("pointerenter", on_enter);
      canvas.removeEventListener("pointerleave", on_leave);
      for (const texture of textures) if (texture) gl.deleteTexture(texture);
      gl.deleteTexture(target);
      gl.deleteFramebuffer(framebuffer);
      gl.deleteBuffer(quad);
      gl.deleteProgram(panel_program);
      gl.deleteProgram(lens_program);
    },
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/**
 * Carrusel de proyectos con lente de vidrio líquido. Dale alto al contenedor.
 * La tarjeta del centro abre su proyecto (clic o el enlace del título); flechas,
 * arrastre y rueda horizontal la cambian. Avanza sola cada ~5 s.
 */
export function LiquidGlassCarousel({
  items,
  label,
  open_label,
  previous_label,
  next_label,
  panel_height = 460,
  className,
}: LiquidGlassCarouselProps) {
  const host_ref = useRef<HTMLDivElement>(null);
  const canvas_ref = useRef<HTMLCanvasElement>(null);
  const engine_ref = useRef<Engine | null>(null);
  const strip_ref = useRef<HTMLUListElement>(null);
  const [mode, set_mode] = useState<"static" | "webgl">("static");
  const [active, set_active] = useState(0);
  const label_id = useId();
  const current = items[active] ?? items[0];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !has_capable_gpu()) return;
    const host = host_ref.current;
    const canvas = canvas_ref.current;
    if (!host || !canvas || items.length === 0) return;
    const engine = create_engine(host, canvas, {
      items,
      panel_height,
      on_active: set_active,
      on_open: (index) => {
        const item = items[index];
        if (!item) return;
        if (item.external) window.open(item.href, "_blank", "noopener,noreferrer");
        else window.location.assign(item.href);
      },
    });
    if (!engine) return;
    engine_ref.current = engine;
    set_mode("webgl");
    return () => {
      engine.destroy();
      engine_ref.current = null;
    };
  }, [items, panel_height]);

  /* En la fila estática, la tarjeta activa es la más cercana al centro. */
  const on_strip_scroll = () => {
    const strip = strip_ref.current;
    if (!strip) return;
    const center = strip.scrollLeft + strip.clientWidth / 2;
    let best = 0;
    let best_distance = Infinity;
    Array.from(strip.children).forEach((child, index) => {
      const element = child as HTMLElement;
      const distance = Math.abs(element.offsetLeft + element.offsetWidth / 2 - center);
      if (distance < best_distance) {
        best_distance = distance;
        best = index;
      }
    });
    set_active(best);
  };

  const step = (direction: number) => {
    if (engine_ref.current) {
      engine_ref.current.step(direction);
      return;
    }
    const strip = strip_ref.current;
    const next = (active + direction + items.length) % items.length;
    const child = strip?.children[next] as HTMLElement | undefined;
    if (strip && child) strip.scrollTo({ left: child.offsetLeft - (strip.clientWidth - child.offsetWidth) / 2, behavior: "smooth" });
  };

  const on_key_down = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  if (!current) return null;

  return (
    <div
      ref={host_ref}
      className={cn("relative w-full overflow-hidden outline-none", className)}
      role="region"
      aria-roledescription="carrusel"
      aria-labelledby={label_id}
      tabIndex={0}
      onKeyDown={on_key_down}
    >
      <p id={label_id} className="sr-only">
        {label}
      </p>
      <p className="sr-only" aria-live="polite">
        {current.title}, {pad(active + 1)} de {pad(items.length)}
      </p>

      {/* Fila estática: HTML exportado, sin GPU o con movimiento reducido. */}
      <ul
        ref={strip_ref}
        onScroll={on_strip_scroll}
        aria-hidden={mode === "webgl"}
        className={cn(
          "absolute inset-0 flex snap-x snap-mandatory items-center gap-[18px] overflow-x-auto px-[11vw] [scrollbar-width:none]",
          mode === "webgl" && "pointer-events-none invisible",
        )}
      >
        {items.map((item, index) => (
          <li key={item.href + index} className="w-[min(78vw,736px)] shrink-0 snap-center">
            {/* eslint-disable-next-line @next/next/no-img-element -- variantes ya precalculadas */}
            <img
              src={item.src}
              srcSet={`${item.src} 1x, ${item.src_2x} 2x`}
              alt={`Captura de ${item.title}`}
              width={1000}
              height={625}
              loading={index < 3 ? "eager" : "lazy"}
              className="aspect-[16/10] h-auto w-full rounded-[14px] object-cover"
            />
          </li>
        ))}
      </ul>

      <canvas
        ref={canvas_ref}
        aria-hidden="true"
        className={cn(
          "absolute inset-0 h-full w-full touch-pan-y select-none [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_84%,transparent)]",
          mode === "static" && "hidden",
        )}
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-[3%] z-10 flex flex-col items-center gap-3 px-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.14em] text-text-muted sm:text-xs sm:tracking-[0.16em]">{current.subtitle}</p>
        <div className="pointer-events-auto flex items-center gap-4">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={previous_label}
            className="grid size-11 place-items-center rounded-full border border-border-default bg-surface-1/70 text-text-primary backdrop-blur-sm transition-colors hover:border-border-accent"
          >
            <LineIcon name="arrow_right" size={16} className="rotate-180" />
          </button>
          {current.external ? (
            <a
              href={current.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-[clamp(20px,2.2vw,28px)] font-bold tracking-[-0.02em] text-text-primary hover:text-mint-300"
            >
              {current.title} <span className="sr-only">· {open_label}</span>
              <span aria-hidden className="text-mint-500">↗</span>
            </a>
          ) : (
            <Link
              href={current.href}
              className="font-display text-[clamp(20px,2.2vw,28px)] font-bold tracking-[-0.02em] text-text-primary hover:text-mint-300"
            >
              {current.title} <span className="sr-only">· {open_label}</span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={next_label}
            className="grid size-11 place-items-center rounded-full border border-border-default bg-surface-1/70 text-text-primary backdrop-blur-sm transition-colors hover:border-border-accent"
          >
            <LineIcon name="arrow_right" size={16} />
          </button>
        </div>
        <p className="text-[13px] tabular-nums text-text-muted">
          {pad(active + 1)}/{pad(items.length)}
        </p>
      </div>
    </div>
  );
}
