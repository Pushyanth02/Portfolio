import { useState } from "react";
import {
  Braces,
  Box,
  Map,
  Database,
  AudioLines,
  Workflow,
  Atom,
  PanelsTopLeft,
  Gamepad2,
  ShieldCheck,
  SlidersHorizontal,
  Palette,
} from "lucide-react";
import { examples } from "@/lib/tech";
import { SectionBadge } from "./section-icons";
import { DevWindow } from "../dev/dev-window";

const icons = [
  Braces,
  Atom,
  PanelsTopLeft,
  Box,
  Gamepad2,
  Map,
  Database,
  AudioLines,
  ShieldCheck,
  SlidersHorizontal,
  Palette,
  Workflow,
];

export function Tech({ dev = false }: { dev?: boolean }) {
  const [selected, setSelected] = useState("IndexedDB");
  const inventory = (
    <div className="inventory">
      <div className="stickers">
        {Object.keys(examples).map((name, i) => {
          const Glyph = icons[i];
          return (
            <button
              key={name}
              type="button"
              aria-pressed={name === selected}
              onClick={() => setSelected(name)}
            >
              <Glyph />
              {name}
            </button>
          );
        })}
      </div>
      <p aria-live="polite">
        <b>{selected}</b>
        {examples[selected]}
      </p>
    </div>
  );
  return (
    <section className="sec tech-sec" id="stack">
      <div className="wrap">
        <SectionBadge id="stack" />
        <h2 className="h2">{dev ? "My inventory." : "Inside my toolbox."}</h2>
        <p className="section-caption">Pick a tool to see where I used it.</p>
        {dev ? (
          <DevWindow title="inventory" prompt="inspect --stack">
            {inventory}
          </DevWindow>
        ) : (
          inventory
        )}
      </div>
    </section>
  );
}
