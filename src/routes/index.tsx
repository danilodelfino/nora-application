import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Globe2, Pause, Play } from "lucide-react";
import { languages, type Locale } from "../nora/content";
import { copy, makeReflection, passage } from "../nora/experience-v3-content";
import "../nora/v3.css";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "NORA — A place to begin" },
    { name: "description", content: "A quiet passage through memory, closeness and the relationship with yourself." },
  ] }),
  component: Nora,
});

type World = "field" | "rain" | "sea" | "dawn";
function Landscape({ world, still }: { world: World; still: boolean }) {
  return <div className={`n3-landscape n3-landscape--${world} ${still ? "n3-landscape--still" : ""}`} aria-hidden="true">
    <div className="n3-sky" />
    <svg className="n3-painting" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="lake" x2=".35" y2="1"><stop stopColor="#cbded2"/><stop offset=".5" stopColor="#799ca0"/><stop offset="1" stopColor="#29495e"/></linearGradient>
        <linearGradient id="front" x2="0" y2="1"><stop stopColor="#648871"/><stop offset="1" stopColor="#183a43"/></linearGradient>
        <radialGradient id="glow"><stop stopColor="#fff4c9" stopOpacity=".8"/><stop offset="1" stopColor="#fff4c9" stopOpacity="0"/></radialGradient>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".48" numOctaves="3" seed="7"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".1"/></feComponentTransfer></filter>
      </defs>
      <circle className="n3-halo" cx="1100" cy="220" r="290" fill="url(#glow)"/><circle className="n3-sun" cx="1100" cy="220" r="76" fill="#ffe5b6" opacity=".8"/>
      <g className="n3-cloud one" fill="#f3e5d6" opacity=".26"><ellipse cx="260" cy="183" rx="211" ry="31"/><ellipse cx="340" cy="165" rx="126" ry="46"/><ellipse cx="144" cy="198" rx="118" ry="20"/></g>
      <g className="n3-cloud two" fill="#e2dddd" opacity=".2"><ellipse cx="1250" cy="114" rx="207" ry="23"/><ellipse cx="1350" cy="100" rx="123" ry="40"/></g>
      <path d="M0 464Q170 340 297 419T540 408Q704 297 832 393T1041 382Q1189 313 1320 400T1600 350V900H0Z" fill="#9cb1a3" opacity=".5"/>
      <path d="M0 526Q193 400 343 481Q464 401 570 444Q733 384 919 473Q1096 369 1230 432Q1400 378 1600 488V900H0Z" fill="#658f8e" opacity=".68"/>
      <path className="n3-water" d="M0 535Q420 512 800 541Q1190 514 1600 530V900H0Z" fill="url(#lake)"/>
      <g className="n3-water-lines" stroke="#f8efdb" fill="none" strokeLinecap="round" opacity=".44"><path d="M515 558q180 14 360 0m-480 30q222 18 510-2m82-23q138 9 321 0M290 652q282 15 640-8m148-6q148 8 268-3M498 748q377-19 668 0" strokeWidth="2.5"/><path d="M620 579q130 8 240 0M734 615q208 10 332-2M105 696q190 10 287 0"/></g>
      <path d="M0 573Q214 508 403 552Q525 571 655 633Q275 662 0 768Z" fill="#416f6a"/>
      <path d="M1600 563Q1410 500 1270 555Q1116 586 1020 658Q1380 628 1600 772Z" fill="#4c766d"/>
      <path d="M0 663Q219 586 391 659Q544 703 693 900H0Z" fill="url(#front)"/>
      <path d="M1600 675Q1385 622 1190 687Q1088 752 1000 900H1600Z" fill="url(#front)"/>
      <g className="n3-tree" transform="translate(1275 80)">
        <path d="M121 803Q147 650 104 531Q70 420 88 261M102 529Q174 421 196 329M96 477Q24 386 5 321" fill="none" stroke="#253d3b" strokeWidth="25" strokeLinecap="round"/>
        <path d="M92 344Q25 323 3 243Q42 263 77 259Q38 184 75 110Q100 154 126 159Q145 72 217 50Q196 124 231 167Q295 116 345 151Q296 185 286 224Q359 235 380 295Q307 281 274 314Q310 381 275 421Q232 383 196 377Q157 427 109 420Q119 368 92 344Z" fill="#385f54"/>
        <path d="M86 287Q48 235 77 175M161 184Q174 128 210 89M257 226Q306 198 337 204M212 327Q276 337 288 380" fill="none" stroke="#8eaa85" strokeWidth="12" opacity=".42" strokeLinecap="round"/>
      </g>
      <g className="n3-house" transform="translate(265 468)"><path d="M0 61L72 8L143 59V129H5Z" fill="#dcc1a1"/><path d="M-7 61L72-1L153 61L137 65L71 17L9 70Z" fill="#694f4b"/><path d="M28 86h26v27H28zM92 82h27v34H92z" fill="#3a6269"/><path d="M78 129V76h17v53" fill="#67534d"/><path d="M117 18V-25h12v51" fill="#65514d"/></g>
      <g className="n3-grass" fill="none" stroke="#abc294" strokeLinecap="round" strokeWidth="4"><path d="M14 900Q62 754 72 728M34 900Q103 765 152 731M118 900Q117 772 97 735M180 900Q216 757 267 692M250 900Q220 786 170 754M346 900Q376 747 434 710M389 900Q427 792 466 772M1430 900Q1404 760 1380 713M1510 900Q1496 772 1452 742M1570 900Q1518 757 1490 716"/></g>
      <g fill="none" stroke="#294b52" strokeWidth="2" strokeLinecap="round"><path d="M780 268q18-17 36 0q18-16 36-4M851 230q12-11 24 0q14-10 27-1M734 307q10-8 20 1q14-11 29-3"/></g>
      <rect width="1600" height="900" filter="url(#grain)" opacity=".6"/>
    </svg>
    <div className="n3-rain"/><div className="n3-wind">{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ left: `${8 + i * 10}%`, top: `${13 + (i * 19) % 70}%`, animationDelay: `${i * -1.7}s` }}/>)}</div>
    <div className="n3-ripples">{[12, 31, 53, 74, 91].map((x, i) => <i key={x} style={{ left: `${x}%`, bottom: `${9 + (i % 3) * 6}%`, animationDelay: `${i * -1.8}s` }}/>)}</div>
    <div className="n3-vignette"/>
  </div>;
}

