import {
  ArrowDownRight,
  Gamepad2,
  MapPin,
  GraduationCap,
  MousePointer2,
} from "lucide-react";
import { profile } from "@/lib/portfolio";
import { PortraitCard } from "./portrait-card";

export function About() {
  return (
    <section
      className="sec about-cover"
      id="about"
      aria-label="About Pushyanth"
    >
      <div className="wrap ac-grid">
        <div className="ac-copy">
          <div className="cover-label">
            <span /> Open to collaboration
          </div>
          <h1 className="h2 ac-title">
            Hey, I’m
            <br />
            <span>
              Pushyanth<span className="ink-dot">.</span>
              <svg viewBox="0 0 400 22" fill="none" aria-hidden="true">
                <path
                  d="M3 17Q174 -4 393 10Q253 7 106 20"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p>{profile.intro}</p>
          <div className="cover-actions">
            <a href="#work" className="paper-link">
              Explore my work <ArrowDownRight size={20} />
            </a>
            <a href="#connect" className="scribble-link">
              Say hello
            </a>
          </div>
        </div>
        <figure className="ac-fig">
          <div className="ac-polaroid">
            <PortraitCard variant="student" />
            <figcaption>
              Pushyanth Reddy <span>✳</span>
            </figcaption>
          </div>
          <div className="joy-sticker" aria-hidden="true">
            <Gamepad2 strokeWidth={2.1} />
          </div>
          <svg
            className="cover-sparks"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            aria-hidden="true"
          >
            <path
              d="M51 7Q50 49 83 47Q49 53 47 92Q45 53 13 48Q48 43 51 7Z"
              fill="var(--sun)"
            />
            <path
              d="M84 1Q85 18 98 18Q84 20 82 35Q82 19 69 18Q82 17 84 1Z"
              fill="var(--coral)"
            />
          </svg>
          <span className="flip-hint" aria-hidden="true">
            <MousePointer2 size={17} /> Flip me!
          </span>
        </figure>
        <div className="cover-foot">
          <span>
            <MapPin /> Bangalore, India
          </span>
          <span>
            <GraduationCap /> B.Tech CSE · LPU ’29
          </span>
          <details>
            <summary>On campus</summary>
            <p>{profile.campus}</p>
          </details>
        </div>
      </div>
    </section>
  );
}
