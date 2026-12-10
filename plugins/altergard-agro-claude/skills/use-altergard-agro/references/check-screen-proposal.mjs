import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const SCREEN_PROPOSAL_CODES = [
  "root_missing",
  "kind_invalid",
  "name_missing",
  "name_duplicate",
  "image_missing",
  "interaction_as_button",
  "forbidden_style",
];

const KINDS = new Set(["frame", "text", "image", "shape", "button", "coin_counter"]);
const LAYOUTS = new Set(["free", "row", "column"]);
const FORBIDDEN_STYLE = /box-shadow\s*:|backdrop-filter\s*:|\bfilter\s*:|linear-gradient\s*\(|radial-gradient\s*\(/i;

function attributes(source) {
  const found = {};
  const pattern = /([:@\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  for (const match of source.matchAll(pattern)) found[match[1]] = match[2] ?? match[3] ?? "";
  return found;
}

function regions(html) {
  const tags = [];
  const pattern = /<([a-zA-Z][\w:-]*)([^>]*)>/g;
  for (const match of html.matchAll(pattern)) {
    if (match[1].startsWith("/") || match[0].startsWith("<!")) continue;
    const attrs = attributes(match[2]);
    const marked = Object.keys(attrs).some((name) => name.startsWith("data-viewer-") || name === "data-interaction-ref");
    if (marked) tags.push(attrs);
  }
  return tags;
}

export function checkScreenProposal(html, options = {}) {
  const fileExists = options.fileExists ?? (() => true);
  const codes = new Set();
  const text = typeof html === "string" ? html : "";
  if (FORBIDDEN_STYLE.test(text)) codes.add("forbidden_style");
  if (!text.includes("data-viewer-root")) codes.add("root_missing");

  const seen = new Set();
  for (const region of regions(text)) {
    const kind = region["data-viewer-kind"];
    const name = region["data-viewer-name"]?.trim() ?? "";
    if (!KINDS.has(kind) || (region["data-viewer-layout"] && !LAYOUTS.has(region["data-viewer-layout"]))) {
      codes.add("kind_invalid");
    }
    if (!name) codes.add("name_missing");
    else if (seen.has(name)) codes.add("name_duplicate");
    else seen.add(name);
    if (region["data-interaction-ref"] && kind === "button") codes.add("interaction_as_button");
    const image = region["data-viewer-image"];
    if (image !== undefined && (image === "" || image.includes("..") || path.isAbsolute(image) || !fileExists(image))) {
      codes.add("image_missing");
    }
  }

  return {
    accepted: codes.size === 0,
    codes: SCREEN_PROPOSAL_CODES.filter((code) => codes.has(code)),
  };
}

function runCli() {
  const folder = process.argv[2];
  if (!folder) {
    console.log(JSON.stringify({ accepted: false, codes: ["root_missing"] }));
    process.exitCode = 1;
    return;
  }
  const root = path.resolve(folder);
  const htmlPath = path.join(root, "index.html");
  const html = existsSync(htmlPath) ? readFileSync(htmlPath, "utf8") : "";
  const result = checkScreenProposal(html, {
    fileExists: (relative) => existsSync(path.join(root, relative)),
  });
  console.log(JSON.stringify(result));
  if (!result.accepted) process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) runCli();
