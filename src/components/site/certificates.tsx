"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  Award,
  Trophy,
  Cloud,
  Code2,
  ShieldCheck,
  ChartColumn,
  ArrowUpRight,
  X,
} from "lucide-react";
import { achievements, type Achievement } from "@/lib/portfolio";
import { assetUrl } from "@/lib/utils";
import { SectionBadge } from "./section-icons";
import { useDiscoveries, finds } from "@/lib/discoveries";

const emblems: Record<string, typeof Award> = {
  haven: Trophy,
  cloud: Cloud,
  github: Award,
  analytics: ChartColumn,
  security: ShieldCheck,
  c: Code2,
};

function Preview({ entry }: { entry: Achievement }) {
  const Emblem = emblems[entry.id];
  return entry.preview ? (
    <Image
      width={1250}
      height={890}
      loading="lazy"
      src={assetUrl(entry.preview)}
      alt={entry.issuer + " certificate for " + entry.title}
    />
  ) : (
    <div className="award-note">
      <Emblem aria-hidden="true" />
      <strong>{entry.title}</strong>
      <p>{entry.issuer}</p>
      <p>{entry.detail}</p>
    </div>
  );
}

export function Certificates({ dev = false }: { dev?: boolean }) {
  const [entry, setEntry] = useState(achievements[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  const seen = useDiscoveries((s) => s.seen);
  const discoveries = Object.entries(finds).filter(([id]) => seen.includes(id));
  return (
    <section className="sec honors" id="certs">
      <div className="wrap">
        <SectionBadge id="certs" />
        <h2 className="h2">Certificates &amp; achievements.</h2>
        <p className="section-caption">
          {dev
            ? "$ ls ~/awards · " + achievements.length + " entries"
            : "A few things I’ve picked up along the way."}
        </p>
        <div className="award-grid">
          <div>
            {achievements.map((a) => {
              const Emblem = emblems[a.id];
              return (
                <button
                  type="button"
                  key={a.id}
                  className="award-row"
                  data-current={entry.id === a.id}
                  aria-haspopup="dialog"
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setEntry(a);
                  }}
                  onFocus={() => setEntry(a)}
                  onClick={() => {
                    setEntry(a);
                    dialog.current?.showModal();
                  }}
                >
                  <Emblem />
                  <span>
                    {a.title}
                    <small>{a.issuer}</small>
                  </span>
                  <ArrowUpRight />
                </button>
              );
            })}
          </div>
          <div className="award-preview" key={entry.id} aria-hidden="true">
            <Preview entry={entry} />
          </div>
        </div>
        <div className="discoveries" role="status">
          <strong>
            {dev ? "Achievements unlocked" : "Little discoveries"} ·{" "}
            {discoveries.length}/{Object.keys(finds).length}
          </strong>
          {discoveries.map(([id, name]) => (
            <span key={id}>✦ {name}</span>
          ))}
          {discoveries.length === 0 && <span>Try flipping the portrait.</span>}
        </div>
        <dialog
          ref={dialog}
          aria-label={entry.title}
          className="award-dialog"
          onClick={(e) => {
            if (e.target === e.currentTarget) dialog.current?.close();
          }}
        >
          <div>
            <button
              aria-label="Close preview"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            <Preview entry={entry} />
            {entry.pdf && (
              <>
                <p>{entry.detail}</p>
                <a href={assetUrl(entry.pdf)} target="_blank" rel="noreferrer">
                  Open full PDF ↗
                </a>
              </>
            )}
            {entry.project && (
              <a
                href={"#project-" + entry.project}
                onClick={() => {
                  dialog.current?.close();
                  useDiscoveries.getState().select(entry.project!);
                }}
              >
                Read the project story ↗
              </a>
            )}
          </div>
        </dialog>
      </div>
    </section>
  );
}
