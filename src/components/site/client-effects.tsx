"use client";

import { useEffect, useRef } from "react";

/**
 * ClientEffects — wires up the scroll/pointer-driven animations that are
 * tied to stable CSS selectors (`.reveal`, `.lm`,
 * `#progress`). One observer per concern, all cleaned
 * up on unmount. Respects prefers-reduced-motion throughout.
 *
 * Rendered once near the top of the page (after the header). Renders the
 * `#progress` bar and `.noise` overlay itself so the selectors always resolve.
 */
export function ClientEffects() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // --- scroll reveals (.reveal + .lm) ---
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            revealIO.unobserve(en.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    );
    document
      .querySelectorAll(".reveal, .lm:not(.in)")
      .forEach((el) => revealIO.observe(el));

    // --- MutationObserver: pick up .reveal elements injected by
    //     next/dynamic (ssr: false) after ClientEffects mounted (e.g. Tech,
    //     Beliefs, Certificates in student mode). Without this, their .reveal
    //     children stay at opacity:0 forever because the IO was set up before
    //     they existed in the DOM. ---
    const domMutations = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          if (node.matches(".reveal, .lm:not(.in)")) revealIO.observe(node);
          node
            .querySelectorAll?.(".reveal, .lm:not(.in)")
            .forEach((el) => revealIO.observe(el));
        }
      }
    });
    domMutations.observe(document.body, { childList: true, subtree: true });

    // --- scroll progress bar (#progress) ---
    // scaleX (compositor-only) instead of width (layout on every scroll frame).
    const prog = progressRef.current;
    let progRaf = 0;
    const updProg = () => {
      if (progRaf) return;
      progRaf = requestAnimationFrame(() => {
        progRaf = 0;
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        const p = max > 0 ? h.scrollTop / max : 0;
        if (prog) prog.style.transform = `scaleX(${p.toFixed(4)})`;
      });
    };
    updProg();
    window.addEventListener("scroll", updProg, { passive: true });
    window.addEventListener("resize", updProg, { passive: true });

    return () => {
      revealIO.disconnect();
      domMutations.disconnect();
      if (progRaf) cancelAnimationFrame(progRaf);
      window.removeEventListener("scroll", updProg);
      window.removeEventListener("resize", updProg);
    };
  }, []);

  return (
    <>
      <div className="noise" aria-hidden="true" />
      <div id="progress" ref={progressRef} aria-hidden="true" />
      <a className="skip" href="#work">
        skip to work
      </a>
    </>
  );
}
