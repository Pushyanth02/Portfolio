import { useState } from "react";
import { profile } from "@/lib/portfolio";
import { PortraitCard } from "@/components/site/portrait-card";
import { DevWindow } from "./dev-window";

const commands = {
  whoami: profile.intro,
  "cat campus.md": profile.campus,
  "ls interests":
    "Browser games, long fantasy novels and software that still works on the train. I’m open to collaborations.",
};

export function DevAbout() {
  const [command, setCommand] = useState<keyof typeof commands>("whoami");
  return (
    <section
      className="sec console-cover"
      id="about"
      aria-label="About Pushyanth"
    >
      <div className="wrap dv-about-grid">
        <div>
          <div className="cover-label">
            <span /> Open to collaboration
          </div>
          <h1 className="h2">
            Pushyanth<span>_</span>
            <br />
            Reddy
          </h1>
          <DevWindow title="pushyanth ~ profile" prompt={command}>
            <p className="console-result" aria-live="polite">
              {commands[command]}
            </p>
            <div className="commands">
              {(Object.keys(commands) as (keyof typeof commands)[]).map(
                (cmd) => (
                  <button
                    type="button"
                    key={cmd}
                    aria-pressed={cmd === command}
                    onClick={() => setCommand(cmd)}
                  >
                    {cmd}
                  </button>
                ),
              )}
            </div>
          </DevWindow>
          <div className="cover-actions">
            <a className="paper-link" href="#work">
              ▶ Select project
            </a>
            <a className="scribble-link" href="#connect">
              ./contact
            </a>
          </div>
        </div>
        <figure className="dv-about-fig">
          <div className="dv-about-frame">
            <PortraitCard variant="dev" />
          </div>
          <figcaption>me.png ⇄ infinity.webp · flip portrait</figcaption>
        </figure>
      </div>
    </section>
  );
}
