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
    <div className="n3-scene n3-scene--field"/>
    <div className="n3-scene n3-scene--rain"/>
    <div className="n3-scene n3-scene--sea"/>
    <div className="n3-rain"/>
    <div className="n3-wind">{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ left: `${8 + i * 10}%`, top: `${13 + (i * 19) % 70}%`, animationDelay: `${i * -1.7}s` }}/>)}</div>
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
