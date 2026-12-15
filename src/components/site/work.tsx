"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CodeXml, Minus, Plus, Trophy } from "lucide-react";
import { useDiscoveries } from "@/lib/discoveries";
import {
  achievements,
  projectLinks,
  projects,
  type ProjectId,
} from "@/lib/portfolio";
import { assetUrl } from "@/lib/utils";
import { SectionBadge } from "./section-icons";

const trails: Record<ProjectId, string> = {
  lemniscate:
    "M200 133Q174 83 124 112L108 83Q161 62 200 133Q232 72 282 89L277 119Q242 96 200 133",
  "one-shot": "M89 142Q251 -55 298 94T89 142",
  riftbound: "M123 212V111A77 77 0 0 1 277 111V212",
  jalsetu: "M106 149Q143 48 210 118T296 92",
  archmage: "M200 23L251 173L117 79H283L149 173Z",
  dungeoncore: "M85 124Q45 89 94 72T108 16",
};

export function Work({ dev = false }: { dev?: boolean }) {
  const active = useDiscoveries((s) => s.active);
  const select = useDiscoveries((s) => s.select);
  const reduced = useReducedMotion();
  const goTo = (index: number) => {
    const next = projects[(index + projects.length) % projects.length];
    select(next.id);
    requestAnimationFrame(() => {
      const card = document.getElementById("project-" + next.id);
      card?.querySelector("button")?.focus({ preventScroll: true });
      if (card) scrollToCard(card);
    });
  };
  function scrollToCard(card: HTMLElement) {
    // Offset coordinates exclude Motion's temporary layout transform.
    let top = 0;
    for (
      let node: HTMLElement | null = card;
      node;
      node = node.offsetParent as HTMLElement | null
    )
      top += node.offsetTop;
    window.scrollTo({
      top: top - 100,
      behavior: reduced ? "instant" : "smooth",
    });
  }
  return (
    <section className="sec showcase" id="work">
      <div className="wrap">
        <SectionBadge id="work" />
        <h2 className="h2">Work that actually shipped.</h2>
        <p className="section-caption">
          {dev
            ? "$ select a project · ← → to switch"
            : "Open a sketch to read the story behind it."}
        </p>
        <div className="project-shelf">
          {projects.map((p, i) => {
            const open = active === p.id;
            const links = projectLinks(p);
            const award = achievements.find((a) => a.project === p.id);
            return (
              <motion.article
                key={p.id}
                id={"project-" + p.id}
                className="project"
                data-open={open}
                layout={reduced ? false : "position"}
                transition={{ type: "spring", stiffness: 380, damping: 33 }}
                onPointerMove={(e) => {
                  if (reduced || e.pointerType !== "mouse") return;
                  const card = e.currentTarget;
                  const b = card.getBoundingClientRect();
                  card.style.setProperty("--mx", e.clientX - b.left + "px");
                  card.style.setProperty("--my", e.clientY - b.top + "px");
                  card.style.setProperty(
                    "--tilt",
                    (6 * (e.clientX - b.left)) / b.width - 3 + "deg",
                  );
                }}
              >
                <h3>
                  <button
                    className="project-trigger"
                    aria-expanded={open}
                    aria-controls={p.id + "-notes"}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                        e.preventDefault();
                        goTo(i + (e.key === "ArrowLeft" ? -1 : 1));
                      }
                    }}
                    onClick={(e) => {
                      const card = e.currentTarget.closest("article")!;
                      select(open ? null : p.id);
                      requestAnimationFrame(() => {
                        if (!open || card.getBoundingClientRect().top < 76)
                          scrollToCard(card);
                      });
                    }}
                  >
                    <span className="art">
                      <Image
                        src={assetUrl(
                          "/art/projects/" +
                            p.id +
                            (dev ? "-pixel" : "") +
                            ".webp",
                        )}
                        width="400"
                        height="220"
                        alt={p.alt}
                        loading="lazy"
                      />
                      <svg viewBox="0 0 400 220" aria-hidden="true">
                        <path pathLength="1" d={trails[p.id]} />
                      </svg>
                      <span className="art-tab">
                        {dev ? "SLOT_" : "№ "}0{i + 1}
                      </span>
                    </span>
                    <span className="project-name">
                      {p.name}
                      {open ? <Minus /> : <Plus />}
                    </span>
                  </button>
                </h3>
                <div className="project-meta">
                  <span>{p.kind}</span>
                  <a
                    href={links.source}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={p.name + " source code"}
                  >
                    <CodeXml /> Code
                  </a>
                  <a
                    href={links.live}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={p.name + " live site"}
                  >
                    Live <ArrowUpRight />
                  </a>
                </div>
                {award && (
                  <a className="prize" href="#certs">
                    <Trophy size={16} /> {award.issuer} · {award.title}
                  </a>
                )}
                <div
                  className="project-notes"
                  hidden={!open}
                  id={p.id + "-notes"}
                >
                  <p>{p.lead}</p>
                  <p>{p.decision}</p>
                  <blockquote>{p.lesson}</blockquote>
                  {"recognition" in p && <p>{p.recognition}</p>}
                  <ul>
                    {p.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="next-project"
                    onClick={() => goTo(i + 1)}
                  >
                    Next project →
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
