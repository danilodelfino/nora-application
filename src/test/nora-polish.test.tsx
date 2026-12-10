import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";
import { JourneyMenu, ThreadsChart } from "../nora/polish";
import { noraAudio } from "../nora/audio";
import { tr } from "../nora/content";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const thread = (name: string, strength: number) => ({ name: tr(name, name, name, name), strength });
const host = document.createElement("div"); document.body.appendChild(host);
const mount = (node: React.ReactNode) => { const root = createRoot(host); act(() => root.render(node)); return root; };
const byLabel = (label: string) => document.body.querySelector<HTMLElement>(`[aria-label="${label}"]`)!;
const byText = (text: string) => Array.from(document.body.querySelectorAll<HTMLButtonElement>("button")).find(b => b.textContent?.trim() === text)!;
let current: ReturnType<typeof mount> | undefined;
afterEach(() => { act(() => current?.unmount()); document.body.innerHTML = ""; document.body.appendChild(host); });

describe("NORA constellation chart", () => {
  it("stays silent when there is too little evidence to show", () => {
    current = mount(<ThreadsChart threads={[thread("Trust", 1)]} lang="en" still={false} />);
    expect(host.innerHTML).toBe("");
  });
  it("never prints a score: only theme names are visible", () => {
    current = mount(<ThreadsChart threads={[thread("Trust", 3), thread("Distance", 1), thread("Expression", 2), thread("Hidden", 0)]} lang="en" still />);
    expect(Array.from(host.querySelectorAll("text")).map(n => n.textContent)).toEqual(["Trust", "Expression", "Distance"]);
    expect(host.textContent).not.toMatch(/\d/);
  });
});

describe("Journey menu", () => {
  const props = { lang: "en" as const, step: 3, chapters: [{ id: "room", step: 0 }, { id: "threshold", step: 6 }], soundOn: false, volume: .5, still: false, onJump: () => {}, onSound: () => {}, onVolume: () => {}, onStill: () => {}, onLang: () => {}, onRestart: () => {} };
  it("lets people return only to places they have already been", () => {
    current = mount(<JourneyMenu {...props} />);
    act(() => byLabel("Journey menu").click());
    expect(byText("The room").disabled).toBe(false);
    expect(byText("The threshold").disabled).toBe(true);
  });
  it("asks twice before erasing answers", () => {
    let restarted = 0;
    current = mount(<JourneyMenu {...props} onRestart={() => { restarted++; }} />);
    act(() => byLabel("Journey menu").click());
    act(() => byText("Begin again").click());
    expect(restarted).toBe(0);
    act(() => byText("Erase my answers and begin again").click());
    expect(restarted).toBe(1);
  });
});

describe("NORA audio", () => {
  it("is off by default and safe to call before any gesture", () => {
    expect(noraAudio.on).toBe(false);
    expect(() => { noraAudio.cue("choose"); noraAudio.setWorld("rain"); noraAudio.setVolume(2); noraAudio.setSetting("encounter"); noraAudio.setListener(0, 2, 8); }).not.toThrow();
    expect(noraAudio.volume).toBe(1);
  });
});
