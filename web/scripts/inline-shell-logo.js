// Inline the boot-shell logo as a data URI so the largest contentful paint
// needs no extra request. The asset is aggressively quantized so the document
// only grows a few KB. Runs as part of "postbuild", after inline-css.js.
// The server still swaps the src for organizations with a custom logo.
const fs = require("fs");
const path = require("path");

const buildDir = path.join(__dirname, "..", "build");
const indexPath = path.join(buildDir, "index.html");

let html = fs.readFileSync(indexPath, "utf8");
const srcRe = /(id="casdoor-shell-logo" src=")([^"]*\/img\/casdoor-logo_500x108\.webp)(")/;
const match = html.match(srcRe);
if (!match) {
  // eslint-disable-next-line no-console
  console.log("No shell logo image found in index.html; nothing to inline.");
  process.exit(0);
}

const logoPath = path.join(buildDir, match[2].replace(/^\//, ""));
const dataUri = `data:image/webp;base64,${fs.readFileSync(logoPath).toString("base64")}`;
html = html.replace(srcRe, `$1${dataUri}$3`);
fs.writeFileSync(indexPath, html);
// eslint-disable-next-line no-console
console.log(`Inlined ${path.basename(logoPath)} (${dataUri.length} chars) into index.html.`);
