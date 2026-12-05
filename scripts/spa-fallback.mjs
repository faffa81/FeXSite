// GitHub Pages serves static files only, so a deep link such as /changelog has
// no file to open. Serving a copy of the built index.html as 404.html lets the
// app boot and the router pick the right page. No redirect, no config.
import { copyFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));

await copyFile(join(dist, "index.html"), join(dist, "404.html"));
console.log("Wrote dist/404.html for client-side deep links.");
