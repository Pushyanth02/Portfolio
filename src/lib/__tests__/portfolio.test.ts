import { describe, it, expect, beforeEach } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { projects, achievements, projectLinks } from "../portfolio";
import { useDiscoveries } from "../discoveries";

describe("Shared portfolio content", () => {
  it("has six distinct projects, each with artwork for both modes and both links", () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(6);
    for (const p of projects) {
      for (const suffix of ["", "-pixel"])
        expect(
          existsSync("public/art/projects/" + p.id + suffix + ".webp"),
        ).toBe(true);
      const links = projectLinks(p);
      expect(new URL(links.source).hostname).toBe("github.com");
      expect(new URL(links.live).protocol).toBe("https:");
    }
  });
  it("keeps the team award linked to One Shot and serves only existing documents", () => {
    expect(achievements).toHaveLength(6);
    expect(achievements.find((a) => a.id === "haven")?.project).toBe(
      "one-shot",
    );
    expect(achievements.find((a) => a.id === "github")?.issuer).toBe(
      "DataCamp",
    );
    for (const a of achievements) {
      expect(a.title).not.toMatch(/Introduction to Git|Intermediate Git/);
      expect(Boolean(a.pdf)).toEqual(Boolean(a.preview));
      if (a.pdf) {
        expect(existsSync("public" + a.pdf)).toBe(true);
        expect(existsSync("public" + a.preview)).toBe(true);
      }
    }
  });
  it("keeps both resume URLs byte-identical to the approved upload", () => {
    for (const file of ["resume.pdf", "Pushyanth_Reddy_Resume.pdf"]) {
      expect(
        createHash("sha256")
          .update(readFileSync("public/" + file))
          .digest("hex"),
      ).toBe(
        "b2380f91748f5fb349dc1d960de910e4d5873b65c9d65e3bef5b627a5dcdb770",
      );
    }
  });
});
describe("Discoveries", () => {
  beforeEach(() => {
    localStorage.clear();
    useDiscoveries.setState({ seen: [], active: null });
  });
  it("only unlocks the explorer after all six projects have been opened", () => {
    const { select, remember, restore } = useDiscoveries.getState();
    select("one-shot");
    select("one-shot");
    expect(useDiscoveries.getState().seen).toEqual(["one-shot"]);
    projects.forEach((p) => select(p.id));
    remember("portrait");
    remember("fold");
    select(null);
    useDiscoveries.setState({ seen: [] });
    restore();
    expect(useDiscoveries.getState().active).toBeNull();
    expect(useDiscoveries.getState().seen).toEqual(
      expect.arrayContaining(["portrait", "fold", "explorer"]),
    );
  });
  it("ignores damaged local progress without blocking project selection", () => {
    localStorage.setItem("pf-discoveries-v1", "{");
    useDiscoveries.getState().restore();
    useDiscoveries.getState().select("jalsetu");
    expect(useDiscoveries.getState().active).toBe("jalsetu");
  });
});
