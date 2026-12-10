import { useEffect, useRef } from "react";

type Weather = "field" | "rain" | "sea" | "dawn";
const weathers: Weather[] = ["field", "rain", "sea", "dawn"];

const palettes: Record<Weather, {
  sky: [string, string, string]; hills: [string, string]; water: [string, string];
  land: [string, string]; path: string; shadow: string; flecks: string;
}> = {
  field: { sky: ["#092f39", "#276a67", "#959d4d"], hills: ["#81914e", "#326b5f"], water: ["#73a88d", "#1a6a6b"], land: ["#71913d", "#294d43"], path: "#cf8568", shadow: "#032d34", flecks: "#dec077" },
  rain: { sky: ["#0b2d3e", "#315e68", "#60746d"], hills: ["#687d62", "#2d5459"], water: ["#6f989a", "#164d61"], land: ["#4c7968", "#163d4b"], path: "#ac736d", shadow: "#082735", flecks: "#bbd0b1" },
  sea: { sky: ["#071d38", "#164e61", "#774f6b"], hills: ["#48577a", "#243e66"], water: ["#308589", "#092e58"], land: ["#345c61", "#092d3b"], path: "#af635f", shadow: "#031b2c", flecks: "#d99b86" },
  dawn: { sky: ["#122d45", "#39736f", "#bf796d"], hills: ["#56698b", "#3a666c"], water: ["#90ad85", "#1b6673"], land: ["#718c58", "#234b4d"], path: "#da8a68", shadow: "#082b35", flecks: "#f0bf8c" },
};

function random(seed: number) {
  let state = seed >>> 0;
  return () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
}

function fillGradient(ctx: CanvasRenderingContext2D, stops: string[], y0: number, y1: number, width: number) {
  const gradient = ctx.createLinearGradient(0, y0, 0, y1);
  stops.forEach((color, i) => gradient.addColorStop(i / (stops.length - 1), color));
  ctx.fillStyle = gradient; ctx.fillRect(0, y0, width, y1 - y0);
}

function field(ctx: CanvasRenderingContext2D, width: number, height: number, colors: [string, string], y: number, bend: number) {
  const gradient = ctx.createLinearGradient(0, y, 0, height);
  gradient.addColorStop(0, colors[0]); gradient.addColorStop(1, colors[1]);
  ctx.fillStyle = gradient;
  ctx.beginPath(); ctx.moveTo(-30, y + bend);
  ctx.bezierCurveTo(width * .26, y - bend, width * .46, y + bend * 1.3, width * .67, y - bend * .2);
  ctx.bezierCurveTo(width * .87, y - bend * .85, width + 30, y + bend * .15, width + 30, y + bend * .15);
  ctx.lineTo(width + 30, height + 30); ctx.lineTo(-30, height + 30); ctx.closePath(); ctx.fill();
}

