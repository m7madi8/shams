import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

function exportPng(svgPath, outPath, width) {
  const svg = readFileSync(svgPath);
  const resvg = new Resvg(svg, { fitTo: { mode: "width", value: width } });
  writeFileSync(outPath, resvg.render().asPng());
}

exportPng("og-cover.svg", "og-cover.png", 1200);
exportPng("favicon.svg", "apple-touch-icon.png", 180);
exportPng("favicon.svg", "icon-192.png", 192);
exportPng("favicon.svg", "favicon.png", 32);
console.log("Brand PNGs updated.");