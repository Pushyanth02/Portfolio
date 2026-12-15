// The signed-off PDF is the source. Keep the original public alias in sync.
import { copyFile } from "node:fs/promises";

await copyFile(
  new URL("../public/Pushyanth_Reddy_Resume.pdf", import.meta.url),
  new URL("../public/resume.pdf", import.meta.url)
);
