import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Globe2, Pause, Play } from "lucide-react";
import { languages, type Locale } from "../nora/content";
import { copy, encounterMemory, makeQuestPortrait, passage, roomChoiceLines, sceneLines } from "../nora/experience-v3-content";
import { QuestWorld } from "../nora/QuestWorld";
import { noraAudio } from "../nora/audio";
import { JourneyMenu, SoundButton, ThreadsChart } from "../nora/polish";
import type { SoundMode } from "../nora/audio";
import "../nora/v3.css";
import "../nora/quest.css";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "NORA — The first passage" },
    { name: "description", content: "An interactive journey through memory, closeness and the way we love." },
  ] }),
  component: Nora,
});

const SAVE_KEY = "nora-first-passage-v1";
type SavedJourney = { step: number; answers: Record<string, string>; lang: Locale };
type Setting = "room" | "threshold" | "garden" | "encounter" | "mirror";

const chapters = (() => {
  const list: { id: Setting; step: number }[] = [{ id: "room", step: 0 }];
  passage.forEach((entry, index) => { if (entry.kind === "moment" && !list.some(c => c.id === entry.moment.setting)) list.push({ id: entry.moment.setting, step: index }); });
  if (!list.some(c => c.id === "mirror")) list.push({ id: "mirror", step: passage.length });
  return list;
})();

function settingFor(step: number): Setting {
  let setting: Setting = "room";
  for (const item of passage.slice(0, step + 1)) if (item.kind === "moment") setting = item.moment.setting;
  return setting;
}

