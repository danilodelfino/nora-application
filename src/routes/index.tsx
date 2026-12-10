import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Compass, Globe2, Menu, RadioTower, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { languages, type Locale } from "../nora/content";
import { script, firstClue, questionSequence, outcomeLayer, type Path } from "../nora/experience-v2-content";
import "../nora/v2.css";

export const Route=createFileRoute("/")({head:()=>({meta:[
 {title:"NORA — A different way to love"},
 {name:"description",content:"An immersive journey through closeness, distance and the relationship with yourself. In four languages."},
 {property:"og:title",content:"NORA — A different way to love"},
 {property:"og:description",content:"More than one way to love. More than one way to see."}
]}),component:NoraJourney});
type Scene="arrival"|"door"|"question"|"clue"|"result"|"beyond";
type Answers=Record<string,string[]>;
function ThreadMark({large=false}:{large?:boolean}){
 return <svg className={large?"n2-thread n2-thread--large":"n2-thread"} viewBox="0 0 120 150" fill="none" aria-hidden="true">
 <path d="M66 144C22 123 31 94 64 79S111 43 73 12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
 <path d="M72 12C63 28 44 24 42 13 54 3 65 7 72 12ZM72 12C82 0 98 3 103 13 91 23 80 20 72 12Z" fill="currentColor" opacity=".8"/>
 <circle cx="66" cy="79" r="3" fill="currentColor"/><circle cx="45" cy="120" r="2" fill="currentColor"/>
 </svg>;
}
function AmbientWorld({stage,path,quiet}:{stage:Scene;path:Path;quiet:boolean}){
 return <div aria-hidden="true" className={`n2-world n2-world--${stage} n2-world--${path} ${quiet?"n2-world--still":""}`}>
  <div className="n2-world__sky"/><div className="n2-world__light"/><div className="n2-world__land n2-world__land--far"/><div className="n2-world__land n2-world__land--near"/>
  <div className="n2-world__gesture"><ThreadMark large/></div>
  <div className="n2-world__specks">{Array.from({length:11},(_,i)=><span key={i} style={{left:`${(i*31+12)%95}%`,top:`${(i*23+14)%84}%`,animationDelay:`${i*.47}s`}}/>)}</div>
 </div>;
}
function soundscape(){
 try {
  const AudioContextClass=window.AudioContext;
  if (!AudioContextClass)return;
  const ctx=new AudioContextClass();
  const osc=ctx.createOscillator(),gain=ctx.createGain();
  osc.type="sine";osc.frequency.setValueAtTime(220,ctx.currentTime);
  osc.frequency.linearRampToValueAtTime(262,ctx.currentTime+1.6);
  gain.gain.setValueAtTime(0,ctx.currentTime);
  gain.gain.linearRampToValueAtTime(.017,ctx.currentTime+.5);
  gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+2.8);
  osc.connect(gain);gain.connect(ctx.destination);
  osc.start();osc.stop(ctx.currentTime+2.9);
  window.setTimeout(()=>void ctx.close(),3400);
 } catch{/* no audio dependency */}
}
function NoraJourney(){
 const [lang,setLang]=useState<Locale>("en");
 const [scene,setScene]=useState<Scene>("arrival");
 const [path,setPath]=useState<Path>("distance");
 const [position,setPosition]=useState(0);
 const [answers,setAnswers]=useState<Answers>({});
 const [menu,setMenu]=useState(false);
 const [sound,setSound]=useState(false);
 const [quiet,setQuiet]=useState(false);
 const [about,setAbout]=useState(false);
 const t=(key:keyof typeof script)=>script[key][lang];
 const sequence=questionSequence(path);
 const question=sequence[position];
 const selected=question?answers[question.id]??[]:[];
 const answered=sequence.filter(q=>(answers[q.id]??[]).length).length;
 const clue=firstClue(path,answers);
 const outcome=outcomeLayer(answers);
 const start=(p:Path)=>{setPath(p);setAnswers({});setPosition(0);setScene("question");setMenu(false);};
 const choose=(id:string)=>{if(!question)return;setAnswers(previous=>{const values=previous[question.id]??[];return {...previous,[question.id]:question.kind==="single"?[id]:values.includes(id)?values.filter(v=>v!==id):[...values,id]};});};
 const advance=()=>{
  if(position===1){if(sound)soundscape();setScene("clue");return;}
  if(position===sequence.length-1){if(sound)soundscape();setScene("result");return;}
  setPosition(n=>n+1);
 };
 const fromClue=()=>{setPosition(2);setScene("question");};
 const back=()=>{
  if(scene==="door"){setScene("arrival");return;}
  if(scene==="question"){if(position===0){setScene("door");return;}if(position===2){setScene("clue");return;}setPosition(n=>n-1);return;}
  if(scene==="clue"){setScene("question");setPosition(1);return;}
  if(scene==="result"){setScene("question");setPosition(sequence.length-1);return;}
  if(scene==="beyond"){setScene("result");}
 };
 useEffect(()=>{document.documentElement.lang=lang;return ()=>{document.documentElement.lang="en";};},[lang]);
 const selectedLabels=sequence.flatMap(p=>(answers[p.id]??[]).map(id=>p.answers.find(a=>a.id===id)?.text[lang]).filter((v):v is string=>Boolean(v)));
 const typeText=path==="distance"?{
  insight: {en:"You started with the space created by distance.",pt:"Você começou pelo espaço criado pela distância.",es:"Comenzaste por el espacio que crea la distancia.",de:"Du hast beim Raum begonnen, den Distanz schafft."},
  prompt: {en:"When someone becomes less available, which part of your response belongs to the present?",pt:"Quando alguém fica menos disponível, o que na sua resposta pertence ao presente?",es:"Cuando alguien está menos disponible, ¿qué parte de tu respuesta pertenece al presente?",de:"Wenn jemand weniger erreichbar ist, welcher Teil deiner Reaktion gehört zur Gegenwart?"}
 } :path==="closeness"?{
  insight:{en:"You started with the possibility of letting someone near.",pt:"Você começou pela possibilidade de deixar alguém se aproximar.",es:"Comenzaste por la posibilidad de dejar que alguien se acerque.",de:"Du hast mit der Möglichkeit begonnen, jemanden näherzulassen."},
  prompt:{en:"What kind of closeness leaves room for both people to remain themselves?",pt:"Que proximidade deixa espaço para que ambos continuem sendo quem são?",es:"¿Qué cercanía deja espacio para que ambas personas sigan siendo ellas mismas?",de:"Welche Nähe lässt beiden Menschen Raum, sie selbst zu bleiben?"}
 } : {
  insight:{en:"You started with the voice that accompanies you in private.",pt:"Você começou pela voz que te acompanha quando está só.",es:"Comenzaste por la voz que te acompaña en privado.",de:"Du hast mit der Stimme begonnen, die dich im Stillen begleitet."},
  prompt:{en:"When you need care, what does your own voice make possible?",pt:"Quando precisa de cuidado, o que sua própria voz permite?",es:"Cuando necesitas cuidado, ¿qué hace posible tu propia voz?",de:"Wenn du Fürsorge brauchst, was ermöglicht dir deine eigene Stimme?"}
 };
 return <div className={`n2-shell ${quiet?"n2-reduced":""}`}>
  <AmbientWorld stage={scene} path={path} quiet={quiet}/>
  <div className="n2-cover"/>
  <header className="n2-top"><button className="n2-brand" onClick={()=>setScene("arrival")} aria-label="NORA home">NORA<span>✳</span></button><div className="n2-top-actions">
   <button className="n2-icon" aria-label={sound?t("soundOff"):t("soundOn")} title={sound?t("soundOn"):t("soundOff")} onClick={()=>{setSound(s=>!s);if(!sound)soundscape();}}>{sound?<Volume2 size={17}/>:<VolumeX size={17}/>}</button>
   <button className="n2-icon" aria-label={t("menu")} onClick={()=>setMenu(true)}><Menu size={19}/></button>
  </div></header>
  {scene!=="arrival"&&<nav className="n2-nav"><button onClick={back} aria-label={t("back")}><ArrowLeft size={17}/></button><span>{scene==="question"?`${position+1} / ${sequence.length}`:"✳ NORA"}</span><button onClick={()=>setMenu(true)} aria-label={t("paths")}><Compass size={17}/></button></nav>}
  <main className={`n2-main n2-main--${scene}`} key={scene==="question"?question.id:scene}>
   {scene==="arrival"&&<div className="n2-arrival n2-rise"><div className="n2-overline">{t("arrivalOverline")}</div><h1>{t("arrivalTitle")}</h1><p>{t("arrivalText")}</p><button className="n2-primary" onClick={()=>setScene("door")}>{t("begin")}<ArrowRight size={17}/></button></div>}
   {scene==="door"&&<div className="n2-door n2-rise"><p className="n2-overline">{t("threshold")}</p><h1>{t("thresholdTitle")}</h1><p className="n2-secondary">{t("choose")}</p><div className="n2-door-grid">
     {(["closeness","distance","self"] as const).map((id,i)=><button className="n2-door-choice" onClick={()=>start(id)} key={id}><span className="n2-door-number">0{i+1}</span><span className="n2-door-title">{id==="closeness"?t("closer"):id==="distance"?t("away"):t("own")}</span><ArrowRight size={17}/></button>)}
   </div><span className="n2-whisper">{t("context")}</span></div>}
   {scene==="question"&&question&&<div className="n2-encounter n2-rise"><p className="n2-overline">{position<2?t("threshold"):t("observe")}</p>
      <div className="n2-question-body"><h1>{question.question[lang]}</h1>{question.cue&&<p className="n2-cue">{question.cue[lang]}</p>}</div>
      <div className="n2-choices">{question.answers.map((a,i)=><button className={selected.includes(a.id)?"n2-choice n2-choice--selected":"n2-choice"} onClick={()=>choose(a.id)} key={a.id} aria-pressed={selected.includes(a.id)}><span className="n2-choice-index">0{i+1}</span><span>{a.text[lang]}</span>{selected.includes(a.id)?<Check size={18}/>:<span className="n2-choice-dot"/>}</button>)}</div>
      <div className="n2-bottom"><button className="n2-skip" onClick={advance}>{t("skip")}</button><button className="n2-primary" onClick={advance}>{t("continue")}<ArrowRight size={17}/></button></div>
     </div>}
   {scene==="clue"&&<div className="n2-clue n2-rise"><RadioTower className="n2-beacon" size={29} strokeWidth={1.2}/><p className="n2-overline">{t("open")}</p><h1>{clue.title[lang]}</h1><p className="n2-clue-body">{clue.body[lang]}</p><p className="n2-secondary">{t("glimpseBody")}</p><button className="n2-primary" onClick={fromClue}>{t("deeper")}<ArrowRight size={17}/></button></div>}
   {scene==="result"&&<div className="n2-reflection n2-rise"><p className="n2-overline">{t("landscape")}</p><h1>{t("resultTitle")}</h1><div className="n2-reflection-text"><p className="n2-tiny">{t("evidence")}</p><p>{answered>0?typeText.insight[lang]:t("noEvidence")}</p>{selectedLabels.length>0&&<p className="n2-cited">{selectedLabels.slice(0,3).join(" · ")}</p>}
      <p className="n2-tiny">{t("possibility")}</p><p>{answered>0?outcome.pattern[lang]:t("noEvidence")}</p>
      <p className="n2-tiny">{t("question")}</p><p className="n2-reflection-question">{answered>0?outcome.question[lang]:t("glimpseBody")}</p>
     </div><div className="n2-bottom"><span className="n2-whisper">{t("free")}</span><button className="n2-primary" onClick={()=>setScene("beyond")}>{t("onward")}<ArrowRight size={17}/></button></div></div>}
   {scene==="beyond"&&<div className="n2-beyond n2-rise"><ThreadMark large/><p className="n2-overline">NORA / CHAPTER TWO</p><h1>{t("nextWorld")}</h1><p>{t("nextDesc")}</p><p className="n2-whisper">{t("limited")}</p><button className="n2-primary" onClick={()=>setScene("door")}>{t("restart")}<ArrowRight size={17}/></button></div>}
  </main>
  <footer className="n2-footer"><span>✳ NORA</span><span>{scene==="question"?`${Math.round(answered/sequence.length*100)}%`:"A DIFFERENT WAY TO LOVE"}</span></footer>
  {menu&&<div className="n2-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setMenu(false);}}><aside className="n2-drawer" role="dialog" aria-modal="true" aria-label={t("menu")}><div className="n2-drawer-top"><strong>NORA ✳</strong><button className="n2-icon" aria-label="Close" onClick={()=>setMenu(false)}><X/></button></div><div className="n2-drawer-content">
   <button onClick={()=>{setScene("door");setMenu(false);}}><Compass size={18}/>{t("paths")}</button>
   <label><Globe2 size={18}/>{t("language")}<select value={lang} onChange={e=>setLang(e.target.value as Locale)}>{languages.map(l=><option key={l.id} value={l.id}>{l.label}</option>)}</select></label>
   <button onClick={()=>setQuiet(q=>!q)}><span>◌</span>{t("reduceMotion")}<span className="n2-toggle">{quiet?"ON":"OFF"}</span></button>
   <button onClick={()=>setAbout(a=>!a)}><span>✧</span>{t("about")}</button>
   {about&&<p className="n2-drawer-about">{t("context")} {t("privacy")}</p>}
   <button onClick={()=>{setAnswers({});setScene("arrival");setMenu(false);}}><RotateCcw size={18}/>{t("clear")}</button>
   </div><p className="n2-drawer-bottom">{t("privacy")} {t("soundHint")}</p></aside></div>}
 </div>;
}
