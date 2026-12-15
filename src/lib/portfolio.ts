export const profile = {
  name: "Pushyanth Reddy",
  github: "https://github.com/Pushyanth02",
  site: "https://pushyanth02.github.io/Portfolio",
  email: "pushyanth2008@gmail.com",
  intro:
    "I study computer science at Lovely Professional University. I like finding out how much I can fit into a browser. So far, that includes a reading room, a map of Delhi and a few very stubborn bosses.",
  campus:
    "At LPU, I help classmates find internships as an Internshala Student Partner. I also spent October 2026 working on mobile layouts and accessibility at InAmigos Foundation.",
  invitation:
    "Tell me what you’re making. If you’ve played one of my games, I’d especially like to know where you got stuck.",
};

export const projects = [
  {
    id: "lemniscate",
    name: "Lemniscate",
    repo: "Lemniscate",
    live: "https://lemniscate02.vercel.app/",
    kind: "Reading room",
    lead: "An EPUB on Monday, a lecture PDF on Tuesday. I wanted one place to pick up where I left off.",
    decision:
      "I save highlights and reading progress in IndexedDB. Seven file formats share one library, and TextRank can still summarize a chapter when the AI service is offline.",
    lesson:
      "The smallest feature I’d miss most is reopening a book on the right page.",
    tags: ["Next.js", "TypeScript", "IndexedDB", "Zod"],
    alt: "An open book with pages curling into an infinity loop",
    hat: "glasses",
  },
  {
    id: "one-shot",
    name: "One Shot: Vector Recall",
    repo: "One-Shot",
    live: "https://bullet-weaver.ai.studio",
    kind: "3D puzzle game",
    lead: "You get one shot. The puzzle is figuring out how to bring it back.",
    decision:
      "We built the levels around a single looping path. A turn that looks perfect on the way out can leave you on the wrong side of a hill on the way back.",
    lesson: "The return trip gave us a second puzzle in the same space.",
    tags: ["Next.js", "React", "Three.js", "TypeScript"],
    alt: "A bright looping trail over an isometric puzzle landscape",
    hat: "visor",
  },
  {
    id: "riftbound",
    name: "Riftbound: Crownfall",
    repo: "Riftbound",
    live: "https://pushyanth02.github.io/Riftbound/",
    kind: "Action roguelike",
    lead: "A dead king keeps putting his crown back together. You have 22 chambers to get the pieces out of his keep.",
    decision:
      "I marked each portal with the reward waiting on the other side. You can look ahead and plan a route through the keep before committing to a room.",
    lesson: "A doorway can do the work of a menu.",
    tags: ["Phaser", "TypeScript", "React", "Next.js"],
    alt: "Three shards of a crown floating in a castle portal",
    hat: "crown",
  },
  {
    id: "jalsetu",
    name: "JalSetu",
    repo: "Jalsetu",
    live: "https://pushyanth02.github.io/Jalsetu/",
    kind: "Civic research prototype",
    lead: "A street in Delhi floods. Someone reports it. Who picks up the report, and how do they know the water is gone?",
    decision:
      "I built 12 connected views to follow a report from the map to agency routing and field verification. The demo uses synthetic data throughout.",
    lesson:
      "Putting a pin on a map was the easy part. Showing who owns the next step took more work.",
    recognition:
      "Semifinalist · SMART CITY 2030, BRICS student project competition",
    tags: ["MapLibre GL", "TypeScript", "React", "Next.js"],
    alt: "A folded city map with a river and a route between two pins",
    hat: "rain",
  },
  {
    id: "archmage",
    name: "Archmage",
    repo: "Archmage",
    live: "https://pushyanth02.github.io/Archmage/",
    kind: "3D roguelike",
    lead: "What happens when two spells collide? With 13 elements, I had 78 different answers to come up with.",
    decision:
      "I built a 50-wave game with seeded runs. A seed lets me replay the same sequence while tuning spell combinations, terrain and boss encounters.",
    lesson:
      "A bug is a lot easier to track down when I can get back to the exact same wave.",
    tags: ["Three.js", "React", "Web Audio API", "TypeScript"],
    alt: "A spellbook under a ring of elemental stars",
    hat: "wizard",
  },
  {
    id: "dungeoncore",
    name: "Dungeoncore Necromancer",
    repo: "Dungeoncore-Necromancer",
    live: "https://pushyanth02.github.io/Dungeoncore-Necromancer/",
    kind: "Serial fiction",
    lead: "I wrote a fantasy serial, then built a little corner of the web for reading it.",
    decision:
      "I grouped the story into arcs and added optional soundscapes. The reading controls stay out of the way once you settle into a chapter.",
    lesson: "Writing a long chapter gave me strong opinions about line length.",
    tags: ["Next.js", "TypeScript", "Web Audio API"],
    alt: "A little ghost reading by candlelight in a dungeon archway",
    hat: "ghost",
  },
] as const;

export type ProjectId = (typeof projects)[number]["id"];
export function projectLinks(project: (typeof projects)[number]) {
  return { source: profile.github + "/" + project.repo, live: project.live };
}

export type Achievement = {
  id: string;
  title: string;
  issuer: string;
  detail: string;
  project?: ProjectId;
  pdf?: string;
  preview?: string;
};
function documentFiles(file: string) {
  return {
    pdf: "/art/certs/" + file + ".pdf",
    preview: "/art/certs/" + file + ".webp",
  };
}
export const achievements: Achievement[] = [
  {
    id: "haven",
    title: "Best Overall Project",
    issuer: "Hack Club Haven",
    project: "one-shot",
    detail:
      "One Shot: Vector Recall · Team award with Nithin and Surya for creativity, gameplay, execution and presentation.",
  },
  {
    id: "cloud",
    title: "Cloud Computing",
    issuer: "NPTEL · IIT Kharagpur",
    detail:
      "Elite · 81% · July to October 2026. A 12-week course with online assignments and a proctored exam.",
  },
  {
    id: "github",
    title: "GitHub Foundations",
    issuer: "DataCamp",
    detail: "Nine-hour learning track completed on 4 September 2026.",
    ...documentFiles("github-foundations"),
  },
  {
    id: "analytics",
    title: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    detail: "Completed in February 2026.",
    ...documentFiles("cisco-data-analytics"),
  },
  {
    id: "security",
    title: "Introduction to Cyber Security",
    issuer: "Infosys Springboard",
    detail: "Course completion certificate.",
    ...documentFiles("infosys-cyber-security"),
  },
  {
    id: "c",
    title: "Computer Programming in C",
    issuer: "iamneo",
    detail: "Certificate of appreciation · January to May 2026.",
    ...documentFiles("c-certificate"),
  },
];
