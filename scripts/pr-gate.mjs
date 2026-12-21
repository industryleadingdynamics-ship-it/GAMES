#!/usr/bin/env node
/**
 * Standalone Public-Repository PR Gate (Truck Lord Industries / Industry Leading Dynamics).
 * Zero dependencies (Node 22+). Safe for public repositories.
 *
 * Checks every tracked/staged file in a repository for:
 * 1. Seamless Parallax Scene Composer v1 math (integer travel loops, bounds, byte cap)
 * 2. Append-only parallax-prop-placements v1 schema validity
 * 3. Parallax Organizer 5000 format integrity
 * 4. Generic public-repo hygiene (blocks accidental secrets, private keys, local OS user paths,
 *    private CGNAT/tailnet addresses, and forbidden secret files like .env / *.pem)
 */
import fs from "node:fs";
import path from "node:path";

const IGNORE_DIRS = new Set([".git", "node_modules", "dist", "build", ".next", "coverage"]);
const VALID_AREAS = new Set(["mid-1", "mid-2", "mid-3", "front-1", "front-2", "front-3"]);
const MAX_COMPOSER_BYTES = 250_000;

const BLOCKED_FILENAMES = [/^\.env(\..+)?$/i, /\.pem$/i, /\.key$/i, /\.p12$/i, /^id_ed25519$/i, /^id_rsa$/i];

const GENERIC_HYGIENE_PATTERNS = [
  { id: "PRIVATE_KEY_BLOCK", re: /-----BEGIN\s+(RSA\s+|EC\s+|OPENSSH\s+)?PRIVATE\s+KEY-----/, msg: "Private cryptographic key detected." },
  { id: "GITHUB_TOKEN_LITERAL", re: /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/, msg: "GitHub token literal detected." },
  { id: "API_KEY_LITERAL", re: /\b(xai-[A-Za-z0-9_-]{20,}|AIza[0-9A-Za-z_-]{30,}|sk-[A-Za-z0-9]{20,})\b/, msg: "API key literal detected." },
  { id: "LOCAL_WINDOWS_USER_PATH", re: /[A-Za-z]:(?:\\+|\/)Users(?:\\+|\/)[^\\/\s"']+/i, msg: "Local Windows user path detected." },
  { id: "LOCAL_LINUX_HOME_PATH", re: /\/home\/[a-zA-Z0-9._-]+\//, msg: "Local Linux home path detected." },
  { id: "CGNAT_PRIVATE_IP", re: /\b100\.(6[4-9]|[7-9][0-9]|1[01][0-9]|12[0-7])\.\d{1,3}\.\d{1,3}\b/, msg: "Private CGNAT IP detected." },
  { id: "TAILNET_DOMAIN", re: /\b[a-z0-9-]+\.[a-z0-9-]+\.ts\.net\b/i, msg: "Private .ts.net hostname detected." }
];

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, results);
    else if (entry.isFile()) results.push(full);
  }
  return results;
}

function validateComposerScene(scene, relPath, errors) {
  const bytes = Buffer.byteLength(JSON.stringify(scene), "utf8");
  if (bytes > MAX_COMPOSER_BYTES) {
    errors.push(`${relPath}: exceeds Composer 250KB max (${bytes} bytes).`);
  }
  if (scene.version !== 1) errors.push(`${relPath}: expected version:1.`);
  if (typeof scene.length !== "number" || scene.length < 6 || scene.length > 120) {
    errors.push(`${relPath}: length must be 6–120 seconds.`);
  }
  if (!Array.isArray(scene.layers) || scene.layers.length > 240) {
    errors.push(`${relPath}: layers must be an array of at most 240 items.`);
    return;
  }
  scene.layers.forEach((l, i) => {
    if (!l || typeof l !== "object") {
      errors.push(`${relPath}: layer[${i}] must be an object.`);
      return;
    }
    if (l.visible && (l.repeat === "tile" || l.repeat === "wrap") && !Number.isInteger(l.travel)) {
      errors.push(
        `${relPath}: layer[${i}] (${l.name}) has non-integer travel (${l.travel}) on '${l.repeat}' layer, breaking seamless loop.`
      );
    }
    if (l.visible && l.repeat === "single" && l.travel !== 0) {
      errors.push(
        `${relPath}: layer[${i}] (${l.name}) has repeat:'single' with travel=${l.travel}, causing a loop-reset snap.`
      );
    }
    if (l.area != null && !VALID_AREAS.has(l.area)) {
      errors.push(`${relPath}: layer[${i}] has unknown area '${l.area}'.`);
    }
  });
}

function validatePropPlacements(packet, relPath, errors) {
  if (packet.version !== 1 || !Array.isArray(packet.placements) || packet.placements.length === 0) {
    errors.push(`${relPath}: invalid parallax-prop-placements v1 packet.`);
    return;
  }
  packet.placements.forEach((p, i) => {
    if (!VALID_AREAS.has(p?.area)) {
      errors.push(`${relPath}: placement[${i}] has invalid area '${p?.area}'.`);
    }
    if (typeof p?.at !== "number" || !Number.isFinite(p.at) || p.at < 0 || p.at >= 120) {
      errors.push(`${relPath}: placement[${i}] has invalid 'at' timestamp.`);
    }
  });
}

export function runPrGate(targetDir) {
  const root = path.resolve(targetDir);
  const files = walk(root);
  const errors = [];
  let scenesChecked = 0;

  for (const full of files) {
    const rel = path.relative(root, full).replace(/\\/g, "/");
    const base = path.basename(full);

    // Skip scanning this gate script's own regex definitions
    if (rel === "scripts/pr-gate.mjs") continue;

    if (BLOCKED_FILENAMES.some((re) => re.test(base))) {
      errors.push(`${rel}: forbidden secret/environment file in public repository.`);
      continue;
    }

    const stat = fs.statSync(full);
    if (stat.size > 2_000_000) continue; // skip large binary assets (GLB/PNG/WebP)

    const ext = path.extname(base).toLowerCase();
    const textExts = new Set([".js", ".mjs", ".cjs", ".ts", ".json", ".html", ".css", ".md", ".yml", ".yaml", ".txt"]);
    if (!textExts.has(ext)) continue;

    const text = fs.readFileSync(full, "utf8");
    const lines = text.split(/\r?\n/);

    for (const rule of GENERIC_HYGIENE_PATTERNS) {
      lines.forEach((line, idx) => {
        if (rule.re.test(line)) {
          errors.push(`${rel}:${idx + 1} [${rule.id}] ${rule.msg}`);
        }
      });
    }

    if (ext === ".json") {
      try {
        const parsed = JSON.parse(text);
        if (parsed?.format === "parallax-scene-composer") {
          scenesChecked++;
          validateComposerScene(parsed, rel, errors);
        } else if (parsed?.format === "parallax-prop-placements") {
          scenesChecked++;
          validatePropPlacements(parsed, rel, errors);
        } else if (parsed?.format === "parallax-organizer-5000") {
          scenesChecked++;
          if (parsed.tracks !== undefined && !Array.isArray(parsed.tracks)) {
            errors.push(`${rel}: parallax-organizer-5000 tracks must be an array.`);
          }
        }
      } catch (err) {
        errors.push(`${rel}: invalid JSON (${err.message}).`);
      }
    }
  }

  return {
    ok: errors.length === 0,
    filesChecked: files.length,
    scenesChecked,
    errors
  };
}

const isDirectRun = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/"));
if (isDirectRun) {
  const dir = process.argv[2] ?? ".";
  const res = runPrGate(dir);
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.ok ? 0 : 1);
}