function paint(canvas: HTMLCanvasElement, weather: Weather) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return;
  const bounds = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
  const width = Math.max(1, bounds.width), height = Math.max(1, bounds.height);
  canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
  ctx.scale(dpr, dpr);
  const r = random(713 + weathers.indexOf(weather) * 29);
  const p = palettes[weather];
  const horizon = height * (width < 700 ? .42 : .49);
  const shore = height * (width < 700 ? .59 : .67);

  fillGradient(ctx, p.sky, 0, horizon + height * .2, width);

  // Broad pastel masses, deliberately without hard landscape contours.
  ctx.save(); ctx.filter = `blur(${Math.max(14, width * .032)}px)`;
  for (const [x, y, rx, ry, color] of [
    [.04, .20, .29, .21, "#b96866"], [.91, .21, .3, .25, p.hills[0]],
    [.42, .39, .48, .16, p.hills[0]], [.83, .4, .41, .18, p.hills[1]],
  ] as const) {
    ctx.globalAlpha = weather === "rain" ? .26 : .4;
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(width * x, height * y, width * rx, height * ry, -.1, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore(); ctx.globalAlpha = 1;
  field(ctx, width, height, p.hills, horizon - height * .06, height * .055);

  const lake = ctx.createLinearGradient(0, horizon, 0, shore);
  lake.addColorStop(0, p.water[0]); lake.addColorStop(.52, p.water[1]); lake.addColorStop(1, p.water[0]);
  ctx.fillStyle = lake; ctx.beginPath(); ctx.moveTo(-20, horizon);
  ctx.quadraticCurveTo(width * .45, horizon - height * .014, width + 20, horizon + height * .005);
  ctx.lineTo(width + 20, shore); ctx.quadraticCurveTo(width * .48, shore - height * .016, -20, shore + height * .016); ctx.closePath(); ctx.fill();

  // Small reflected light, never a photorealistic sun.
  ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.filter = "blur(15px)";
  const sheen = ctx.createLinearGradient(width * .1, horizon, width * .85, shore);
  sheen.addColorStop(0, "#e5aa8260"); sheen.addColorStop(.6, "#e9c18498"); sheen.addColorStop(1, "#e5c7a500");
  ctx.fillStyle = sheen; ctx.fillRect(width * .12, horizon + 5, width * .72, shore - horizon - 10); ctx.restore();

  field(ctx, width, height, p.land, shore - height * .018, height * .065);

  // A wandering path is the one clear gesture in the composition.
  ctx.save(); ctx.filter = `blur(${Math.max(5, width * .012)}px)`; ctx.fillStyle = p.path;
  ctx.beginPath(); ctx.moveTo(-width * .11, height * .76);
  ctx.bezierCurveTo(width * .24, height * .69, width * .35, shore + height * .01, width * .57, shore - height * .017);
  ctx.bezierCurveTo(width * .45, height * .73, width * .75, height * .74, width * 1.12, height * .94);
  ctx.lineTo(width * 1.12, height * 1.1);
  ctx.bezierCurveTo(width * .63, height * .86, width * .26, height * .78, -width * .11, height * .88);
  ctx.closePath(); ctx.fill(); ctx.restore();

  // Layer broad, irregular dry-brush marks rather than crisp illustrated trees.
  for (let i = 0; i < 250; i++) {
    const x = r() * width, y = r() * height;
    const inWater = y > horizon && y < shore;
    ctx.globalAlpha = (inWater ? .045 : .095) * (.4 + r());
    ctx.strokeStyle = inWater ? (r() > .5 ? "#e5cea6" : "#c5e1c4") : (r() > .56 ? p.flecks : p.shadow);
    ctx.lineWidth = Math.max(1, width * (inWater ? .001 : .0025)) * (1 + r() * 2.4);
    ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x + width * (inWater ? .018 : .009) * (r() - .2), y - height * (inWater ? .001 : .026) * r()); ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Two barely-there people: a memory in the landscape, not illustrated protagonists.
  const scale = Math.max(2.5, Math.min(width, height) * .007);
  const figureY = shore - height * .025, figureX = width * .54;
  for (let i = 0; i < 2; i++) {
    const x = figureX + i * scale * 3.1, y = figureY + (i ? scale * .36 : 0);
    ctx.fillStyle = i ? "#d9b8a0" : "#f2dcc2"; ctx.beginPath(); ctx.arc(x, y - scale * 2.2, scale * .7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = i ? "#bd695d" : "#d9d3b7"; ctx.beginPath(); ctx.moveTo(x - scale * .9, y - scale * 1.4);
    ctx.lineTo(x + scale * 1.1, y - scale * 1.3); ctx.lineTo(x + scale * 1.7, y + scale * .9); ctx.lineTo(x - scale * 1.4, y + scale * .9); ctx.closePath(); ctx.fill();
  }

  // Heavy near-field shapes keep the palette nocturnal.
  ctx.save(); ctx.filter = `blur(${Math.max(18, width * .04)}px)`; ctx.fillStyle = p.shadow;
  for (const [x, y, rx, ry] of [[-.12,.87,.4,.11],[.17,1.05,.48,.21],[1.04,.82,.4,.09]] as const) {
    ctx.globalAlpha = .72; ctx.beginPath(); ctx.ellipse(width*x,height*y,width*rx,height*ry,.1,0,Math.PI*2); ctx.fill();
  }
  ctx.restore();

  // Fine canvas weave and pigment speckles, made once per scene and viewport.
  const texture = ctx.createImageData(Math.ceil(width / 2), Math.ceil(height / 2));
  for (let i = 0; i < texture.data.length; i += 4) {
    const n = r() > .5 ? 255 : 10;
    texture.data[i] = n; texture.data[i+1] = n; texture.data[i+2] = n; texture.data[i+3] = 9 + Math.floor(r()*22);
  }
  const grain = document.createElement("canvas"); grain.width = texture.width; grain.height = texture.height;
  grain.getContext("2d")?.putImageData(texture, 0, 0); ctx.drawImage(grain, 0, 0, width, height);
}

export function MemoryWorld({ world, still }: { world: Weather; still: boolean }) {
  const refs = useRef<Record<Weather, HTMLCanvasElement | null>>({ field: null, rain: null, sea: null, dawn: null });
  useEffect(() => {
    const redraw = () => weathers.forEach(weather => { const canvas = refs.current[weather]; if (canvas) paint(canvas, weather); });
    redraw();
    const observer = new ResizeObserver(redraw);
    if (refs.current.field) observer.observe(refs.current.field);
    return () => observer.disconnect();
  }, []);
  return <div className={`n3-memory n3-memory--${world} ${still ? "n3-memory--still" : ""}`} aria-hidden="true">
    {weathers.map(weather => <canvas key={weather} className={`n3-memory__canvas n3-memory__canvas--${weather}`} ref={node => { refs.current[weather] = node; }}/>)}
    <div className="n3-memory__rain"/>
    <div className="n3-memory__wind">{Array.from({ length: 11 }, (_, i) => <i key={i} style={{ left: `${(i * 17 + 8) % 95}%`, top: `${(i * 19 + 21) % 85}%`, animationDelay: `${i * -1.7}s` }}/>)}</div>
    <div className="n3-memory__ripples">{[15, 33, 54, 77].map((x, i) => <i key={x} style={{ left: `${x}%`, top: `${47 + i % 2 * 5}%`, animationDelay: `${i * -1.8}s` }}/>)}</div>
    <div className="n3-memory__shade"/>
  </div>;
}