function Nora() {
  const [lang, setLang] = useState<Locale>("en");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [still, setStill] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(false);
  const [noraSpeaking, setNoraSpeaking] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const item = passage[step];
  const result = step >= passage.length;
  const portrait = result ? makeQuestPortrait(answers, lang) : null;
  const forkStep = passage.findIndex(entry => entry.kind === "moment" && entry.moment.id === "fork");
  const branch = step > forkStep ? answers["fork"] : undefined; // the path you chose reshapes the land ahead
  const baseWorld = item?.kind === "question" ? item.question.world : item?.kind === "moment" ? item.moment.world : item?.world ?? "field";
  const world = result ? "dawn" : branch === "water" ? "sea" : branch === "light" ? "dawn" : baseWorld;
  const setting = result ? "mirror" : settingFor(step);
  const isGate = step > passage.length;
  const pauseChart = item?.kind === "pause" ? makeQuestPortrait(answers, lang) : null; // the action stops; what has surfaced so far appears
  const detour = item?.kind === "question" && answers[item.question.id] === "reflect";
  const detourReason = item?.kind === "question" ? answers[`${item.question.id}:perspective`] : undefined;
  const sceneLine = item?.kind === "question" ? (item.question.id === "parents" ? roomChoiceLines[answers["room"] ?? ""] : undefined) ?? sceneLines[item.question.id] : undefined;
  const momentNarration = item?.kind === "moment" ? (item.moment.id === "return" ? encounterMemory[answers["encounter"] ?? ""] : undefined) ?? item.moment.narration : undefined;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const state = JSON.parse(raw) as SavedJourney;
        if (Number.isInteger(state.step) && state.step >= 0 && state.step <= passage.length + 1 && state.answers && typeof state.answers === "object") {
          setStep(state.step); setAnswers(state.answers);
          if (["en", "pt", "es", "de"].includes(state.lang)) setLang(state.lang);
        }
      }
    } catch { /* An unavailable or damaged local save never blocks the journey. */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) { try { localStorage.setItem(SAVE_KEY, JSON.stringify({ step, answers, lang })); } catch { /* Private browsing can disable local storage. */ } } }, [ready, step, answers, lang]);
  useEffect(() => {
    const wanted = noraAudio.load(); setVolume(noraAudio.volume);
    if (!wanted) return;
    // Browsers only allow audio after a gesture: resume the saved preference on the first one.
    const resume = () => { noraAudio.enable().then(ok => setSoundOn(ok)); };
    window.addEventListener("pointerdown", resume, { once: true }); window.addEventListener("keydown", resume, { once: true });
    return () => { window.removeEventListener("pointerdown", resume); window.removeEventListener("keydown", resume); };
  }, []);
  useEffect(() => { noraAudio.setWorld(world); }, [world]);
  useEffect(() => { noraAudio.setSetting(setting); }, [setting]);
  useEffect(() => { document.documentElement.lang = lang; return () => { document.documentElement.lang = "en"; }; }, [lang]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => { const current = passage[step]; setRevealed(current?.kind === "moment" && Boolean(answers[current.moment.id])); setNoraSpeaking(false); }, [step]);

  const advance = () => { if (timer.current) clearTimeout(timer.current); noraAudio.cue("advance"); setStep(s => s + 1); };
  const goBack = () => { if (timer.current) clearTimeout(timer.current); setRevealed(false); setStep(s => Math.max(0, s - 1)); };
  const choose = (id: string) => {
    if (!item || (item.kind !== "question" && item.kind !== "moment")) return;
    const key = item.kind === "question" ? item.question.id : item.moment.id;
    setAnswers(previous => ({ ...previous, [key]: id }));
    noraAudio.cue(item.kind === "moment" ? "reveal" : "choose");
    if (item.kind === "moment" && item.moment.id === "listen") {
      // The sound setting is answered inside the journey, then heard immediately — from the left.
      void noraAudio.setMode(id as SoundMode).then(on => { setSoundOn(on); if (on) setTimeout(() => noraAudio.ping(-1), 450); });
    }
    if (item.kind === "moment") setRevealed(true);
    else if (id === "reflect") return;
    else { if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(advance, 700); }
  };
  const choosePerspective = (id: string) => {
    if (item?.kind !== "question") return;
    setAnswers(previous => ({ ...previous, [`${item.question.id}:perspective`]: id }));
  };
  const returnToQuestion = () => {
    if (item?.kind !== "question") return;
    setAnswers(previous => {
      const next = { ...previous };
      delete next[item.question.id]; delete next[`${item.question.id}:perspective`];
      return next;
    });
  };
  const toggleSound = async () => {
    if (noraAudio.on) { noraAudio.disable(); setSoundOn(false); return; }
    const ok = await noraAudio.enable(); setSoundOn(ok); if (ok) { noraAudio.setWorld(world); noraAudio.cue("nora"); }
  };
  const restart = () => { if (timer.current) clearTimeout(timer.current); setAnswers({}); setRevealed(false); setSaved(false); setStep(0); };
  const jumpTo = (target: number) => { if (timer.current) clearTimeout(timer.current); setRevealed(false); setStep(target); };
  // Keyboard: 1–9 chooses an answer, M toggles sound. (Esc is handled by the menu itself.)
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.metaKey || event.ctrlKey || event.altKey || target?.closest("input, textarea, select, [role=dialog]")) return;
      if (event.key.toLowerCase() === "m") { void toggleSound(); return; }
      const index = Number(event.key) - 1; if (!(index >= 0 && index < 9) || revealed) return;
      const current = passage[step];
      const options = current?.kind === "question" ? current.question.answers : current?.kind === "moment" ? current.moment.choices : null;
      if (options?.[index] && !(current?.kind === "question" && answers[current.question.id] === "reflect")) choose(options[index].id);
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  });
  const savePortrait = () => {
    if (!portrait) return;
    const text = `NORA — THE FIRST PASSAGE\n\n${portrait.title[lang]}\n\n${portrait.note[lang]}\n\nMOMENTS YOU CHOSE\n${portrait.evidence.join("\n")}\n\nYOUR WORDS\n${answers["unsaid"] ?? ""}\n\n${answers["want"] ?? ""}\n`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "nora-first-passage.txt"; link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000); setSaved(true);
  };
  return <div className={`q-app q-app--${setting}`}>
    <QuestWorld world={world} setting={setting} still={still} step={step} focus={revealed} pulse={Object.keys(answers).length}/>
    <div className="q-vignette" aria-hidden="true"/>
    <button className="q-nora-touch" aria-label={copy.hearNora[lang]} onClick={() => { noraAudio.cue("nora"); setNoraSpeaking(s => !s); }}/>{noraSpeaking && <p className="q-nora-voice" role="status">{copy.noraVoice[lang]}</p>}
    <div className="q-top"><span className="q-mark">NORA <i>✳</i></span><div className="q-tools"><label className="q-language"><Globe2 size={16}/><span className="n3-visually-hidden">{copy.language[lang]}</span><select aria-label={copy.language[lang]} value={lang} onChange={event => setLang(event.target.value as Locale)}>{languages.map(language => <option value={language.id} key={language.id}>{language.label}</option>)}</select></label><SoundButton lang={lang} on={soundOn} onClick={toggleSound}/><JourneyMenu lang={lang} step={step} chapters={chapters} soundOn={soundOn} volume={volume} still={still} onJump={jumpTo} onSound={toggleSound} onVolume={v => { setVolume(v); noraAudio.setVolume(v); }} onStill={() => setStill(s => !s)} onLang={setLang} onRestart={restart}/><button className="q-motion" onClick={() => setStill(s => !s)} aria-label={(still ? copy.resumeMotion : copy.reduceMotion)[lang]}>{still ? <Play size={16}/> : <Pause size={16}/>}</button></div></div>
    {step > 0 && !isGate && <button className="q-back" onClick={goBack} aria-label={copy.back[lang]}><ArrowLeft size={17}/></button>}
    <main className={`q-stage q-stage--${setting} q-stage--step-${step} ${result ? "q-stage--result" : ""}`} key={step}>
      {item?.kind === "moment" && <section className="q-panel q-panel--moment q-enter"><p className="q-kicker">NORA <span>·</span> {String(step + 1).padStart(2, "0")}</p><p className="q-narration">{momentNarration?.[lang]}</p><h1>{item.moment.prompt[lang]}</h1>{!revealed ? <div className="q-choices">{item.moment.choices.map(choice => <button key={choice.id} onClick={() => choose(choice.id)}><span>{choice.label[lang]}</span><ArrowRight size={16}/></button>)}</div> : <div className="q-reveal" role="status"><p>{item.moment.replies[answers[item.moment.id] ?? ""]?.[lang]}</p><button className="q-next" onClick={advance}>{copy.continue[lang]} <ArrowRight size={17}/></button><button className="q-pass" onClick={() => setRevealed(false)}>{copy.back[lang]}</button></div>}</section>}
      {item?.kind === "question" && <section className={`q-panel q-panel--question ${detour ? "q-panel--detour" : ""} q-enter`}><p className="q-kicker">NORA <span>·</span> {String(step + 1).padStart(2, "0")}</p>{!detour ? <><p className="q-narration q-scene-line">{sceneLine?.[lang]}</p><h1>{item.question.prompt[lang]}</h1><div className="q-choices">{item.question.answers.map(answer => <button key={answer.id} className={answers[item.question.id] === answer.id ? "q-choice--selected" : ""} onClick={() => choose(answer.id)}><span>{answer.label[lang]}</span><ArrowRight size={16}/></button>)}</div><button className="q-pass q-pass--detour" onClick={() => choose("reflect")}>{copy.anotherWay[lang]} <ArrowRight size={14}/></button></> : <><p className="q-narration q-scene-line">{sceneLine?.[lang]}</p><h1>{copy.detourPrompt[lang]}</h1>{!detourReason ? <div className="q-choices">{(["unclear", "close", "different"] as const).map(reason => <button key={reason} onClick={() => choosePerspective(reason)}><span>{copy[reason === "unclear" ? "detourUnclear" : reason === "close" ? "detourClose" : "detourDifferent"][lang]}</span><ArrowRight size={16}/></button>)}</div> : <div className="q-reveal" role="status"><p>{copy[detourReason === "unclear" ? (setting === "room" ? "detourUnclearReply" : "detourUnclearNow") : detourReason === "close" ? "detourCloseReply" : "detourDifferentReply"][lang]}</p><button className="q-next" onClick={advance}>{copy.continue[lang]} <ArrowRight size={17}/></button></div>}<button className="q-pass" onClick={returnToQuestion}>{copy.chooseAgain[lang]}</button></>}</section>}
      {item?.kind === "pause" && <section className="q-panel q-panel--pause q-enter"><p className="q-kicker">NORA <span>·</span> {String(step + 1).padStart(2, "0")}</p><h1>{item.text[lang]}</h1>{pauseChart && <ThreadsChart threads={pauseChart.threads} lang={lang} still={still}/>}<button className="q-next" onClick={advance}>{item.action[lang]} <ArrowRight size={17}/></button></section>}
      {item?.kind === "exercise" && <section className="q-panel q-panel--exercise q-enter"><p className="q-kicker">{copy.quietMoment[lang]} <span>·</span> {String(step + 1).padStart(2, "0")}</p><p className="q-narration">{item.narration[lang]}</p><h1>{item.prompt[lang]}</h1><label className="q-exercise-label" htmlFor={`q-exercise-${item.id}`}>{item.hint[lang]}</label><textarea id={`q-exercise-${item.id}`} value={answers[item.id] ?? ""} onChange={event => setAnswers(previous => ({ ...previous, [item.id]: event.target.value.slice(0, 1000) }))} rows={3} maxLength={1000}/><button className="q-next" onClick={advance}>{copy.continue[lang]} <ArrowRight size={17}/></button></section>}
      {result && !isGate && <section className="q-panel q-panel--portrait q-enter"><p className="q-kicker">{copy.firstPassage[lang]} <span>·</span> {copy.reflection[lang]}</p><h1>{portrait?.title[lang] ?? copy.noEvidenceTitle[lang]}</h1>{portrait ? <><p className="q-portrait-note">{portrait.note[lang]}</p><ThreadsChart threads={portrait.threads} lang={lang} still={still}/><div className="q-threads">{portrait.threads.filter(thread => thread.strength > 0).sort((a,b) => b.strength - a.strength).slice(0,2).map(thread => <div key={thread.name.en}><span className="q-thread-dot">✳</span><div><h2>{thread.name[lang]}</h2><p>{thread.detail[lang]}</p></div></div>)}</div><details className="q-evidence"><summary>{copy.moments[lang]}</summary>{portrait.evidence.map(line => <p key={line}>{line}</p>)}</details></> : <p>{copy.noEvidence[lang]}</p>}<div className="q-actions"><button className="q-next" onClick={advance}>{copy.continueJourney[lang]} <ArrowRight size={17}/></button>{portrait && <button className="q-pass" onClick={savePortrait}>{copy.save[lang]}</button>}</div>{saved && <p role="status">{copy.saved[lang]}</p>}</section>}
      {isGate && <section className="q-panel q-panel--gate q-enter"><p className="q-kicker">{copy.pathContinues[lang]}</p><h1>{copy.nextTitle[lang]}</h1><p>{copy.gateBody[lang]}</p><button className="q-next" onClick={() => setStep(passage.length)}>{copy.returnReflection[lang]} <ArrowLeft size={17}/></button></section>}
    </main>
    <div className="q-horizon" aria-hidden="true"><span style={{ width: `${Math.min(100, step / passage.length * 100)}%` }}/></div>
  </div>;
}
