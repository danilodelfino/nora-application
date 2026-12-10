import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, Compass, Feather, Flag, Globe2, Menu, Pause, Play, RadioTower, RotateCcw, Settings2, ShieldCheck, Volume2, VolumeX, Wind, X } from "lucide-react";
import { languages, questions, reflectionTexts, tr, ui, type Locale } from "../nora/content";
import "../nora/journey.css";

export const Route = createFileRoute("/")({
  head: () => ({meta: [
    { title: "NORA — A different way to love" },
    { name:"description", content:"An interactive, free journey through connection, reflection and change. In English, Portuguese, Spanish and German." },
    { property:"og:title",content:"NORA — A different way to love" },
    { property:"og:description",content:"There is more than one way to love. Begin your journey." },
    { property:"og:type",content:"website" }
  ]}),
  component:NoraApp
});

type Scene = "arrival" | "map" | "question" | "reflection";
type Answers = Record<string,string[]>;
const chapters = [
  {icon:Wind, hue:"rose", number:"I"},
  {icon:RadioTower,hue:"sage",number:"II"},
  {icon:Compass,hue:"gold",number:"III"}
] as const;
function Landscape({variant="arrival",quiet=false}:{variant?:"arrival"|"path";quiet?:boolean}) {
 return <div className={`nora-landscape nora-landscape--${variant} ${quiet?"nora-still":""}`} aria-hidden="true">
  <div className="nora-stars">{Array.from({length:18},(_,i)=><i key={i} style={{left:`${(i*41+11)%96}%`,top:`${(i*37+9)%78}%`,animationDelay:`${i*.35}s`}}/>)}</div>
  <div className="nora-sun"/>
  <div className="nora-hill nora-hill--back"/>
  <div className="nora-hill nora-hill--mid"/>
  <div className="nora-hill nora-hill--front"/>
  <svg className="nora-scenic-vine" viewBox="0 0 360 420" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M340 425C298 382 315 327 252 300S191 246 204 202 174 158 130 127 111 70 127 41" stroke="#367F68" strokeWidth="9" strokeLinecap="round"/>
    <path d="M200 205C161 209 148 191 144 168 178 161 203 174 200 205Z" fill="#68AD83"/>
    <path d="M249 300C278 278 304 280 322 297 299 322 273 320 249 300Z" fill="#B2C7A0"/>
    <path d="M122 87C96 78 87 59 94 41 117 44 131 63 122 87Z" fill="#7AAA8D"/>
    <path d="M127 51C91 37 88 11 109 1 124 17 130 32 127 51Z" fill="#9AA5DB"/>
    <path d="M127 51C147 14 176 17 186 40 170 57 146 59 127 51Z" fill="#C5A3D9"/>
    <path d="M127 51C110 21 128 1 143 7 151 25 144 43 127 51Z" fill="#E2ADBF"/>
    <circle cx="128" cy="45" r="8" fill="#E5C882"/>
    <circle cx="206" cy="193" r="4" fill="#F1C985"/>
    <circle cx="295" cy="316" r="4" fill="#F1C985"/>
  </svg>
  <div className="nora-travellers"><span/><span/></div>
 </div>;
}
function Beacon({on,quiet}:{on:boolean;quiet:boolean}) {
 return <div className={`nora-beacon ${on?"nora-beacon--active":""} ${quiet?"nora-still":""}`} aria-hidden="true">
  <span className="nora-beacon__ring ring-one"/><span className="nora-beacon__ring ring-two"/><span className="nora-beacon__heart"/>
 </div>;
}
function playChime() {
 try {
  const AudioContextClass = window.AudioContext;
  if (!AudioContextClass) return;
  const ctx = new AudioContextClass();
  const now=ctx.currentTime;
  [392,493.88,587.33].forEach((f,i)=>{
   const osc=ctx.createOscillator(),gain=ctx.createGain();
   osc.type="sine"; osc.frequency.value=f;
   gain.gain.setValueAtTime(0,now+i*.14);
   gain.gain.linearRampToValueAtTime(.035,now+i*.14+.035);
   gain.gain.exponentialRampToValueAtTime(.001,now+i*.14+.8);
   osc.connect(gain);gain.connect(ctx.destination);
   osc.start(now+i*.14);osc.stop(now+i*.14+.81);
  });
  window.setTimeout(()=>void ctx.close(),1800);
 } catch { /* Audio availability varies; the interface always works silently. */ }
}
function NoraApp(){
 const [locale,setLocale]=useState<Locale>("en");
 const [scene,setScene]=useState<Scene>("arrival");
 const [index,setIndex]=useState(0);
 const [answers,setAnswers]=useState<Answers>({});
 const [menu,setMenu]=useState(false);
 const [sound,setSound]=useState(false);
 const [quiet,setQuiet]=useState(false);
 const [about,setAbout]=useState(false);
 const [showNote,setShowNote]=useState(false);
 const langRef=useRef<HTMLSelectElement>(null);
 const t=(key:keyof typeof ui)=>ui[key][locale];
 const current=questions[index];
 const chapter=current?.chapter??0;
 const completed=questions.filter(q=>answers[q.id]?.length).length;
 const progress=Math.round(completed/questions.length*100);
 const toggleSound=()=>{setSound(s=>{if(!s)playChime();return !s;});};
 const advance=()=>{
  if(sound)playChime();
  setShowNote(false);
  if(index===questions.length-1)setScene("reflection");
  else setIndex(i=>i+1);
 };
 const begin=(i=0)=>{setIndex(i);setScene("question");setMenu(false);setShowNote(false);if(sound)playChime();};
 const goMap=()=>{setScene("map");setMenu(false);setShowNote(false);};
 const reset=()=>{setAnswers({});setIndex(0);setScene("arrival");setMenu(false);setShowNote(false);};
 const select=(choice:string)=>{
  if(!current)return;
  setAnswers(previous=>{
   const prev=previous[current.id]??[];
   return {...previous,[current.id]: current.kind==="multi"?(prev.includes(choice)?prev.filter(v=>v!==choice):[...prev,choice]):[choice]};
  });
  if(sound)playChime();
 };
 const navigateBack=()=>{
  if(scene==="reflection"){setScene("question");setIndex(questions.length-1);}
  else if(scene==="question"){if(index>0)setIndex(i=>i-1);else goMap();}
  else if(scene==="map")setScene("arrival");
 };
 useEffect(()=>{document.documentElement.lang=locale;return ()=>{document.documentElement.lang="en";};},[locale]);
 const reflected: (keyof typeof reflectionTexts)[] = [];
 if(answers["NORA-25"]?.includes("critical"))reflected.push("self");
 if(answers["NORA-16"]?.includes("space") && answers["NORA-16"]?.includes("welcome"))reflected.push("closeness");
 if(answers["NORA-18"]?.includes("uncertain"))reflected.push("distance");
 if(answers["NORA-23"]?.includes("very") || answers["NORA-23"]?.includes("somewhat"))reflected.push("expression");
 if(answers["NORA-17"]?.includes("often") || answers["NORA-17"]?.includes("sometimes"))reflected.push("boundaries");
 if(answers["NORA-26"]?.length)reflected.push("change");
 const excerpt=reflected.slice(0,3);
 return <div className={`nora-app ${quiet?"nora-app--quiet":""}`}>
  <div className="nora-grain" aria-hidden="true"/>
  <header className="nora-header">
   <button className="nora-wordmark" onClick={()=>setScene("arrival")} aria-label="NORA home">NORA<span className="nora-wordmark__dot">✳</span></button>
   <div className="nora-header__right">
    <span className="nora-header__tag">A DIFFERENT WAY TO LOVE</span>
    <button className="nora-icon-button nora-sound" onClick={toggleSound} aria-label={t("sound")} title={t("sound")}>{sound?<Volume2 size={19}/>:<VolumeX size={19}/>}</button>
    <button className="nora-icon-button" onClick={()=>setMenu(true)} aria-label={t("menu")}><Menu size={21}/></button>
   </div>
  </header>
  {scene!=="arrival"&&<div className="nora-utility"><button onClick={navigateBack} className="nora-quiet-link"><ArrowLeft size={15}/>{t("back")}</button><span>{scene==="question"?`${String(index+1).padStart(2,"0")} / ${questions.length}`:scene==="map"?"THE ATLAS":"REFLECTION"}</span></div>}
  {scene==="arrival"&&<main className="nora-arrival nora-enter">
    <Landscape quiet={quiet}/>
    <div className="nora-arrival__content">
     <div className="nora-eyebrow"><span className="nora-eyebrow__line"/> A JOURNEY INWARDS <span className="nora-eyebrow__line"/></div>
     <h1>{t("intro")}</h1>
     <p>{t("introSub")}</p>
     <button className="nora-cta nora-cta--light" onClick={goMap}>{t("start")}<ArrowRight size={19}/></button>
     <div className="nora-arrival__foot"><span>✧</span> NORA IS HERE, WITHOUT A FACE. <span>✧</span></div>
    </div>
  </main>}
  {scene==="map"&&<main className="nora-map nora-enter">
   <div className="nora-map__intro"><span className="nora-section-label"><Compass size={17}/> THE ATLAS</span><h1>{t("chapters")}<span>.</span></h1><p>{t("introSub")}</p></div>
   <div className="nora-path"><div className="nora-path__line"/>
    {chapters.map((c,i)=>{
      const Icon=c.icon;
      return <button key={c.number} className={`nora-chapter nora-chapter--${c.hue}`} onClick={()=>begin(questions.findIndex(q=>q.chapter===i))}>
       <span className="nora-chapter__glyph"><Icon size={28} strokeWidth={1.35}/></span>
       <span className="nora-chapter__text"><span className="nora-chapter__number">CHAPTER {c.number}</span><strong>{t((`chapter${i}`) as "chapter0"|"chapter1"|"chapter2")}</strong><small>{t((`chapterDesc${i}`) as "chapterDesc0"|"chapterDesc1"|"chapterDesc2")}</small></span><ArrowRight className="nora-chapter__arrow" size={19}/>
      </button>;
    })}
   </div>
   <div className="nora-beacon-note"><Beacon on={!quiet} quiet={quiet}/><span>{t("note0")}</span></div>
   <div className="nora-map__privacy"><ShieldCheck size={15}/>{t("privacy")}</div>
  </main>}
  {scene==="question"&&current&&<main className="nora-question nora-enter" key={current.id}>
   <div className="nora-question__top"><span className="nora-section-label">✳ CHAPTER {chapters[chapter].number}</span><div className="nora-progress"><span style={{width:`${progress}%`}}/></div></div>
   <div className="nora-question__symbol"><div className="nora-question__disc"><Beacon on={!quiet} quiet={quiet}/>{chapter===0?<Feather size={36}/>:chapter===1?<RadioTower size={36}/>:<Compass size={36}/>}</div></div>
   <div className="nora-question__copy"><span className="nora-ornament">✧ &nbsp; {t((`chapter${chapter}`) as "chapter0"|"chapter1"|"chapter2").toUpperCase()} &nbsp; ✧</span><h2>{current.title[locale]}</h2>{current.subtitle&&<p>{current.subtitle[locale]}</p>}</div>
   <div className={`nora-answers ${current.kind==="multi"?"nora-answers--multi":""}`}>
    {current.options.map((o,i)=>{
      const checked=(answers[current.id]??[]).includes(o.id);
      return <button key={o.id} aria-pressed={checked} className={`nora-answer ${checked?"nora-answer--chosen":""}`} onClick={()=>select(o.id)}><span className="nora-answer__index">{String(i+1).padStart(2,"0")}</span><span>{o.label[locale]}</span><span className="nora-answer__mark">{checked?<Check size={16}/>:<span/>}</span></button>;
    })}
   </div>
   <div className="nora-question__actions"><button className="nora-quiet-link" onClick={advance}>{t("skip")}</button><button className="nora-cta" onClick={advance}>{index===questions.length-1?t("reflectionLink"):t("next")}<ArrowRight size={17}/></button></div>
   <button className="nora-companion-trigger" onClick={()=>setShowNote(s=>!s)} aria-expanded={showNote}><RadioTower size={17}/>{t("companion")}<ChevronDown size={16}/></button>
   {showNote&&<p className="nora-companion-message">{t((`note${chapter}`) as "note0"|"note1"|"note2")}</p>}
   <p className="nora-question__optional">{t("optional")}</p>
  </main>}
  {scene==="reflection"&&<main className="nora-result nora-enter">
   <Landscape variant="path" quiet={quiet}/>
   <div className="nora-result__head"><span className="nora-section-label">✳ &nbsp; YOUR FIRST LANDMARK</span><h1>{t("reflection")}</h1><p>{t("reflectionSub")}</p></div>
   <div className="nora-result__paper"><span className="nora-result__insignia"><Compass size={27}/></span><p className="nora-result__intro">{completed===0?t("noAnswers"):t("refDesc")}</p>
    {excerpt.map(k=><p className="nora-result__line" key={k}>{reflectionTexts[k][locale]}</p>)}
    {excerpt.length===0&&completed>0&&<p className="nora-result__line">{t("note2")}</p>}
    <div className="nora-result__prompt"><small>{t("reflectionPrompt")}</small><strong>{t("reflectionQuestion")}</strong></div>
    <p className="nora-result__disclaimer">{t("aboutText")}</p>
   </div>
   <div className="nora-result__actions"><button className="nora-cta" onClick={goMap}>{t("exploreMap")}<Compass size={18}/></button><button className="nora-quiet-link" onClick={reset}><RotateCcw size={15}/>{t("startAgain")}</button></div>
  </main>}
  <footer className="nora-footer"><span>© NORA — AN OPEN JOURNEY</span><span>✳ &nbsp; {t("revisit")}</span></footer>
  {menu&&<div className="nora-menu-scrim" onMouseDown={e=>{if(e.target===e.currentTarget)setMenu(false);}}>
   <aside className="nora-menu" role="dialog" aria-modal="true" aria-label={t("settings")}><div className="nora-menu__head"><span>NORA <span>✳</span></span><button aria-label={t("close")} className="nora-icon-button" onClick={()=>setMenu(false)}><X/></button></div>
    <div className="nora-menu__section"><small>WAYFINDING</small><button onClick={()=>{setScene("arrival");setMenu(false);}}><Flag size={19}/>{t("chapter0")}</button><button onClick={goMap}><Compass size={19}/>{t("exploreMap")}</button><button onClick={()=>{setScene("reflection");setMenu(false);}}><BookOpen size={19}/>{t("reflectionLink")}</button></div>
    <div className="nora-menu__section"><small>{t("settings")}</small><label className="nora-select-label"><Globe2 size={19}/><span>Language</span><select ref={langRef} value={locale} onChange={e=>setLocale(e.target.value as Locale)}>{languages.map(l=><option key={l.id} value={l.id}>{l.label}</option>)}</select></label><button onClick={toggleSound}>{sound?<Volume2 size={19}/>:<VolumeX size={19}/>} {t("sound")} <span className="nora-switch">{sound?"ON":"OFF"}</span></button><button onClick={()=>setQuiet(q=>!q)}><Settings2 size={19}/>{t("reduced")}<span className="nora-switch">{quiet?"ON":"OFF"}</span></button></div>
    <div className="nora-menu__section"><button onClick={()=>setAbout(a=>!a)}><ShieldCheck size={19}/>{t("about")}</button>{about&&<p className="nora-menu__about">{t("aboutText")}</p>}</div>
    <p className="nora-menu__tail">{t("privacy")}</p>
   </aside></div>}
 </div>;
}
