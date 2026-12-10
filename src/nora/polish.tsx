import { useState } from "react";
import { Compass, Volume2, VolumeX, X } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "../components/ui/sheet";
import { languages, tr, type I18n, type Locale } from "./content";
import "./polish.css";

const extra = {
  menu: tr("Journey menu", "Menu da jornada", "Menú del viaje", "Reisemenü"),
  menuHint: tr("Everything stays on this device.", "Tudo fica neste dispositivo.", "Todo se queda en este dispositivo.", "Alles bleibt auf diesem Gerät."),
  soundOn: tr("Sound on", "Som ligado", "Sonido activado", "Ton an"),
  soundOff: tr("Sound off", "Som desligado", "Sonido desactivado", "Ton aus"),
  sound: tr("Sound", "Som", "Sonido", "Klang"),
  volume: tr("Volume", "Volume", "Volumen", "Lautstärke"),
  soundNote: tr("Soft, generated sound that follows each place. Off until you choose.", "Som suave, gerado para cada lugar. Desligado até você escolher.", "Sonido suave, generado para cada lugar. Apagado hasta que elijas.", "Sanfter, erzeugter Klang für jeden Ort. Aus, bis du es wählst."),
  atlas: tr("Atlas", "Atlas", "Atlas", "Atlas"),
  atlasNote: tr("Return to a place you have already been.", "Volte a um lugar onde você já esteve.", "Vuelve a un lugar donde ya estuviste.", "Kehre an einen Ort zurück, an dem du schon warst."),
  motion: tr("Calm motion", "Movimento calmo", "Movimiento calmo", "Ruhige Bewegung"),
  language: tr("Language", "Idioma", "Idioma", "Sprache"),
  restart: tr("Begin again", "Recomeçar", "Empezar de nuevo", "Neu beginnen"),
  restartSure: tr("Erase my answers and begin again", "Apagar minhas respostas e recomeçar", "Borrar mis respuestas y empezar", "Antworten löschen und neu beginnen"),
  close: tr("Close", "Fechar", "Cerrar", "Schließen"),
  threads: tr("Threads that appeared in your answers", "Fios que apareceram nas suas respostas", "Hilos que aparecieron en tus respuestas", "Fäden, die in deinen Antworten auftauchten"),
  threadsNote: tr("Brighter means it came up more often. Not a score.", "Mais brilho significa que apareceu mais vezes. Não é uma nota.", "Más brillo significa que apareció más veces. No es una puntuación.", "Heller heißt: kam öfter vor. Keine Wertung."),
  chapters: { room: tr("The room", "O quarto", "La habitación", "Das Zimmer"), threshold: tr("The threshold", "O limiar", "El umbral", "Die Schwelle"), garden: tr("The garden", "O jardim", "El jardín", "Der Garten"), encounter: tr("The encounter", "O encontro", "El encuentro", "Die Begegnung"), mirror: tr("The mirror", "O espelho", "El espejo", "Der Spiegel") } as Record<string, I18n>,
};

type Thread = { name: I18n; strength: number };

/** A constellation, not a bar chart: size and glow show how often a theme came up — never a number. */
export function ThreadsChart({ threads, lang, still }: { threads: Thread[]; lang: Locale; still: boolean }) {
  const shown = threads.filter(t => t.strength > 0).sort((a, b) => b.strength - a.strength).slice(0, 6);
  if (shown.length < 2) return null;
  const max = Math.max(...shown.map(t => t.strength)), cx = 150, cy = 105;
  const points = shown.map((t, i) => {
    const a = -Math.PI / 2 + (i / shown.length) * Math.PI * 2, r = 62 + (i % 2) * 10;
    return { t, x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * .82, lx: cx + Math.cos(a) * 100, ly: cy + Math.sin(a) * 84, a, size: 4 + (t.strength / max) * 7, glow: .35 + (t.strength / max) * .65 };
  });
  return <figure className={`nx-chart ${still ? "nx-chart--still" : ""}`}>
    <svg viewBox="0 0 300 210" role="img" aria-label={`${extra.threads[lang]}: ${shown.map(t => t.name[lang]).join(", ")}`}>
      <defs><radialGradient id="nx-glow"><stop offset="0" stopColor="#f6d3a8" stopOpacity="1"/><stop offset="1" stopColor="#f6d3a8" stopOpacity="0"/></radialGradient></defs>
      {points.map((p, i) => <line key={`c${i}`} className="nx-line" style={{ animationDelay: `${i * .12}s` }} x1={cx} y1={cy} x2={p.x} y2={p.y} pathLength={1}/>)}
      {points.map((p, i) => { const n = points[(i + 1) % points.length]; return n && points.length > 2 ? <line key={`r${i}`} className="nx-line nx-line--ring" style={{ animationDelay: `${.5 + i * .1}s` }} x1={p.x} y1={p.y} x2={n.x} y2={n.y} pathLength={1}/> : null; })}
      <circle cx={cx} cy={cy} r="5" fill="#f6d3a8"/><circle cx={cx} cy={cy} r="22" fill="url(#nx-glow)" opacity=".5"/>
      {points.map((p, i) => <g key={p.t.name.en} className="nx-node" style={{ animationDelay: `${.3 + i * .15}s` }}>
        <circle cx={p.x} cy={p.y} r={p.size * 2.6} fill="url(#nx-glow)" opacity={p.glow * .6}/><circle cx={p.x} cy={p.y} r={p.size} fill="#f6d3a8" opacity={.55 + p.glow * .45}/>
        <text x={p.lx} y={p.ly} textAnchor={Math.cos(p.a) > .3 ? "start" : Math.cos(p.a) < -.3 ? "end" : "middle"} dominantBaseline="middle">{p.t.name[lang]}</text>
      </g>)}
    </svg>
    <figcaption>{extra.threadsNote[lang]}</figcaption>
  </figure>;
}

