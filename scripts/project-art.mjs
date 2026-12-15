// Original 400 × 220 postcard illustrations. Render the same drawings with a
// second, low-resolution palette for the console's pixel-art cartridges.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const folder = "public/art/projects";
await mkdir(folder, { recursive: true });
for (const dev of [false, true]) {
  const [ink, paper, gold, red, green, sky, shade] = dev
    ? [
        "#090e19",
        "#c9ffdb",
        "#ffbf53",
        "#ff7260",
        "#65e596",
        "#17363e",
        "#226354",
      ]
    : [
        "#24201c",
        "#fff9e6",
        "#fabe43",
        "#f36c47",
        "#4c9267",
        "#f8dda2",
        "#eaae78",
      ];
  const path = (d, fill = "none", opts = "") =>
    `<path d="${d}" fill="${fill}" ${opts}/>`;
  const circle = (x, y, r, c, stroke = ink) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}"/>`;
  const group = (t, body) => `<g transform="${t}">${body}</g>`;
  const repeat = (n, draw) =>
    Array.from({ length: n }, (_, i) => draw(i)).join("");
  const star = (x, y, s, c = paper) =>
    group(
      `translate(${x} ${y}) scale(${s})`,
      path("M0 -13 Q2 -2 11 0 Q2 2 0 13 Q-2 2 -11 0 Q-2 -2 0 -13Z", c),
    );
  const orbit = (x, y, rx, ry, a, c = paper) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="${c}" fill="none" transform="rotate(${a} ${x} ${y})"/>`;
  const book = group(
    "translate(200 160) rotate(-4)",
    [-1, 1]
      .map((side) =>
        group(
          `scale(${side} 1)`,
          path("M0 -11 L96 -32 L110 20 L14 32 Q0 43 -7 30Z", red) +
            path("M0 -24 Q30 -50 88 -42 L104 8 Q43 7 0 24Z", paper) +
            path("M0 -24 Q28 -52 77 -51 L96 0 Q38 -4 0 24Z", paper) +
            repeat(4, (i) =>
              path(
                `M13 ${-22 + i * 9} Q35 ${-39 + i * 9} ${71 + i * 3} ${-39 + i * 9}`,
                "none",
                'stroke-width="1.6"',
              ),
            ),
        ),
      )
      .join("") + path("M25 12l4 32 8 -9 9 6 -8 -33Z", green),
  );
  const tower = (x, y) =>
    group(
      `translate(${x} ${y})`,
      path("M-22 130V0H-12V9H-4V0H4V9H12V0H22V130Z", shade) +
        path("M-23 20H22M-8 62V40Q0 24 8 40V62Z", ink) +
        path("M-5 60V42Q0 32 5 42V60Z", gold),
    );
  const hills =
    path(
      "M-20 146L64 67 128 136 210 102 273 125 366 60 420 135V240H-20Z",
      shade,
    ) + path("M-5 180L75 117 175 193 284 165 357 116 404 168V226H-5Z", green);
  const pin = (x, y, c) =>
    group(
      `translate(${x} ${y})`,
      circle(0, 0, 6, ink) +
        path("M0 0Q-43 -52 0 -56Q43 -52 0 0Z", c) +
        circle(0, -36, 8, paper),
    );
  const block = (x, y) =>
    group(
      `translate(${x} ${y})`,
      path("M-51 0V25L0 51L51 25V0Z", green) +
        path("M0 25V51L51 25V0Z", shade) +
        path("M-51 0L0 -25L51 0L0 25Z", paper) +
        path("M-34 3L0 -14L28 0", "none", 'stroke-dasharray="3 6"'),
    );
  const scenes = {
    lemniscate: [
      sky,
      circle(201, 108, 83, gold) +
        orbit(200, 110, 186, 52, -13) +
        group(
          "rotate(-10 200 81)",
          [ink, red, paper]
            .map((c, i) =>
              path(
                "M200 81C76 -53 70 211 200 81S324 215 200 81Z",
                "none",
                `stroke="${c}" stroke-width="${[23, 17, 2][i]}" ${i === 2 ? 'stroke-dasharray="4 6"' : ""}`,
              ),
            )
            .join(""),
        ) +
        book,
    ],
    "one-shot": [
      sky,
      circle(255, 93, 66, red) +
        hills +
        block(198, 147) +
        block(96, 112) +
        block(302, 96) +
        orbit(200, 88, 130, 47, -12, ink) +
        orbit(200, 85, 130, 47, -12, paper) +
        path(
          "M89 142Q251 -55 298 94",
          "none",
          `stroke="${ink}" stroke-dasharray="5 7"`,
        ) +
        circle(239, 31, 14, gold) +
        circle(235, 27, 4, paper, "none"),
    ],
    riftbound: [
      shade,
      circle(202, 115, 99, red) +
        hills +
        tower(83, 81) +
        tower(318, 63) +
        path("M120 220V110A80 80 0 0 1 280 110V220Z", gold) +
        path("M136 220V110A64 64 0 0 1 264 110V220Z", ink) +
        repeat(9, (i) =>
          group(`rotate(${i * 22.5} 200 110)`, path("M120 110h16")),
        ) +
        path(
          "M160 98L181 111L190 137L170 132Z M191 110L200 77L216 111L205 141Z M240 85L232 130L216 134L224 108Z M173 144L227 141L224 152H175Z",
          gold,
        ) +
        star(230, 70, 0.8) +
        star(179, 80, 0.55, red) +
        repeat(4, (i) =>
          path(
            `M${145 - i * 16} ${171 + i * 14}h${110 + i * 32}l12 14h-${134 + i * 32}Z`,
            shade,
          ),
        ),
    ],
    jalsetu: [
      dev ? sky : "#bdd8b2",
      group(
        "rotate(-7 200 110)",
        path(
          "M53 51L145 26L239 52L326 32L353 170L251 198L157 170L40 185Z",
          paper,
        ) +
          path(
            "M53 51L145 26L157 170L40 185ZM239 52L326 32L353 170L251 198Z",
            dev ? "#91c5a9" : "#efd69c",
          ) +
          repeat(6, (i) =>
            path(
              `M${78 + 44 * i} 53l${i * 6 - 16} 111 M65 ${68 + i * 17}l258 -12`,
              "none",
              'stroke-width="1.5" opacity=".28"',
            ),
          ) +
          path(
            "M186 39C142 102 267 115 196 181L218 187C285 117 165 94 208 44Z",
            "#64bec6",
          ) +
          path(
            "M102 137Q151 41 209 119T297 103",
            "none",
            'stroke-dasharray="4 7" stroke-width="4"',
          ) +
          pin(102, 137, red) +
          pin(297, 103, green),
      ),
    ],
    archmage: [
      dev ? sky : "#255044",
      circle(200, 109, 91, "none", gold) +
        circle(200, 109, 75, "none", gold) +
        repeat(12, (i) =>
          group(
            `rotate(${30 * i} 200 109)`,
            star(200, 27, 0.8, i % 2 ? red : gold),
          ),
        ) +
        path("M200 44L233 92L200 130L167 92Z", gold) +
        path("M200 44V130L233 92Z", red) +
        path("M167 92L200 80L233 92") +
        book,
    ],
    dungeoncore: [
      dev ? sky : "#624335",
      repeat(6, (i) =>
        path(
          `M0 ${i * 38}h400M${i % 2 ? 40 : 80} ${i * 38}v38M${i % 2 ? 360 : 320} ${i * 38}v38`,
        ),
      ) +
        path("M74 220V140A126 126 0 0 1 326 140V220Z", shade) +
        path("M97 220V140A103 103 0 0 1 303 140V220Z", ink) +
        circle(200, 116, 65, gold) +
        path(
          "M151 144Q134 53 199 58Q250 55 246 117L259 143L226 139L200 152L173 140Z",
          paper,
        ) +
        circle(177, 97, 5, ink) +
        circle(212, 97, 5, ink) +
        path("M189 105q5 6 10 0") +
        book +
        path("M73 185v-54h22v54Z", paper) +
        path("M84 132Q62 120 88 93Q81 108 95 112Q101 126 84 132Z", gold),
    ],
  };
  for (const [name, [bg, scene]] of Object.entries(scenes)) {
    const detail =
      star(49, 46, 1, gold) +
      star(339, 49, 0.65) +
      star(366, 164, 0.95, gold) +
      star(33, 148, 0.55) +
      star(315, 184, 0.45, red);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220" width="1200" height="660">
      <defs><pattern id="dot" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" opacity=".14" fill="${ink}"/></pattern></defs>
      <rect width="100%" height="100%" fill="${bg}"/><rect width="100%" height="100%" fill="url(#dot)"/>
      <g stroke="${ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${scene}${detail}</g></svg>`;
    await sharp(Buffer.from(svg))
      .resize(dev ? 160 : 960)
      .webp({ quality: 92 })
      .toFile(`${folder}/${name}${dev ? "-pixel" : ""}.webp`);
  }
}
