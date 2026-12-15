"use client";

import { memo } from "react";
import { Icon } from "./icons";
import { usePortfolioStore } from "@/lib/store";
import { BookOpen, Terminal, FileText } from "lucide-react";
import type { PortfolioMode } from "@/lib/mode";

export const Header = memo(function Header() {
  const mode: PortfolioMode = usePortfolioStore((s) => s.mode);
  const openResume = usePortfolioStore((s) => s.openResume);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <header className="site-head">
      <div className="wrap head-in">
        <button
          type="button"
          className="logo logo-top"
          onClick={scrollToTop}
          aria-label={
            mode === "dev"
              ? "pushyanth@:~ · Back to top"
              : "Pushyanth · Back to top"
          }
          title="scroll to top ↑"
        >
          <span className="logo-student">
            Pushyanth{" "}
            <span className="inf">
              <Icon name="inf" />
            </span>
          </span>
          <span className="logo-dev" aria-hidden="true">
            pushyanth@
            <span className="inf">
              <Icon name="inf" />
            </span>
            :~
            <span className="logo-cursor" aria-hidden="true">
              ▊
            </span>
          </span>
        </button>
        <button
          type="button"
          className="switch-mode"
          onClick={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            usePortfolioStore
              .getState()
              .beginFold(mode === "student" ? "dev" : "student", {
                x: box.x + box.width / 2,
                y: box.y + box.height / 2,
              });
          }}
          aria-label={
            mode === "student"
              ? "Notebook Dev · Switch to developer mode"
              : "Notebook Dev · Switch to notebook mode"
          }
        >
          <span className={mode === "student" ? "chosen" : ""}>
            <BookOpen /> <b>Notebook</b>
          </span>
          <span className={mode === "dev" ? "chosen" : ""}>
            <Terminal /> <b>Dev</b>
          </span>
        </button>
        <nav className="nav" id="siteNav" aria-label="Resume">
          <button
            type="button"
            className="nav-resume-btn"
            onClick={openResume}
            aria-label="Résumé of Pushyanth Reddy"
          >
            Résumé <FileText size={16} />
          </button>
        </nav>
      </div>
    </header>
  );
});
