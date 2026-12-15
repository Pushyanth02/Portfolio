import dynamic from "next/dynamic";
import Image from "next/image";
import { assetUrl } from "@/lib/utils";
import { memo } from "react";
import { LazyMount } from "./lazy-mount";
import { SectionBadge } from "./section-icons";

const DotMatrix = dynamic(() => import("@/components/originkit/dotmatrix"), {
  ssr: false,
});

export const BELIEFS = [
  {
    no: "01",
    tag: "Lemniscate",
    title: "Where did that answer come from?",
    body: "When I ask a question about a chapter, I want to see the passage behind the answer. That’s why the reading room looks up excerpts first.",
    img: "ai",
  },
  {
    no: "02",
    tag: "Offline reading",
    title: "Try it in airplane mode.",
    body: "A train ride is a pretty good test for a reading app. The connection drops, but I can still open my library and find my highlights.",
    img: "data",
  },
  {
    no: "03",
    tag: "Open source",
    title: "Leave a way in.",
    body: "I learn by opening other people’s repos and poking around. I’ve put the code beside each project here so you can do the same.",
    img: "open",
  },
];

export const Beliefs = memo(function Beliefs() {
  return (
    <section className="laws-band" id="beliefs" aria-label="Engineering laws">
      {/* Originkit — Dot Matrix (WebGL dot field), lazy-mounted.
          Palette kept soft and warm (parchment / sand / clay) so the field
          reads as paper texture behind the ink type — the notebook theme,
          carried through. */}
      <div className="laws-bg" aria-hidden="true">
        <LazyMount delay={200}>
          <DotMatrix
            colors={["#E9D9BC", "#F2C7A6", "#E3DCC8"]}
            bgColor="#F2E9D8"
            cellSize={22}
            gamma={4}
            speed={5}
            frequency={1}
            paletteBias={10}
          />
        </LazyMount>
      </div>

      <div className="wrap laws-in">
        <header className="laws-head reveal">
          <div>
            <SectionBadge id="laws" />
          </div>
          <p className="kicker">in the margins</p>
          <h2 className="h2">
            <span className="lm">
              <span className="lm-in">Notes to myself.</span>
            </span>
          </h2>
        </header>

        <ol className="laws-row">
          {BELIEFS.map((b, i) => (
            <li
              className="law reveal"
              key={b.no}
              style={{ "--d": `${0.08 + i * 0.09}s` } as React.CSSProperties}
            >
              <span className="law-rule" aria-hidden="true" />
              <Image
                className="note-art"
                loading="lazy"
                width="150"
                height="110"
                src={assetUrl("/art/belief-" + b.img + ".webp")}
                alt=""
              />
              <div className="law-head">
                <span className="law-no">{b.no}</span>
                <span className="law-tag">{b.tag}</span>
              </div>
              <h3 className="law-title">{b.title}</h3>
              <p className="law-body">{b.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
});
