import { describe, expect, it } from "vitest";
import { makeReflection, passage } from "../nora/experience-v3-content";

describe("NORA's first reflection", () => {
  it("does not infer a story when every question is passed", () => {
    expect(makeReflection({}, "en")).toBeNull();
  });

  it("requires two supporting answers before naming a theme", () => {
    const result = makeReflection({ peace: "yes" }, "en");
    expect(result?.title.en).toBe("Your story has more than one shape");
    expect(result?.evidence).toHaveLength(1);
  });

  it("uses only explicit answers as evidence, including in another language", () => {
    const answers = { peace: "yes", expression: "yes", hide: "yes" };
    const result = makeReflection(answers, "pt");
    expect(result?.title.pt).toBe("Você aprendeu a guardar certas coisas");
    expect(result?.evidence).toHaveLength(3);
    expect(result?.evidence.every(line => line.includes(" — Sim"))).toBe(true);
    expect(passage.filter(item => item.kind === "question")).toHaveLength(12);
  });
});
