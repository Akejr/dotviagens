import { loadTemplate } from "./node_modules/@veroao/invoice/dist/cli/load.js";
import { render } from "./node_modules/@veroao/invoice/dist/render.js";
import { sampleDocument } from "./node_modules/@veroao/invoice/dist/core/sample.js";
import { writeFileSync } from "node:fs";
const r = await loadTemplate("templates/dot-viagens.tsx");
if (r.errors) { console.error(r.errors); process.exit(1); }
writeFileSync("dot-viagens.json", JSON.stringify(r.template, null, 2));
for (const dt of ["FR", "FT"]) { const o = await render(r.template, sampleDocument(dt)); writeFileSync(`preview-${dt}.pdf`, o.pdf); console.log(dt, o.warnings.length); }