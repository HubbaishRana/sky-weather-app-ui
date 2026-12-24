/*!
 * Sky Places · Motionmart · Sky pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * Saved places, each card a small window onto that city's real sky at its local time: snow in
 * Oslo, night rain in Tokyo, a sunset in Cape Town. Search narrows the list as you type and the
 * cards fold away; the one you pick lifts and opens. Each card is a button with a full spoken
 * summary. No dependencies.
 */

export interface SkyPlace {
  name: string;
  country: string;
  /** Offset from your time, in hours. */
  offset: number;
  cond: SkyCond;
  temp: number;
  lo: number;
  hi: number;
}

export interface SkyPlacesOptions {
  places?: SkyPlace[];
  /** Your local hour (defaults to now). */
  now?: number;
  /** Showcase mode: types a search and opens a card by itself until touched. */
  autoplay?: boolean;
  onOpen?: (p: SkyPlace) => void;
}

export interface SkyPlaces {
  destroy(): void;
}

const CSS = `
.mmsp2{background:#0b1220}
.mmsp2__hd{padding:20px 20px 0}
.mmsp2__hd h2{margin:0;font-size:28px;font-weight:400;letter-spacing:-.02em}
.mmsp2__search{flex:none;display:flex;align-items:center;gap:9px;height:44px;padding:0 14px;border-radius:14px;background:rgb(255 255 255/.08);box-shadow:inset 0 0 0 1px rgb(255 255 255/.1)}
.mmsp2__search svg{width:17px;height:17px;flex:none;color:rgb(255 255 255/.6)}
.mmsp2__search input{flex:1;min-width:0;border:0;background:none;color:#fff;font:400 16px/1 var(--mm-font-body,system-ui,sans-serif)}
.mmsp2__search input::placeholder{color:rgb(255 255 255/.45)}
.mmsp2__search input:focus{outline:none}
.mmsp2__search:focus-within{box-shadow:inset 0 0 0 1.5px var(--mmsk-a)}
.mmsp2__list{flex:1;min-height:0;margin:0;padding:2px 0 22px;list-style:none;overflow-y:auto;scrollbar-width:none}
.mmsp2__list::-webkit-scrollbar{display:none}
.mmsp2__item{display:grid;grid-template-rows:1fr;margin-bottom:10px;transition:grid-template-rows .4s cubic-bezier(.3,.9,.3,1),margin .4s,opacity .3s}
.mmsp2__item.off{grid-template-rows:0fr;margin-bottom:0;opacity:0}
.mmsp2__item > div{min-height:0;overflow:hidden}
.mmsp2__card{position:relative;display:grid;grid-template-columns:1fr auto;align-items:center;width:100%;height:96px;padding:0 var(--p);border:0;border-radius:20px;overflow:hidden;text-align:left;cursor:pointer;isolation:isolate;transition:transform .35s cubic-bezier(.3,1.5,.5,1),height .45s cubic-bezier(.3,.9,.3,1)}
.mmsp2__card:hover{transform:translateY(-2px)}
.mmsp2__card:active{transform:scale(.98)}
.mmsp2__card canvas{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.mmsp2__card::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgb(0 0 0/.22),transparent 70%)}
.mmsp2__card b{display:block;font-size:19px;font-weight:500;text-shadow:0 1px 3px rgb(0 0 0/.25)}
.mmsp2__card small{display:block;margin-top:2px;font-size:12.5px;color:rgb(255 255 255/.85)}
.mmsp2__card strong{font-family:var(--mmsk-num);font-size:44px;font-weight:300;font-variant-numeric:tabular-nums;letter-spacing:-.04em;text-shadow:0 1px 3px rgb(0 0 0/.2)}
.mmsp2__card em{grid-column:1/-1;align-self:end;margin-bottom:14px;font-style:normal;font-size:13px;color:rgb(255 255 255/.88);opacity:0;transition:opacity .3s}
.mmsp2__item.open .mmsp2__card{height:168px;align-items:start;padding-top:16px}
.mmsp2__item.open .mmsp2__card em{opacity:1}
.mmsp2__none{display:none;padding:30px 10px;text-align:center;color:rgb(255 255 255/.55);font-size:14px}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmsp2-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsp2-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const PLACES: SkyPlace[] = [
  { name: 'Lisbon', country: 'Portugal', offset: 0, cond: 'rain', temp: 15, lo: 11, hi: 20 },
  { name: 'Oslo', country: 'Norway', offset: 1, cond: 'snow', temp: -2, lo: -6, hi: 0 },
  { name: 'Tokyo', country: 'Japan', offset: 9, cond: 'rain', temp: 12, lo: 9, hi: 14 },
  { name: 'Cape Town', country: 'South Africa', offset: 2, cond: 'clear', temp: 23, lo: 16, hi: 26 },
  { name: 'New York', country: 'United States', offset: -5, cond: 'cloudy', temp: 8, lo: 4, hi: 10 },
  { name: 'Marrakesh', country: 'Morocco', offset: 0, cond: 'clear', temp: 27, lo: 14, hi: 29 },
];

// ---- Sky kit (living sky renderer, shared by every Sky screen) ----
export type SkyCond = 'clear' | 'cloudy' | 'rain' | 'snow' | 'storm';
/** Sky colours through the day: [hour, top, bottom]. */
const SKY_KEYS: [number, string, string][] = [
  [0, '#070b1a', '#141c33'], [4.5, '#0a1024', '#1d2440'], [6, '#2b3768', '#e9917a'], [7.2, '#4f7fc4', '#f3c7a2'], [9, '#3d86e0', '#a9d3f5'],
  [13, '#2f7fe0', '#9cd0f7'], [16.5, '#3f78c8', '#c8d9e8'], [18.6, '#3a4f94', '#f29a6b'], [19.6, '#26295e', '#c76a6a'], [20.8, '#0f1430', '#2b2c55'], [24, '#070b1a', '#141c33'],
];
const skyHex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const skyMix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i]! - v) * t);
const skyCss = (c: number[], a = 1) => `rgba(${c.map((v) => Math.round(v)).join(',')},${a})`;
/** Top and bottom sky colour for an hour (0–24) and a condition. */
export function skyColors(hour: number, cond: SkyCond, wet = 0): [number[], number[]] {
  const h = ((hour % 24) + 24) % 24;
  let i = 0;
  while (i < SKY_KEYS.length - 2 && SKY_KEYS[i + 1]![0] <= h) i++;
  const [h0, t0, b0] = SKY_KEYS[i]!, [h1, t1, b1] = SKY_KEYS[i + 1]!;
  const k = (h - h0) / (h1 - h0 || 1), s = k * k * (3 - 2 * k);
  let top = skyMix(skyHex(t0), skyHex(t1), s), bot = skyMix(skyHex(b0), skyHex(b1), s);
  // overcast skies lose their colour; storms go dark slate
  const grey = cond === 'clear' ? 0 : cond === 'cloudy' ? 0.55 : cond === 'snow' ? 0.65 : cond === 'rain' ? 0.72 : 0.86;
  const lum = (c: number[]) => c[0]! * 0.3 + c[1]! * 0.59 + c[2]! * 0.11;
  const slate = (c: number[], dark: number) => { const l = lum(c) * dark; return [l * 0.92, l * 0.98, l * 1.08]; };
  const g = grey * (0.4 + 0.6 * Math.max(wet, cond === 'clear' ? 0 : 1));
  top = skyMix(top, slate(top, cond === 'storm' ? 0.55 : 0.85), g);
  bot = skyMix(bot, slate(bot, cond === 'storm' ? 0.6 : 0.95), g);
  return [top, bot];
}
/** 0 at noon, 1 deep at night. */
const skyNight = (h: number) => { const x = ((h % 24) + 24) % 24; return x < 5 || x > 21 ? 1 : x < 7 ? 1 - (x - 5) / 2 : x > 19 ? (x - 19) / 2 : 0; };

export interface SkyScene {
  /** Move to an hour and/or condition; the sky blends there. instant skips the blend. */
  set(o: { hour?: number; cond?: SkyCond; intensity?: number; wind?: number }, instant?: boolean): void;
  frame(dt: number): void;
  flash(): void;
  readonly hour: number;
  destroy(): void;
}
/** A living sky painted on a canvas: colour by hour, sun arc, moon and stars, lit clouds, rain on glass, snow and lightning. */
export function skyScene(cv: HTMLCanvasElement, init: { hour: number; cond: SkyCond; intensity?: number; wind?: number; glass?: boolean; clouds?: number; onFlash?: () => void; sun?: boolean }): SkyScene {
  const ctx = cv.getContext('2d')!;
  let W = 1, H = 1, dpr = 1;
  const size = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = cv.clientWidth || 360;
    H = cv.clientHeight || 720;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
  };
  const ro = new ResizeObserver(size);
  ro.observe(cv);
  size();
  const level = (c: SkyCond) => ({ clear: 0.12, cloudy: 0.8, rain: 0.95, snow: 0.85, storm: 1 })[c];
  const S = { hour: init.hour, toHour: init.hour, cloud: level(init.cond), toCloud: level(init.cond), rain: 0, toRain: 0, snow: 0, toSnow: 0, storm: 0, toStorm: 0, wind: init.wind ?? 0.3, cond: init.cond };
  const apply = (c: SkyCond, inten = 1) => {
    S.cond = c;
    S.toCloud = level(c);
    S.toRain = c === 'rain' ? inten : c === 'storm' ? 1 : 0;
    S.toSnow = c === 'snow' ? inten : 0;
    S.toStorm = c === 'storm' ? 1 : 0;
  };
  apply(init.cond, init.intensity ?? 0.7);
  S.rain = S.toRain;
  S.snow = S.toSnow;
  S.storm = S.toStorm;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const stars = Array.from({ length: 90 }, () => ({ x: rnd(), y: rnd() * 0.6, r: 0.4 + rnd() * 1.1, p: rnd() * 6 }));
  const clouds = Array.from({ length: init.clouds ?? 7 }, (_, i) => ({ x: rnd() * 1.4 - 0.2, y: 0.04 + (i / 7) * 0.42 + rnd() * 0.05, s: 0.55 + rnd() * 0.8, v: 0.006 + rnd() * 0.01, puffs: Array.from({ length: 6 }, () => ({ dx: (rnd() - 0.5) * 1.3, dy: (rnd() - 0.5) * 0.35, r: 0.28 + rnd() * 0.3 })) }));
  const drops = Array.from({ length: 220 }, () => ({ x: rnd(), y: rnd(), l: 0.6 + rnd() * 0.8, v: 0.8 + rnd() * 0.6 }));
  const flakes = Array.from({ length: 140 }, () => ({ x: rnd(), y: rnd(), r: 0.8 + rnd() * 2.2, v: 0.03 + rnd() * 0.05, p: rnd() * 6 }));
  const glass = Array.from({ length: init.glass === false ? 0 : 46 }, () => ({ x: rnd(), y: rnd(), r: 1.4 + rnd() * 3.6, run: 0, vy: 0 }));
  let t = 0, flashA = 0, bolt: [number, number][] | null = null, nextBolt = 2;
  const flash = () => {
    flashA = 1;
    init.onFlash?.();
    let x = 0.2 + rnd() * 0.6, y = 0;
    bolt = [[x, y]];
    while (y < 0.55) {
      y += 0.04 + rnd() * 0.05;
      x += (rnd() - 0.5) * 0.08;
      bolt.push([x, y]);
    }
  };
  const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
  function frame(dt: number) {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    t += still ? 0 : dt;
    const k = still ? 1 : Math.min(1, dt * 2.2);
    // hours blend the short way round the clock
    let dh = S.toHour - S.hour;
    if (dh > 12) dh -= 24;
    if (dh < -12) dh += 24;
    S.hour = (S.hour + dh * (still ? 1 : Math.min(1, dt * 4)) + 24) % 24;
    S.cloud = lerp(S.cloud, S.toCloud, k);
    S.rain = lerp(S.rain, S.toRain, k);
    S.snow = lerp(S.snow, S.toSnow, k);
    S.storm = lerp(S.storm, S.toStorm, k);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const [top, bot] = skyColors(S.hour, S.cond, Math.max(S.rain, S.snow, S.cloud > 0.5 ? 1 : 0));
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, skyCss(top));
    g.addColorStop(1, skyCss(bot));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    const night = skyNight(S.hour), open = 1 - S.cloud * 0.85;
    // stars and moon
    if (night > 0.02) {
      for (const s of stars) {
        ctx.fillStyle = `rgba(255,255,255,${(night * open * (0.5 + 0.5 * Math.sin(t * 2 + s.p))).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r, 0, 7);
        ctx.fill();
      }
      const mx = W * 0.74, my = H * 0.14;
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 90);
      mg.addColorStop(0, `rgba(220,230,255,${(0.35 * night * open).toFixed(3)})`);
      mg.addColorStop(1, 'rgba(220,230,255,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(mx - 90, my - 90, 180, 180);
      ctx.fillStyle = `rgba(238,241,250,${(night * (0.25 + 0.75 * open)).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(mx, my, 17, 0, 7);
      ctx.fill();
      ctx.fillStyle = skyCss(top, night * 0.9);
      ctx.beginPath();
      ctx.arc(mx + 7, my - 5, 15, 0, 7);
      ctx.fill();
    }
    // sun on an arc from 6:00 to 20:00
    const sp = (S.hour - 6) / 14;
    if (init.sun !== false && sp > -0.05 && sp < 1.05) {
      const sx = W * (0.08 + sp * 0.84), sy = H * (0.4 - Math.sin(Math.max(0, Math.min(1, sp)) * Math.PI) * 0.33);
      const low = 1 - Math.sin(Math.max(0, Math.min(1, sp)) * Math.PI);
      const vis = Math.max(0, 1 - S.cloud * 0.9) * (1 - night);
      const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, 220);
      sg.addColorStop(0, `rgba(255,${Math.round(240 - low * 70)},${Math.round(200 - low * 110)},${(0.55 * vis + 0.12 * (1 - night)).toFixed(3)})`);
      sg.addColorStop(0.18, `rgba(255,${Math.round(200 - low * 60)},120,${(0.22 * vis).toFixed(3)})`);
      sg.addColorStop(1, 'rgba(255,190,120,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(sx - 220, sy - 220, 440, 440);
      ctx.fillStyle = `rgba(255,250,235,${vis.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 22, 0, 7);
      ctx.fill();
    }
    // clouds: soft puffs, lit warm near sunrise/sunset, grey and heavy in rain
    const warm = Math.max(0, 1 - Math.abs(S.hour - 19) / 1.6) + Math.max(0, 1 - Math.abs(S.hour - 6.6) / 1.3);
    const base = S.storm > 0.5 ? [70, 76, 88] : skyMix([255, 255, 255], [150, 158, 172], Math.min(1, S.rain + S.snow * 0.4));
    const lit = skyMix(skyMix(base, [255, 176, 140], Math.min(1, warm) * 0.7), [60, 68, 92], night * 0.8);
    const show = Math.min(1, S.cloud * 1.1);
    for (const c of clouds) {
      c.x += c.v * (0.4 + S.wind) * dt;
      if (c.x > 1.35) c.x = -0.35;
      const cx = c.x * W, cy = c.y * H, R = 70 * c.s * (0.8 + S.cloud * 0.5);
      for (const p of c.puffs) {
        const px = cx + p.dx * R * 1.6, py = cy + p.dy * R, pr = p.r * R * 1.5;
        const pg = ctx.createRadialGradient(px, py - pr * 0.3, 0, px, py, pr);
        pg.addColorStop(0, skyCss(lit, 0.5 * show));
        pg.addColorStop(0.6, skyCss(skyMix(lit, top, 0.3), 0.26 * show));
        pg.addColorStop(1, skyCss(lit, 0));
        ctx.fillStyle = pg;
        ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
      }
    }
    // lightning
    if (S.storm > 0.6 && !still) {
      nextBolt -= dt;
      if (nextBolt <= 0) {
        flash();
        nextBolt = 2.5 + rnd() * 4;
      }
    }
    if (flashA > 0) {
      ctx.fillStyle = `rgba(220,228,255,${(flashA * 0.35).toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
      if (bolt && flashA > 0.4) {
        ctx.strokeStyle = `rgba(255,255,255,${flashA.toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        bolt.forEach(([x, y], i) => (i ? ctx.lineTo(x * W, y * H) : ctx.moveTo(x * W, y * H)));
        ctx.stroke();
      }
      flashA = Math.max(0, flashA - dt * (flashA > 0.5 ? 3 : 1.4));
    }
    // rain streaks
    if (S.rain > 0.02) {
      ctx.strokeStyle = `rgba(200,214,235,${(0.32 * S.rain).toFixed(3)})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      const n = Math.round(drops.length * S.rain), ang = 0.12 + S.wind * 0.25;
      for (let i = 0; i < n; i++) {
        const d = drops[i]!;
        d.y += d.v * dt * 1.4;
        d.x += ang * d.v * dt * 1.4;
        if (d.y > 1.05) (d.y = -0.05), (d.x = Math.random());
        if (d.x > 1.05) d.x -= 1.1;
        const x = d.x * W, y = d.y * H, l = 16 * d.l;
        ctx.moveTo(x, y);
        ctx.lineTo(x - ang * l, y - l);
      }
      ctx.stroke();
    }
    // snow
    if (S.snow > 0.02) {
      const n = Math.round(flakes.length * S.snow);
      for (let i = 0; i < n; i++) {
        const f = flakes[i]!;
        f.y += f.v * dt * (1 + f.r * 0.3);
        f.x += (Math.sin(t * 0.8 + f.p) * 0.02 + S.wind * 0.02) * dt;
        if (f.y > 1.02) (f.y = -0.02), (f.x = Math.random());
        if (f.x > 1.02) f.x -= 1.04;
        ctx.fillStyle = `rgba(255,255,255,${(0.75 * S.snow).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(f.x * W, f.y * H, f.r, 0, 7);
        ctx.fill();
      }
    }
    // drops on the glass: they sit, grow, and now and then run down
    const wetGlass = Math.min(1, S.rain * 1.2);
    if (wetGlass > 0.05) {
      for (const d of glass) {
        if (d.run <= 0 && !still && Math.random() < dt * 0.06 * wetGlass) d.run = 1;
        if (d.run > 0) {
          d.vy = Math.min(0.25, d.vy + dt * 0.4);
          d.y += d.vy * dt;
          if (d.y > 1.05) (d.y = -0.02), (d.x = Math.random()), (d.run = 0), (d.vy = 0);
        }
        const x = d.x * W, y = d.y * H, r = d.r;
        ctx.fillStyle = `rgba(10,16,28,${(0.18 * wetGlass).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(x, y + r * 0.25, r, r * 1.15, 0, 0, 7);
        ctx.fill();
        ctx.fillStyle = `rgba(235,242,255,${(0.42 * wetGlass).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x - r * 0.3, y - r * 0.2, r * 0.38, 0, 7);
        ctx.fill();
        if (d.run > 0) {
          ctx.strokeStyle = `rgba(220,232,255,${(0.12 * wetGlass).toFixed(3)})`;
          ctx.lineWidth = r * 0.6;
          ctx.beginPath();
          ctx.moveTo(x, y - r);
          ctx.lineTo(x, y - r - 40 * d.vy * 6);
          ctx.stroke();
        }
      }
    }
  }
  return {
    set(o, instant) {
      if (o.hour !== undefined) S.toHour = ((o.hour % 24) + 24) % 24;
      if (o.wind !== undefined) S.wind = o.wind;
      if (o.cond) apply(o.cond, o.intensity ?? 0.7);
      if (instant) {
        S.hour = S.toHour;
        S.cloud = S.toCloud;
        S.rain = S.toRain;
        S.snow = S.toSnow;
        S.storm = S.toStorm;
      }
    },
    frame,
    flash,
    get hour() {
      return S.hour;
    },
    destroy: () => ro.disconnect(),
  };
}
/** Shared shell CSS for Sky screens (phone frame, glass cards, thin numerals). */
const SKY_CSS = `
.mmsk{--mmsk-a:var(--sky-accent,#7cc4ff);--mmsk-ink:var(--sky-ink,#04182b);--g:12px;--p:16px;--x:calc(var(--g) + var(--p));--mmsk-num:"SF Pro Display",-apple-system,"Segoe UI Variable Display","Segoe UI",Roboto,"Helvetica Neue",system-ui,sans-serif;position:relative;width:360px;max-width:100%;height:720px;border-radius:36px;overflow:hidden;color:#fff;font:15px/1.45 var(--mm-font-body,system-ui,sans-serif);box-shadow:inset 0 0 0 1px rgb(255 255 255/.1);isolation:isolate;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.mmsk *{box-sizing:border-box}
.mmsk__sky{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.mmsk__bar{position:relative;z-index:3;display:flex;justify-content:space-between;align-items:center;height:22px;margin-top:13px;padding:0 var(--x);font-size:13.5px;font-weight:600;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px rgb(0 0 0/.2)}
.mmsk__bar span:last-child{display:flex;align-items:center;gap:5px}
.mmsk__bar svg{display:block;height:11px;width:auto;fill:currentColor}
.mmsk__glass{background:rgb(255 255 255/.12);-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);box-shadow:inset 0 0 0 1px rgb(255 255 255/.16);border-radius:20px}
/* big numerals: a system face that really has a thin cut (the site font stops at 400) */
.mmsk__thin{font-family:var(--mmsk-num);font-weight:300;letter-spacing:-.035em;font-variant-numeric:tabular-nums}
/* no orphan words in titles and short copy */
.mmsk h1,.mmsk h2,.mmsk h3,.mmsk__head p,.mmsk__bal{text-wrap:balance}
.mmsk__lbl{font-size:12.5px;font-weight:600;color:rgb(255 255 255/.72)}
:where(.mmsk) button{font:inherit;color:inherit}
.mmsk button:focus-visible,.mmsk [tabindex]:focus-visible{outline:2px solid #fff;outline-offset:2px}
.mmsk__shade{position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(rgb(0 0 0/.22),rgb(0 0 0/.06) 34%,transparent 55%,rgb(0 0 0/.3))}
/* layout: a flex column between the status bar and the tab bar, so nothing depends on hand-picked top values */
.mmsk__page{position:absolute;left:0;right:0;top:40px;bottom:84px;display:flex;flex-direction:column;gap:12px;padding:0 var(--g) 12px}
.mmsk__head{padding:8px var(--p) 0}
.mmsk__head h2{margin:0;font-size:28px;line-height:1.1;font-weight:400;letter-spacing:-.02em;text-shadow:0 1px 10px rgb(0 0 0/.18)}
.mmsk__head p{margin:5px 0 0;font-size:14px;line-height:1.35;color:rgb(255 255 255/.8)}
.mmsk__card{padding:14px var(--p)}
/* module header: icon + small label left, optional action right (same on every card) */
.mmsk__mh{display:flex;align-items:center;gap:6px;min-height:28px;margin-bottom:8px;font-size:12.5px;font-weight:600;color:rgb(255 255 255/.72)}
.mmsk__mh svg{width:15px;height:15px;flex:none}
.mmsk__mh > :last-child:not(svg):not(span){margin-left:auto}
/* scrollers fade at their edges instead of cutting content */
.mmsk__fx{-webkit-mask:linear-gradient(90deg,transparent,#000 28px,#000 calc(100% - 28px),transparent);mask:linear-gradient(90deg,transparent,#000 28px,#000 calc(100% - 28px),transparent)}
.mmsk__fy{-webkit-mask:linear-gradient(transparent,#000 14px,#000 calc(100% - 28px),transparent);mask:linear-gradient(transparent,#000 14px,#000 calc(100% - 28px),transparent)}
/* axis labels sit exactly at their data position */
.mmsk__axis{position:relative;height:16px;font-size:11px;font-weight:600;color:rgb(255 255 255/.6);font-variant-numeric:tabular-nums}
.mmsk__axis span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}
.mmsk__axis span:first-child{transform:none}
.mmsk__axis span:last-child{transform:translateX(-100%)}
.mmsk__tabs{position:absolute;z-index:3;left:var(--g);right:var(--g);bottom:12px;display:flex;justify-content:space-around;padding:8px 4px 7px;border-radius:24px;background:rgb(10 16 30/.42);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:inset 0 0 0 1px rgb(255 255 255/.12)}
.mmsk__tabs button{display:grid;justify-items:center;gap:3px;min-width:54px;padding:4px 2px;border:0;background:none;color:rgb(255 255 255/.6);font-size:10.5px;font-weight:600;cursor:pointer;transition:color .2s}
.mmsk__tabs button svg{width:21px;height:21px}
.mmsk__tabs button[aria-current]{color:var(--mmsk-a)}
.mmsk-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
`;
export function skyInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmsk-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsk-css';
  s.textContent = SKY_CSS;
  document.head.appendChild(s);
}
/** Condition icons (stroke, 24px grid). */
export const SKY_ICON: Record<SkyCond | 'sunrise' | 'sunset' | 'wind' | 'drop' | 'moon', string> = {
  moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
  clear: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
  cloudy: '<path d="M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.1 9.1 4.5 4.5 0 0 0 7 18z"/>',
  rain: '<path d="M7 15h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.1 6.1 4.5 4.5 0 0 0 7 15z"/><path d="M9 18l-1 2.5M13 18l-1 2.5M17 18l-1 2.5"/>',
  snow: '<path d="M7 15h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.1 6.1 4.5 4.5 0 0 0 7 15z"/><path d="M9 19h.01M13 20h.01M17 19h.01"/>',
  storm: '<path d="M7 14h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.1 5.1 4.5 4.5 0 0 0 7 14z"/><path d="M12.5 15l-2.5 4h3l-2 3.5"/>',
  sunrise: '<path d="M4 18h16M7 14a5 5 0 0 1 10 0M12 4v4M9.5 6.5 12 4l2.5 2.5"/>',
  sunset: '<path d="M4 18h16M7 14a5 5 0 0 1 10 0M12 8V4M9.5 5.5 12 8l2.5-2.5"/>',
  wind: '<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
};
export const skyIcon = (k: keyof typeof SKY_ICON, size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SKY_ICON[k]}</svg>`;
export interface SkyHour {
  h: number;
  temp: number;
  cond: SkyCond;
  /** Chance of rain, 0–100. */
  rain: number;
  wind: number;
}
/** Demo forecast for one day: rain through the morning, clearing for sunset, a clear night. */
export function skyHours(): SkyHour[] {
  return Array.from({ length: 24 }, (_, h) => {
    const cond: SkyCond = h < 5 ? 'cloudy' : h < 9 ? 'rain' : h < 12 ? 'storm' : h < 15 ? 'rain' : h < 17 ? 'cloudy' : 'clear';
    const temp = Math.round(15 + 5 * Math.sin(((h - 9) / 24) * Math.PI * 2) - (cond === 'storm' ? 1.5 : 0));
    const rain = cond === 'storm' ? 90 : cond === 'rain' ? 60 + ((h * 7) % 25) : cond === 'cloudy' ? 20 : 0;
    return { h, temp, cond, rain, wind: cond === 'storm' ? 38 : cond === 'rain' ? 22 : 12 };
  });
}
export const SKY_WORD: Record<SkyCond, string> = { clear: 'Clear', cloudy: 'Cloudy', rain: 'Light rain', snow: 'Snow', storm: 'Thunderstorm' };
/** The app's bottom tab bar; `active` is the tab index (0 Today, 1 Hourly, 2 10 days, 3 Radar, 4 Places). */
export function skyTabs(active: number): string {
  const tabs: [string, string][] = [
    ['Today', '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>'],
    ['Hourly', '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'],
    ['10 days', '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>'],
    ['Radar', '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><path d="M12 12l5-5"/>'],
    ['Places', '<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'],
  ];
  return `<nav class="mmsk__tabs" aria-label="Sections">${tabs.map(([n, d], i) => `<button type="button"${i === active ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg><span>${n}</span></button>`).join('')}</nav>`;
}
/** Icon for a condition at an hour: clear nights get the moon. */
export const skyCondIcon = (c: SkyCond, h: number, size = 20) => skyIcon(c === 'clear' && (h >= 20 || h < 6) ? 'moon' : c, size);
/** One spring step for a {x, v} pair, sub-stepped for stability. */
export function skySpring(s: { x: number; v: number }, to: number, k: number, c: number, dt: number) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
/** Status bar with drawn signal, wifi and battery (not text glyphs). */
export function skyBar(time = '9:41'): string {
  return `<div class="mmsk__bar" aria-hidden="true"><span>${time}</span><span><svg viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx=".8"/><rect x="4.6" y="5" width="3" height="6" rx=".8"/><rect x="9.2" y="2.5" width="3" height="8.5" rx=".8"/><rect x="13.8" y="0" width="3" height="11" rx=".8"/></svg><svg viewBox="0 0 15 11"><path d="M7.5 2.2c2.3 0 4.4.9 6 2.4l1.1-1.2A10 10 0 0 0 7.5.6 10 10 0 0 0 .4 3.4l1.1 1.2a8.5 8.5 0 0 1 6-2.4zm0 3.3c1.4 0 2.6.5 3.6 1.4l1.1-1.2a6.8 6.8 0 0 0-9.4 0l1.1 1.2c1-.9 2.2-1.4 3.6-1.4zm0 3.3c.5 0 1 .2 1.3.5L7.5 10.9 6.2 9.3c.3-.3.8-.5 1.3-.5z"/></svg><svg viewBox="0 0 25 11"><rect x=".5" y=".5" width="21" height="10" rx="3" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="15" height="7" rx="1.6"/><path d="M23 3.8v3.4c.7-.3 1.2-1 1.2-1.7s-.5-1.4-1.2-1.7z" opacity=".5"/></svg></span></div>`;
}
/** Axis labels placed at their data position (0–1); ends are kept inside the box. */
export function skyAxis(ticks: [number, string][]): string {
  return `<div class="mmsk__axis" aria-hidden="true">${ticks.map(([p, t]) => `<span style="left:${(p * 100).toFixed(2)}%">${t}</span>`).join('')}</div>`;
}
/** A visibility-aware animation loop: pauses when the screen is off-screen. */
export function skyLoop(root: HTMLElement, frame: (dt: number) => void) {
  let raf = 0, last = performance.now(), on = true;
  const io = new IntersectionObserver(([e]) => {
    const was = on;
    on = !!e?.isIntersecting;
    if (on && !was) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  });
  io.observe(root);
  function tick(now: number) {
    if (!on) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    frame(dt);
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return () => {
    on = false;
    cancelAnimationFrame(raf);
    io.disconnect();
  };
}
// ---- end Sky kit ----
export function createSkyPlaces(host: HTMLElement, opts: SkyPlacesOptions = {}): SkyPlaces {
  skyInjectCss();
  injectCss();
  const places = opts.places ?? PLACES;
  const now = opts.now ?? new Date().getHours() + new Date().getMinutes() / 60;
  const root = document.createElement('div');
  root.className = 'mmsk mmsp2';
  root.innerHTML = `${skyBar()}
    <div class="mmsk__page"><header class="mmsk__head"><h2>Places</h2><p>Each card shows the sky there right now</p></header><label class="mmsp2__search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg><input type="search" placeholder="Search for a city" aria-label="Search places"></label>
    <ul class="mmsp2__list mmsk__fy"></ul><p class="mmsp2__none" role="status"></p></div>${skyTabs(4)}`;
  host.append(root);
  const list = root.querySelector('.mmsp2__list')!;
  const input = root.querySelector('input') as HTMLInputElement;
  const none = root.querySelector('.mmsp2__none') as HTMLElement;
  // the cards' sun and colours follow 6:00 → 20:00 like the big sky; Tokyo at night, etc.
  const local = (p: SkyPlace) => (((now + p.offset) % 24) + 24) % 24;
  const clock = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`;
  const cards = places.map((p) => {
    const li = document.createElement('li');
    li.className = 'mmsp2__item';
    const h = local(p);
    li.innerHTML = `<div><button class="mmsp2__card" type="button" aria-expanded="false"><canvas aria-hidden="true"></canvas><span><b>${p.name}</b><small>${clock(h)} · ${SKY_WORD[p.cond]}</small></span><strong>${p.temp}°</strong><em>H ${p.hi}°  L ${p.lo}° · ${p.country}</em></button></div>`;
    const btn = li.querySelector('button')!;
    btn.setAttribute('aria-label', `${p.name}, ${p.country}. ${clock(h)} there, ${p.temp} degrees, ${SKY_WORD[p.cond]}. High ${p.hi}, low ${p.lo}.`);
    const sky = skyScene(li.querySelector('canvas')!, { hour: h, cond: p.cond, intensity: 0.8, glass: false, clouds: 4 });
    btn.addEventListener('click', () => {
      user = true;
      const open = !li.classList.contains('open');
      cards.forEach((c) => {
        c.li.classList.toggle('open', open && c.li === li);
        c.btn.setAttribute('aria-expanded', String(open && c.li === li));
      });
      if (open) opts.onOpen?.(p);
    });
    list.append(li);
    return { li, btn, sky, p };
  });
  let user = false;
  const filter = () => {
    const q = input.value.trim().toLowerCase();
    let n = 0;
    for (const c of cards) {
      const on = !q || `${c.p.name} ${c.p.country}`.toLowerCase().includes(q);
      c.li.classList.toggle('off', !on);
      c.btn.tabIndex = on ? 0 : -1;
      n += on ? 1 : 0;
    }
    none.style.display = n ? 'none' : 'block';
    none.textContent = n ? `${n} places` : `No saved place matches “${input.value.trim()}”.`;
  };
  input.addEventListener('input', () => {
    user = true;
    filter();
  });
  let auto = 0, step = 0;
  const stop = skyLoop(root, (dt) => {
    if (opts.autoplay && !user) {
      auto += dt;
      const word = 'to';
      if (step === 0 && auto > 1.4) (cards[2]!.li.classList.add('open'), step++);
      if (step === 1 && auto > 3.4) (cards[2]!.li.classList.remove('open'), step++);
      if (step >= 2 && step < 2 + word.length && auto > 3.8 + (step - 2) * 0.3) (input.value = word.slice(0, step - 1), filter(), step++);
      if (step === 2 + word.length && auto > 6.4) (input.value = '', filter(), (step = 0), (auto = 0));
    }
    for (const c of cards) if (!c.li.classList.contains('off')) c.sky.frame(dt);
  });
  return {
    destroy() {
      stop();
      cards.forEach((c) => c.sky.destroy());
      root.remove();
    },
  };
}


/** Recolor: Sky components read --sky-accent / --sky-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--sky-accent': accent, '--sky-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#04182b';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#04182b' : '#ffffff';
}
