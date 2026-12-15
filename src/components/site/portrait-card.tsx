"use client";

import Image from "next/image";
import { useDiscoveries } from "@/lib/discoveries";
import { useState } from "react";
import { assetUrl } from "@/lib/utils";

export function PortraitCard({ variant }: { variant: "student" | "dev" }) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => {
    useDiscoveries.getState().remember("portrait");
    setFlipped((f) => !f);
  };

  const root = `pcard pcard-${variant}${flipped ? " is-flipped" : ""}`;

  return (
    <div className={root}>
      <button
        type="button"
        className="pcard-btn"
        onClick={toggle}
        aria-pressed={flipped}
        aria-label={
          flipped
            ? "Flip back to the portrait photo of Pushyanth"
            : "Flip to the resident infinity doodle"
        }
      >
        <span className="pcard-face pcard-front">
          <Image
            src={assetUrl("/art/portrait.webp")}
            alt="Portrait photo of Pushyanth"
            width={720}
            height={720}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            sizes="(max-width: 960px) min(440px, 100vw), 33vw"
          />
        </span>
        <span className="pcard-face pcard-back">
          <Image
            src={assetUrl("/art/doodle.webp")}
            alt="The resident infinity — an infinity symbol with eyes, a graduation cap and a laptop, drawn in-house"
            width={720}
            height={720}
            loading="lazy"
            decoding="async"
            sizes="(max-width: 960px) min(440px, 100vw), 33vw"
          />
        </span>
      </button>
    </div>
  );
}
