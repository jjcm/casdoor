// Inline the entry stylesheet into index.html after the build, so first paint
// does not wait on a render-blocking CSS round trip. Runs as part of
// "postbuild", after mv.js. Lazy-loaded chunk stylesheets are not affected.
const fs = require("fs");
const path = require("path");

const buildDir = path.join(__dirname, "..", "build");
const indexPath = path.join(buildDir, "index.html");

let html = fs.readFileSync(indexPath, "utf8");
const linkRe = /<link href="([^"]*\/static\/css\/main\.[^"]+\.css)" rel="stylesheet">/;
const match = html.match(linkRe);
if (!match) {
  // eslint-disable-next-line no-console
  console.log("No entry stylesheet link found in index.html; nothing to inline.");
  process.exit(0);
}

const cssPath = path.join(buildDir, match[1].replace(/^\//, ""));
const css = fs.readFileSync(cssPath, "utf8");
html = html.replace(linkRe, `<style>${css}</style>`);
fs.writeFileSync(indexPath, html);
// eslint-disable-next-line no-console
console.log(`Inlined ${path.basename(cssPath)} (${css.length} bytes) into index.html.`);
