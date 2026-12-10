import { useEffect, useState } from "react";
import { MemoryWorld } from "./MemoryWorld";
import { World3D } from "./World3D";

type Setting = "room" | "threshold" | "garden" | "encounter" | "mirror";
type World = "field" | "rain" | "sea" | "dawn";

export function QuestWorld({ world, setting, still, step }: { world: World; setting: Setting; still: boolean; step: number }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [webglReady, setWebglReady] = useState(false);
  useEffect(() => {
    if (still) return;
    const move = (event: PointerEvent) => setPointer({ x: (event.clientX / window.innerWidth - .5) * 2, y: (event.clientY / window.innerHeight - .5) * 2 });
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [still]);
  return <div className={`q-environment q-environment--${setting} ${webglReady ? "q-environment--webgl" : ""} ${still ? "q-environment--still" : ""}`} aria-hidden="true" style={{ "--look-x": `${pointer.x * -13}px`, "--look-y": `${pointer.y * -9}px`, "--travel": `${Math.min(step, 21) * 3}px` } as React.CSSProperties}>
    <MemoryWorld world={world} still={still}/>
    {setting !== "room" && <World3D setting={setting} still={still} step={step} onReady={setWebglReady}/>}
    <div className="q-depth">
      <div className="q-mist q-mist--back"/>
      <div className="q-house"><div className="q-house__roof"/><div className="q-house__face"><span className="q-house__window"/><span className="q-house__door"/></div><div className="q-house__side"/></div>
      <div className="q-room"><div className="q-room__window"/><div className="q-room__bed"><span/></div><div className="q-room__door"/></div>
      <div className="q-figure q-figure--one"><i/><span/></div>
      <div className="q-figure q-figure--two"><i/><span/></div>
      <div className="q-creature"><i/><b/><span/></div>
      <div className="q-mirror"><div className="q-mirror__surface"><span/></div></div>
      <div className="q-ground"><div className="q-ground__path"/></div>
      <div className="q-mist q-mist--front"/>
    </div>
    <div className="q-nora"><div className="q-nora__halo"/><div className="q-nora__core"/><span className="q-nora__trail q-nora__trail--one"/><span className="q-nora__trail q-nora__trail--two"/></div>
  </div>;
}