type MenuProps = {
  lang: Locale; step: number; chapters: { id: string; step: number }[]; soundOn: boolean; volume: number; still: boolean;
  onJump: (step: number) => void; onSound: () => void; onVolume: (v: number) => void; onStill: () => void; onLang: (l: Locale) => void; onRestart: () => void;
};

export function SoundButton({ lang, on, onClick }: { lang: Locale; on: boolean; onClick: () => void }) {
  const label = (on ? extra.soundOn : extra.soundOff)[lang];
  return <button className="q-motion" onClick={onClick} aria-pressed={on} aria-label={label} title={`${label} (M)`}>{on ? <Volume2 size={16}/> : <VolumeX size={16}/>}</button>;
}

export function JourneyMenu(p: MenuProps) {
  const [open, setOpen] = useState(false), [sure, setSure] = useState(false);
  const l = p.lang;
  return <Sheet open={open} onOpenChange={o => { setOpen(o); if (!o) setSure(false); }}>
    <SheetTrigger asChild><button className="q-motion" aria-label={extra.menu[l]} title={`${extra.menu[l]} (Esc)`}><Compass size={16}/></button></SheetTrigger>
    <SheetContent side="right" className="nx-menu [&>button]:hidden">
      <button className="nx-close" onClick={() => setOpen(false)} aria-label={extra.close[l]}><X size={18}/></button>
      <SheetTitle className="nx-title">{extra.menu[l]} <i>✳</i></SheetTitle>
      <SheetDescription className="nx-sub">{extra.menuHint[l]}</SheetDescription>
      <section><h3>{extra.atlas[l]}</h3><p>{extra.atlasNote[l]}</p>
        <ol className="nx-atlas">{p.chapters.map(c => { const reached = p.step >= c.step; return <li key={c.id}><button disabled={!reached} aria-current={reached && p.step < (p.chapters.find(n => n.step > c.step)?.step ?? Infinity) && p.step >= c.step ? "step" : undefined} onClick={() => { p.onJump(c.step); setOpen(false); }}><span className="nx-pip"/>{extra.chapters[c.id]?.[l] ?? c.id}</button></li>; })}</ol>
      </section>
      <section><h3>{extra.sound[l]}</h3><p>{extra.soundNote[l]}</p>
        <div className="nx-row"><button className="nx-pill" aria-pressed={p.soundOn} onClick={p.onSound}>{p.soundOn ? <Volume2 size={15}/> : <VolumeX size={15}/>}{(p.soundOn ? extra.soundOn : extra.soundOff)[l]}</button>
          <label className="nx-range"><span>{extra.volume[l]}</span><input type="range" min={0} max={100} value={Math.round(p.volume * 100)} onChange={e => p.onVolume(Number(e.target.value) / 100)}/></label></div>
      </section>
      <section className="nx-row nx-row--split"><label className="nx-field"><span>{extra.language[l]}</span><select value={l} onChange={e => p.onLang(e.target.value as Locale)}>{languages.map(x => <option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
        <button className="nx-pill" aria-pressed={p.still} onClick={p.onStill}>{extra.motion[l]}</button></section>
      <section>{!sure ? <button className="nx-quiet" onClick={() => setSure(true)}>{extra.restart[l]}</button>
        : <button className="nx-quiet nx-quiet--warn" onClick={() => { p.onRestart(); setOpen(false); setSure(false); }}>{extra.restartSure[l]}</button>}</section>
    </SheetContent>
  </Sheet>;
}