function Nora() {
  const [lang, setLang] = useState<Locale>("en");
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [still, setStill] = useState(false);
  const [view, setView] = useState<"journey" | "next">("journey");
  const [saved, setSaved] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const item = passage[step];
  const result = step >= passage.length;
  const reflection = result ? makeReflection(answers, lang) : null;
  const world: World = result ? "dawn" : item ? item.kind === "pause" ? item.world : item.question.world : "field";
  const section = world === "field" ? copy.origins : world === "rain" ? copy.closeness : copy.self;
  const questionCount = passage.filter(p => p.kind === "question").length;
  const currentQuestion = passage.slice(0, step + 1).filter(p => p.kind === "question").length;
  useEffect(() => { document.documentElement.lang = lang; return () => { document.documentElement.lang = "en"; }; }, [lang]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const goBack = () => { if (timer.current) clearTimeout(timer.current); setSaved(false); if (view === "next") { setView("journey"); return; } setStep(s => Math.max(-1, s - 1)); };
  const choose = (id: string) => {
    if (!item || item.kind !== "question") return;
    if (timer.current) clearTimeout(timer.current);
    setAnswers(previous => ({ ...previous, [item.question.id]: id }));
    timer.current = setTimeout(() => setStep(s => s + 1), 580);
  };
  const beginAgain = () => { if (timer.current) clearTimeout(timer.current); setAnswers({}); setStep(-1); setView("journey"); setSaved(false); };
  const saveReflection = () => {
    if (!reflection) return;
    const text = `NORA — ${copy.reflectionEyebrow[lang]}\n\n${reflection.title[lang]}\n\n${copy.shared[lang]}\n${reflection.evidence.join("\n")}\n\n${copy.possibility[lang]}\n${reflection.thought[lang]}\n\n${copy.question[lang]}\n${reflection.question[lang]}\n`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "nora-first-reflection.txt"; link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000); setSaved(true);
  };
  return <div className={`n3-app n3-app--${world}`}>
    <Landscape world={world} still={still}/>
    <header className="n3-header"><button className="n3-wordmark" onClick={beginAgain} aria-label="NORA — begin again">NORA<span>✳</span></button><div className="n3-tools"><button className="n3-motion" onClick={() => setStill(s => !s)} aria-label={(still ? copy.resumeMotion : copy.reduceMotion)[lang]} title={(still ? copy.resumeMotion : copy.reduceMotion)[lang]}>{still ? <Play size={16}/> : <Pause size={16}/>}</button><label className="n3-language"><Globe2 size={16}/><span className="n3-visually-hidden">{copy.language[lang]}</span><select aria-label={copy.language[lang]} value={lang} onChange={event => setLang(event.target.value as Locale)}>{languages.map(language => <option value={language.id} key={language.id}>{language.label}</option>)}</select></label></div></header>
    {step >= 0 && <button className="n3-back" onClick={goBack} aria-label={copy.back[lang]}><ArrowLeft size={18}/><span>{copy.back[lang]}</span></button>}
    <main className={`n3-stage ${result ? "n3-stage--result" : ""}`} key={view === "next" ? "next" : step}>
      {step < 0 && <div className="n3-opening n3-enter"><p className="n3-overline">{copy.invitation[lang]}</p><h1>NORA</h1><p className="n3-opening-line">{copy.intro[lang]}</p><p className="n3-opening-small">{copy.introSmall[lang]}</p><button className="n3-cta" onClick={() => setStep(0)}>{copy.begin[lang]}<ArrowRight size={18}/></button></div>}
      {item?.kind === "question" && <div className="n3-question n3-enter"><div className="n3-question-heading"><span className="n3-overline">{section[lang]}</span><span className="n3-count">{String(currentQuestion).padStart(2, "0")} <span>/</span> {String(questionCount).padStart(2, "0")}</span></div><h1>{item.question.prompt[lang]}</h1><div className="n3-answers">{item.question.answers.map(answer => <button key={answer.id} className={`n3-answer ${answers[item.question.id] === answer.id ? "n3-answer--chosen" : ""}`} aria-pressed={answers[item.question.id] === answer.id} onClick={() => choose(answer.id)}><span>{answer.label[lang]}</span><span className="n3-answer-indicator">{answers[item.question.id] === answer.id && <Check size={16}/>}</span></button>)}</div><button className="n3-pass" onClick={() => { if (timer.current) clearTimeout(timer.current); setStep(s => s + 1); }}>{copy.skip[lang]} <ArrowRight size={14}/></button></div>}
      {item?.kind === "pause" && <div className="n3-pause n3-enter"><div className="n3-pause-symbol" aria-hidden="true">∿</div><p>{item.text[lang]}</p><button className="n3-cta" onClick={() => setStep(s => s + 1)}>{item.action[lang]}<ArrowRight size={18}/></button></div>}
      {result && view === "journey" && <div className="n3-result n3-enter"><p className="n3-overline">{copy.reflectionEyebrow[lang]}</p><h1>{reflection?.title[lang] ?? copy.noEvidenceTitle[lang]}</h1>{reflection ? <><div className="n3-result-copy"><div><h2>{copy.shared[lang]}</h2><ul>{reflection.evidence.map(line => <li key={line}>{line}</li>)}</ul></div><div><h2>{copy.possibility[lang]}</h2><p>{reflection.thought[lang]}</p></div><div className="n3-result-question"><h2>{copy.question[lang]}</h2><p>{reflection.question[lang]}</p></div></div><div className="n3-result-actions"><button className="n3-cta" onClick={() => setView("next")}>{copy.continueJourney[lang]}<ArrowRight size={17}/></button><button className="n3-text-button" onClick={saveReflection}>{copy.save[lang]}</button></div>{saved && <p className="n3-saved" role="status">{copy.saved[lang]}</p>}</> : <p className="n3-no-evidence">{copy.noEvidence[lang]}</p>}</div>}
      {result && view === "next" && <div className="n3-pause n3-enter"><div className="n3-pause-symbol" aria-hidden="true">✳</div><h1>{copy.nextTitle[lang]}</h1><p>{copy.nextBody[lang]}</p><button className="n3-cta" onClick={beginAgain}>{copy.restart[lang]}<ArrowRight size={17}/></button></div>}
    </main>
    {step >= 0 && !result && <div className="n3-progress" aria-label={`${currentQuestion} / ${questionCount}`}><span style={{ width: `${Math.min(100, currentQuestion / questionCount * 100)}%` }}/></div>}
    <footer className="n3-footer"><span>{step < 0 ? copy.gentle[lang] : copy.privacy[lang]}</span><span>NORA · 001</span></footer>
  </div>;
}
