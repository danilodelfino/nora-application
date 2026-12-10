import { useEffect, useRef } from "react";
import * as THREE from "three";
import { noraAudio } from "./audio";

type Setting = "room" | "threshold" | "garden" | "encounter" | "mirror";
type World = "field" | "rain" | "sea" | "dawn";
const fogFor: Record<World, number> = { field: .025, rain: .042, sea: .032, dawn: .02 };

const color = (hex: string) => new THREE.Color(hex);
const mat = (hex: string, roughness = 1) => new THREE.MeshStandardMaterial({ color: hex, roughness, flatShading: true, side: THREE.DoubleSide });

function form(geometry: THREE.BufferGeometry, material: THREE.Material, group: THREE.Group, x: number, y: number, z: number) {
  const mesh = new THREE.Mesh(geometry, material); mesh.position.set(x, y, z); group.add(mesh); return mesh;
}
function sphere(group: THREE.Group, x: number, y: number, z: number, sx: number, sy: number, sz: number, material: THREE.Material) {
  const mesh = form(new THREE.IcosahedronGeometry(1, 1), material, group, x, y, z);
  mesh.scale.set(sx, sy, sz); return mesh;
}
function tree(group: THREE.Group, x: number, z: number, scale: number, leaf: string) {
  const bark = mat("#273e42"), foliage = mat(leaf);
  const trunk = form(new THREE.CylinderGeometry(.065 * scale, .12 * scale, 2.4 * scale, 5), bark, group, x, 1.05 * scale, z);
  trunk.rotation.z = .12;
  for (let i = 0; i < 4; i++) sphere(group, x + (i % 2 ? .4 : -.38) * scale, (1.85 + i * .24) * scale, z + (i % 2 ? .24 : -.25), (.85 - i * .08) * scale, (.55 + i * .04) * scale, .5 * scale, foliage);
}
function person(group: THREE.Group, x: number, z: number, scale: number, fabric: string) {
  const cloth = mat(fabric), skin = mat("#d9b99d");
  sphere(group, x, 1.16 * scale, z, .23 * scale, .29 * scale, .2 * scale, skin);
  const body = form(new THREE.ConeGeometry(.48 * scale, 1.18 * scale, 7), cloth, group, x, .48 * scale, z); body.rotation.z = -.07;
  const arm = form(new THREE.CylinderGeometry(.075 * scale, .075 * scale, .63 * scale, 5), skin, group, x + .42 * scale, .69 * scale, z); arm.rotation.z = -.6;
}
function makeWorld() {
  const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2("#0b323b", .025);
  scene.add(new THREE.AmbientLight("#b9d1c0", 2.3));
  const sunset = new THREE.DirectionalLight("#f5b288", 3); sunset.position.set(-5, 8, -9); scene.add(sunset);
  const moon = new THREE.PointLight("#9fd8cb", 25, 30); moon.position.set(1, 7, 0); scene.add(moon);
  const world = new THREE.Group(); scene.add(world);
  const ground = form(new THREE.PlaneGeometry(120, 110), mat("#365e51"), world, 0, -.16, -25); ground.rotation.x = -Math.PI / 2;
  const river = form(new THREE.PlaneGeometry(23, 54, 1, 1), new THREE.MeshStandardMaterial({ color: "#427f81", metalness: .12, roughness: .65, transparent: true, opacity: .8, side: THREE.DoubleSide }), world, -11, -.13, -20); river.rotation.x = -Math.PI / 2;
  const path = new THREE.Shape(); path.moveTo(-.95, 10); path.bezierCurveTo(-.55, 6, 1.3, 3, 1.1, -3); path.bezierCurveTo(1.0, -8, -.3, -15, -.5, -31); path.lineTo(1.1, -31); path.bezierCurveTo(2.6, -15, 2.6, -8, 2.5, -3); path.bezierCurveTo(2.1, 3, .65, 6, .95, 10); path.closePath();
  const pathMesh = new THREE.Mesh(new THREE.ShapeGeometry(path, 24), new THREE.MeshStandardMaterial({ color: "#b67b68", roughness: 1, side: THREE.DoubleSide })); pathMesh.rotation.x = -Math.PI / 2; pathMesh.position.y = -.1; world.add(pathMesh);
  const hillMaterial = mat("#5b7460");
  for (let i = 0; i < 8; i++) { const hill = sphere(world, (i - 3.5) * 7, -.5, -32 - (i % 3) * 4, 6, 2 + i % 2, 4, hillMaterial); hill.rotation.z = .1 * i; }
  for (let i = 0; i < 20; i++) { const side = i % 2 ? 1 : -1; tree(world, side * (3.4 + (i * 13 % 15) / 4), 5 - i * 2.1, .6 + (i * 7 % 10) / 12, i % 4 ? "#375b4c" : "#6e784d"); }
  const grass = mat("#9b9b59");
  for (let i = 0; i < 160; i++) { const x = Math.sin(i * 42.12) * (3 + (i * 7 % 18)); const z = 7 - (i * 17 % 42); const blade = form(new THREE.ConeGeometry(.027, .22 + i % 4 * .06, 3), grass, world, x, .04, z); blade.rotation.z = (i % 5 - 2) * .2; }
  const house = new THREE.Group(); house.position.set(.1, 0, -17); world.add(house);
  const wall = form(new THREE.BoxGeometry(3.2, 2.8, 2.7), mat("#688079"), house, 0, 1.4, 0);
  const roof = form(new THREE.ConeGeometry(2.65, 1.65, 4), mat("#995d60"), house, 0, 3.46, 0); roof.rotation.y = Math.PI / 4;
  form(new THREE.BoxGeometry(.8, 1.6, .06), mat("#203b45"), house, .7, .8, 1.38);
  const lit = new THREE.MeshBasicMaterial({ color: "#e5bf91" }); form(new THREE.BoxGeometry(.55, .65, .07), lit, house, -.9, 1.8, 1.39);
  const encounter = new THREE.Group(); encounter.position.set(1.4, 0, -9); world.add(encounter);
  person(encounter, -.8, -.1, 1.25, "#6b8f82"); person(encounter, 1.0, -.8, 1.1, "#a86d72");
  const creature = new THREE.Group(); creature.position.set(.5, 0, -6.5); world.add(creature);
  const fur = mat("#425a55"); sphere(creature, 0, .35, 0, .65, .4, .45, fur); sphere(creature, .23, .62, .15, .34, .35, .29, fur);
  for (const x of [.02,.42]) { const ear = form(new THREE.ConeGeometry(.13, .33, 4), fur, creature, x, 1.02, .12); ear.rotation.z = x ? -.18 : .18; }
  sphere(creature,.13,.69,.43,.045,.045,.025,lit); sphere(creature,.38,.69,.43,.045,.045,.025,lit);
  const mirror = new THREE.Group(); mirror.position.set(.2, 0, -8); world.add(mirror);
  const frame = form(new THREE.TorusGeometry(1.2,.11,7,32),mat("#c09978"),mirror,0,1.8,0); frame.scale.y=1.38;
  const glass = form(new THREE.CircleGeometry(1.14,32),new THREE.MeshStandardMaterial({ color:"#6a9c96", metalness:.6, roughness:.25, transparent:true, opacity:.7, side:THREE.DoubleSide }),mirror,0,1.8,0); glass.scale.y=1.38;
  form(new THREE.CylinderGeometry(.12,.16,1.1,8),mat("#bd9876"),mirror,0,.39,0);
  const glow = new THREE.PointLight("#ffdbab", 28, 12); glow.position.set(1.8,2.4,-5); scene.add(glow);
  const flyCount = 70, flyPositions = new Float32Array(flyCount * 3);
  for (let i = 0; i < flyCount; i++) { flyPositions[i * 3] = Math.sin(i * 91.7) * 9; flyPositions[i * 3 + 1] = .4 + (i * 37 % 100) / 40; flyPositions[i * 3 + 2] = 4 - (i * 53 % 100) / 5; }
  const flyGeometry = new THREE.BufferGeometry(); flyGeometry.setAttribute("position", new THREE.BufferAttribute(flyPositions, 3));
  const fireflies = new THREE.Points(flyGeometry, new THREE.PointsMaterial({ color: "#ffdbab", size: .13, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false }));
  world.add(fireflies);
  const dropCount = 420, drops = Array.from({ length: dropCount }, (_, i) => ({ x: Math.sin(i * 12.9898) * 11, z: 6 - ((i * 53) % 100) * .42, y: (i * 37) % 14, v: 7 + (i % 5) * 1.4 }));
  const rainGeometry = new THREE.BufferGeometry(); rainGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(dropCount * 6), 3));
  const rain = new THREE.LineSegments(rainGeometry, new THREE.LineBasicMaterial({ color: "#c4dcd8", transparent: true, opacity: .0, depthWrite: false }));
  rain.frustumCulled = false; world.add(rain);
  return { scene, world, house, encounter, creature, mirror, river, glow, fireflies, rain, drops, dispose: () => { scene.traverse(object => { if (object instanceof THREE.Points || object instanceof THREE.LineSegments) { object.geometry.dispose(); (object.material as THREE.Material).dispose(); return; } if (object instanceof THREE.Mesh) { object.geometry.dispose(); const materials = Array.isArray(object.material) ? object.material : [object.material]; materials.forEach(m => m.dispose()); } }); } };
}

