import { useEffect, useRef } from "react";
import "./polish.css";

type World = "field" | "rain" | "sea" | "dawn";
type Setting = "room" | "threshold" | "garden" | "encounter" | "mirror";
type V3 = [number, number, number];
// Palettes lifted from the references: Journey gold, coral/violet twilight, turquoise-yellow canvas, coral dawn.
const rays: Record<World, V3> = { field: [1, .78, .42], rain: [.86, .44, .56], sea: [.42, .86, .8], dawn: [1, .6, .42] };
const haze: Record<World, V3> = { field: [.92, .56, .26], rain: [.36, .3, .72], sea: [.92, .8, .34], dawn: [.96, .78, .5] };
const suns: Record<Setting, [number, number]> = { room: [.3, .76], threshold: [.5, .6], garden: [.76, .74], encounter: [.72, .7], mirror: [.5, .52] };

const vert = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const frag = `precision mediump float;uniform vec2 uRes,uSun;uniform float uTime,uPower,uReveal;uniform vec3 uRay,uHaze;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p*=2.02;a*=.5;}return s;}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;float asp=uRes.x/uRes.y;vec2 d=(uv-uSun)*vec2(asp,1.);float r=length(d),a=atan(d.y,d.x);
  float beams=fbm(vec2(a*5.,uTime*.05))*.7+fbm(vec2(a*13.+3.,-uTime*.03))*.5;beams=smoothstep(.34,1.05,beams);
  float shafts=beams*exp(-r*1.6)*(.55+uReveal*1.1);
  float bloom=exp(-r*r*9.)*.9+exp(-r*2.4)*.18;
  float mist=smoothstep(.34,.82,fbm(uv*vec2(asp,1.)*2.3+vec2(uTime*.02,-uTime*.008)))*(1.-uv.y*.55)*(1.-uReveal*.55);
  vec3 col=uRay*(shafts+bloom)*uPower+uHaze*mist*.2;
  float weave=h(floor(gl_FragCoord.xy*.5))*.6+h(gl_FragCoord.xy)*.4;col+=weave*.035;
  gl_FragColor=vec4(col,1.);
}`;

/** Painterly light: god-rays that rise when you answer, haze that hides and reveals, fine canvas grain. */
export function Atmosphere(props: { world: World; setting: Setting; still: boolean; focus: boolean; pulse: number }) {
  const ref = useRef<HTMLCanvasElement>(null), live = useRef(props); live.current = props;
  useEffect(() => {
    const canvas = ref.current, gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;
    const shader = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const program = gl.createProgram()!; gl.attachShader(program, shader(gl.VERTEX_SHADER, vert)); gl.attachShader(program, shader(gl.FRAGMENT_SHADER, frag)); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program); const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(program, name);
    const resize = () => { canvas.width = Math.max(2, Math.floor(canvas.clientWidth * .5)); canvas.height = Math.max(2, Math.floor(canvas.clientHeight * .5)); gl.viewport(0, 0, canvas.width, canvas.height); }; // half-res = softer, more painterly
    resize(); window.addEventListener("resize", resize);
    const cur = { ray: [...rays[live.current.world]], haze: [...haze[live.current.world]], sun: [...suns[live.current.setting]], reveal: 0 };
    let frame = 0, time = 0, last = performance.now(), seen = live.current.pulse, impulse = 0;
    const ease = (from: number[], to: number[], k: number) => from.forEach((v, i) => { from[i] = v + ((to[i] ?? v) - v) * k; });
    const draw = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000); last = now; frame = requestAnimationFrame(draw);
      if (document.hidden) return;
      const l = live.current; if (!l.still) time += dt;
      if (l.pulse !== seen) { seen = l.pulse; impulse = 1; } impulse *= Math.exp(-dt * 1.4);
      const slow = 1 - Math.exp(-dt * 1.1);
      ease(cur.ray, rays[l.world], slow); ease(cur.haze, haze[l.world], slow); ease(cur.sun, suns[l.setting], slow);
      cur.reveal += ((l.focus ? .9 : 0) + impulse * .8 - cur.reveal) * (1 - Math.exp(-dt * 3));
      gl.uniform2f(u("uRes"), canvas.width, canvas.height); gl.uniform2f(u("uSun"), cur.sun[0] ?? .5, cur.sun[1] ?? .6);
      gl.uniform1f(u("uTime"), time); gl.uniform1f(u("uPower"), l.world === "rain" ? .5 : .62); gl.uniform1f(u("uReveal"), cur.reveal);
      gl.uniform3f(u("uRay"), cur.ray[0] ?? 1, cur.ray[1] ?? 1, cur.ray[2] ?? 1); gl.uniform3f(u("uHaze"), cur.haze[0] ?? 1, cur.haze[1] ?? 1, cur.haze[2] ?? 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); gl.deleteProgram(program); gl.deleteBuffer(buffer); };
  }, []);
  return <canvas ref={ref} className="q-atmosphere" aria-hidden="true" />;
}
