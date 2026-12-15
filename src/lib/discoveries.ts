import { create } from "zustand";
import { projects, type ProjectId } from "./portfolio";

const key = "pf-discoveries-v1";
export const finds = {
  portrait: "Met the resident infinity",
  fold: "Crossed the fold",
  explorer: "Opened all six projects",
};
type Discoveries = {
  active: ProjectId | null;
  seen: string[];
  restore: () => void;
  remember: (item: ProjectId | keyof typeof finds) => void;
  select: (id: ProjectId | null) => void;
};

export const useDiscoveries = create<Discoveries>((set, get) => ({
  active: null,
  seen: [],
  restore() {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (Array.isArray(saved)) {
        const valid = [...Object.keys(finds), ...projects.map((p) => p.id)];
        set({ seen: valid.filter((item) => saved.includes(item)) });
      }
    } catch {
      /* Private windows can still collect discoveries in memory. */
    }
  },
  remember(item) {
    if (get().seen.includes(item)) return;
    const seen = [...get().seen, item];
    if (
      !seen.includes("explorer") &&
      projects.every((p) => seen.includes(p.id))
    )
      seen.push("explorer");
    set({ seen });
    try {
      localStorage.setItem(key, JSON.stringify(seen));
    } catch {
      /* Storage disabled. */
    }
  },
  select(active) {
    set({ active });
    if (active) get().remember(active);
  },
}));