export function World3D({ setting, world: weather, still, step, onReady }: { setting: Setting; world: World; still: boolean; step: number; onReady: (ready: boolean) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const props = useRef({ setting, weather, still, step }); props.current = { setting, weather, still, step };
  useEffect(() => {
    if (!host.current) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" }); }
    catch { onReady(false); return; }
    const element = host.current;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.4)); renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0, 0); element.appendChild(renderer.domElement);
    const lost = (event: Event) => { event.preventDefault(); onReady(false); };
    const restored = () => onReady(true);
    renderer.domElement.addEventListener("webglcontextlost", lost);
    renderer.domElement.addEventListener("webglcontextrestored", restored);
    const { scene, world, house, encounter, creature, mirror, river, glow, fireflies, rain, drops, dispose } = makeWorld();
    const camera = new THREE.PerspectiveCamera(54, 1, .1, 100);
    camera.position.set(0, 2.15, 8); camera.lookAt(0, 1, -10);
    let pointerX = 0, pointerY = 0, frame = 0, clock = 0, last = performance.now();
    const pointer = (event: PointerEvent) => { pointerX = event.clientX / window.innerWidth - .5; pointerY = event.clientY / window.innerHeight - .5; };
    window.addEventListener("pointermove", pointer, { passive: true });
    const resize = () => { const w = element.clientWidth, h = element.clientHeight; if (!w || !h) return; renderer.setSize(w, h); camera.aspect = w / h; camera.fov = w < 700 ? 68 : 54; camera.updateProjectionMatrix(); };
    const observer = new ResizeObserver(resize); observer.observe(element); resize(); onReady(true);
    const render = () => {
      const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now;
      if (document.hidden) { frame = requestAnimationFrame(render); return; } // no GPU work in background tabs
      const ease = (rate: number) => 1 - Math.exp(-rate * dt); // frame-rate independent smoothing
      const { setting: current, weather: sky, still: frozen, step: currentStep } = props.current;
      if (!frozen) clock += dt;
      house.visible = current === "threshold"; creature.visible = current === "garden"; encounter.visible = current === "encounter"; mirror.visible = current === "mirror";
      river.visible = current !== "room";
      const targetZ = current === "threshold" ? 8 : current === "garden" ? 5 : current === "encounter" ? 4 : 3;
      camera.position.z += (targetZ - camera.position.z) * ease(1.5);
      camera.position.x += ((frozen ? 0 : pointerX * .9) - camera.position.x) * ease(1.2);
      camera.position.y += ((window.innerWidth < 700 ? 2 : 2.4) + (frozen ? 0 : pointerY * -.26) - camera.position.y) * ease(1.2);
      camera.lookAt(0, 1, -10);
      world.position.z = Math.min(currentStep, 18) * .045;
      glow.intensity = 22 + Math.sin(clock * 2) * 6;
      fireflies.rotation.y = clock * .03; fireflies.position.y = Math.sin(clock * .6) * .18; (fireflies.material as THREE.PointsMaterial).opacity = .62 + Math.sin(clock * 1.3) * .28;
      if (!frozen) { river.material instanceof THREE.MeshStandardMaterial && (river.material.opacity = .78 + Math.sin(clock * 1.5) * .05); creature.rotation.y = Math.sin(clock * .9) * .1; }
      // Weather: fog thickens in rain; rain streaks fall only when motion is allowed.
      const fog = scene.fog as THREE.FogExp2; fog.density += (fogFor[sky] - fog.density) * ease(.8);
      const raining = sky === "rain" && !frozen, rainMaterial = rain.material as THREE.LineBasicMaterial;
      rainMaterial.opacity += ((raining ? .32 : 0) - rainMaterial.opacity) * ease(1.6); rain.visible = rainMaterial.opacity > .01;
      if (rain.visible) {
        const attr = rain.geometry.getAttribute("position") as THREE.BufferAttribute, wind = Math.sin(clock * .3) * .5 + .8;
        drops.forEach((d, i) => { const y = 12 - ((d.y + clock * d.v) % 14); attr.setXYZ(i * 2, d.x + y * .05 * wind, y, d.z); attr.setXYZ(i * 2 + 1, d.x + (y + .55) * .05 * wind, y + .55, d.z); });
        attr.needsUpdate = true;
      }
      fireflies.visible = sky !== "rain";
      noraAudio.setListener(camera.position.x, camera.position.y, camera.position.z - world.position.z);
      renderer.render(scene, camera); frame = requestAnimationFrame(render);
    };
    render();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("pointermove", pointer); renderer.domElement.removeEventListener("webglcontextlost", lost); renderer.domElement.removeEventListener("webglcontextrestored", restored); dispose(); renderer.dispose(); renderer.domElement.remove(); };
  }, []);
  return <div ref={host} className="q-webgl" aria-hidden="true"/>;
}
