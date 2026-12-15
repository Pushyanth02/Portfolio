import { profile, projects, projectLinks } from "@/lib/portfolio";
import { skills } from "@/lib/tech";

const entries = [
  {
    id: "lemniscate",
    dates: "Apr. 2024 – Oct. 2026",
    stack: "Next.js, TypeScript, IndexedDB, Zod, Web APIs",
    bullets: [
      "Built a local-first reading platform that parses 7 document formats (PDF, EPUB, DOCX, PPTX, Markdown, HTML, TXT) into one library, persisting highlights and reading progress locally in IndexedDB",
      "Delivered AI study and writing companions grounded in retrieved passages by combining token streaming, BM25 retrieval, and Zod schema validation to keep model outputs well-formed",
      "Kept summarization available without an AI service by implementing offline TextRank, and added grounded question-and-answer (Q&A) features",
    ],
  },
  {
    id: "jalsetu",
    dates: "Sep. 2026 – Oct. 2026",
    stack: "Next.js, TypeScript, React, MapLibre GL",
    bullets: [
      "Developed a 12-view waterlogging-intelligence research prototype that traces the full response workflow, from citizen reports and rule-based classification to risk scoring, agency routing, and field verification",
      "Visualized waterlogging risk with interactive MapLibre GL maps and analytics views over clearly labelled synthetic demo data, keeping the prototype transparent about what is simulated",
      "Earned Semi-finalist recognition at the III International Student and Young Scientist Project Competition, “SMART CITY 2030: Managing Sustainable Urban Development in BRICS Countries”",
    ],
  },
  {
    id: "archmage",
    dates: "Jan. 2026 – Oct. 2026",
    stack: "Next.js, React, TypeScript, Three.js, Web Audio API",
    bullets: [
      "Created a browser-based 3D roguelike in Three.js and React with 50 waves across 5 acts, 5 tyrants, and 10 terrains, plus endless progression for replay value",
      "Implemented deterministic seeded runs and a spell system of 13 elemental spells, 78 resonances, and 22 evolutions, making every run reproducible yet varied",
      "Shipped keyboard, touch, and gamepad controls and synthesized Web Audio API sound, so the fully client-side game runs across devices without a backend",
    ],
  },
];

const certificates = [
  [
    "GitHub Foundations | DataCamp",
    "Sep. 2026",
    "https://www.datacamp.com/completed/statement-of-accomplishment/track/46ca18cf5d70f8bff086d9d417a9705487d6fc79?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
  ],
  [
    "Data Analytics Essentials | Cisco",
    "Feb. 2026",
    "https://drive.google.com/file/d/1nyhTj7i8VzTbbph5J_p0PflpjkRbPrhv/view?usp=sharing",
  ],
  [
    "Computer Programming in C | iamneo",
    "Jan. 2026 – May 2026",
    "https://lpucolab438.examly.io/certificate/U2FsdGVkX1%2B8d4%2BjriqDMgVHb6ouFrY4FD7THQQRIus%3D",
  ],
];

// The clean view mirrors the supplied one-page PDF, including its project selection.
export function ResumeDocument() {
  return (
    <article className="clean-doc" data-allow-copy>
      <header className="cd-head">
        <h2>{profile.name.toUpperCase()}</h2>
        <div className="cd-contacts">
          <a href="tel:+916363121593">+91-6363121593</a>
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <a href={profile.github}>github.com/Pushyanth02</a>
          <a href={profile.site}>Portfolio</a>
        </div>
      </header>
      <section className="cd-section">
        <h4>Education</h4>
        <div className="cd-item">
          <div className="cd-item-head">
            <h5>Lovely Professional University</h5>Phagwara, Punjab
          </div>
          Bachelor of Technology (B.Tech) in Computer Science and Engineering ·
          CGPA: 7.98
          <p className="cd-date">Aug. 2025 – May 2029</p>
        </div>
        <div className="cd-item">
          <div className="cd-item-head">
            <h5>Christ Academy Junior College</h5>Bangalore, Karnataka
          </div>
          Pre-University Course (12th Grade), Science and Mathematics ·
          Percentage: 86.0%
          <p className="cd-date">May 2023 – Mar. 2025</p>
        </div>
      </section>
      <section className="cd-section">
        <h4>Experience</h4>
        <div className="cd-item">
          <div className="cd-item-head">
            <h5>Student Partner</h5>
            <span className="cd-date">Oct. 2026 – Present</span>
          </div>
          Internshala · Remote, India
          <ul>
            <li>
              Promote Internshala internship and training programs to student
              peers through campus outreach, peer engagement, and digital
              communication, widening awareness of career-development
              opportunities
            </li>
            <li>
              Help peers discover relevant internships by sharing platform
              resources and application information
            </li>
          </ul>
        </div>
        <div className="cd-item">
          <div className="cd-item-head">
            <h5>Web Development Intern</h5>
            <span className="cd-date">Oct. 2026</span>
          </div>
          InAmigos Foundation
          <ul>
            <li>
              Built responsive web interfaces with HTML, CSS, and JavaScript,
              refining page layouts and interactive UI elements so pages work
              across devices and screen sizes
            </li>
            <li>
              Improved usability, performance, and accessibility across screen
              sizes by troubleshooting front-end issues
            </li>
          </ul>
        </div>
      </section>
      <section className="cd-section">
        <h4>Projects</h4>
        {entries.map((e) => {
          const p = projects.find((p) => p.id === e.id)!;
          const links = projectLinks(p);
          return (
            <div className="cd-item" key={e.id}>
              <div className="cd-item-head">
                <h5>{p.name}</h5>
                <span className="cd-date">{e.dates}</span>
              </div>
              {e.stack} | <a href={links.source}>GitHub</a> |{" "}
              <a href={links.live}>Live</a>
              <ul>
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>
      <section className="cd-section">
        <h4>Certifications</h4>
        {certificates.map(([name, date, href]) => (
          <div className="cd-item" key={name}>
            {name} | <a href={href}>Certificate</a>{" "}
            <span className="cd-date">{date}</span>
          </div>
        ))}
      </section>
      <section className="cd-section cd-skills">
        <h4>Technical skills</h4>
        {Object.entries(skills).map(([label, items]) => (
          <p className="cd-row" key={label}>
            <b>{label}</b> {items.join(", ")}
          </p>
        ))}
      </section>
    </article>
  );
}
