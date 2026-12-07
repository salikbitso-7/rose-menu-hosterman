import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";

const hash = (value, encoding = "hex") => createHash("sha256").update(value).digest(encoding);
const testFiles = {
  small: ["rose-preview-d0734e1633dccb094cc74b3e.webp", "d0734e1633dccb094cc74b3e39bfa06b9d85a38e22815f6726f228803e0ae403", 300, 225],
  standard: ["rose-standard-f047cfadc3fd8e6b080d0f88.webp", "f047cfadc3fd8e6b080d0f8879c90507b44636f3d430779980b6bcc8f4959219", 720, 540],
  premium: ["rose-standard-6b5706d4ced889f5fc4ef4a8.webp", "6b5706d4ced889f5fc4ef4a86d945b3a2114ab3f58a527639b76c67a329635de", 1080, 810],
  full: ["cakes-cookie-full.webp", "d25d3d3d7efefd0f9729495e01b32310d0db0f5984babf27aed39d29614ec31c", 1448, 1086],
  sibling: ["rose-standard-a5c73ee19dd967c7d927e0a6.webp", "a5c73ee19dd967c7d927e0a619e4279e5b6f03863af1290996098ab6b2add5f2", 720, 540],
};

export async function buildDiagnostics(root, source) {
  const [template, client, main, versionFile] = await Promise.all([
    readFile(join(source, "template.html"), "utf8"), readFile(join(source, "client.js"), "utf8"),
    readFile(join(root, "index.html"), "utf8"), readFile(join(root, "release.json"), "utf8"),
  ]);
  const release = JSON.parse(versionFile).version;
  const menuScript = main.match(/<script\b[^>]+\bsrc="(\/assets\/menu-[A-Za-z0-9_-]+\.js)"/)?.[1];
  assert.match(release, /^\d+-[a-f0-9]{12}$/);
  assert(menuScript, "The main menu script is missing from the publication.");
  const photos = {};
  const coded = {};
  for (const [key, [file, sha256, width, height]] of Object.entries(testFiles)) {
    const path = `/assets/products/${file}`;
    const output = join(root, path.slice(1));
    let bytes = await readFile(output).catch(() => undefined);
    if (!bytes) bytes = await readFile(join(source, "fixtures", file));
    assert.equal(hash(bytes), sha256, `Diagnostic fixture changed: ${file}`);
    photos[key] = { path, sha256, width, height, bytes: bytes.length };
    coded[key] = bytes.toString("base64");
    if (key !== "sibling") {
      await mkdir(dirname(output), { recursive: true });
      await writeFile(output, bytes);
    }
  }
  const pack = JSON.stringify({ category: "cakes-pastries", images: { premium: coded.premium, sibling: coded.sibling } });
  assert(Buffer.byteLength(pack) < 280_000);
  const packHash = hash(pack);
  const packPath = `/assets/rose-diagnostic-pack-${packHash.slice(0, 24)}.json`;
  const nativePath = `${photos.premium.path}?rose-diagnostic=native-31`;
  const embedded = `data:image/webp;base64,${coded.premium}`;
  const probe = "ROSE diagnostics static probe 3.1\n";
  const proof = { version: release, photos, pack: { path: packPath, sha256: packHash, bytes: Buffer.byteLength(pack) }, nativePath,
    menuScript, probe };
  const build = `3.1-${hash(template + client + JSON.stringify(proof)).slice(0, 12)}`;
  const script = `const roseDiagnostic = ${JSON.stringify({ ...proof, build }).replaceAll("<", "\\u003c")};\n${client}`;
  const style = template.match(/<style>([\s\S]*?)<\/style>/)?.[1];
  // HTML parses inline text with LF newlines. Hash the same text the browser sees.
  const inline = (text) => text.replace(/\r\n?/g, "\n");
  assert(style && !/<\/script/i.test(script));
  const slots = { BUILD: build, SCRIPT_HASH: hash(inline(script), "base64"), STYLE_HASH: hash(inline(style), "base64"),
    EMBEDDED: embedded, NATIVE_URI: nativePath, SMALL_URI: photos.small.path, STANDARD_URI: photos.standard.path,
    PREMIUM_URI: photos.premium.path, FULL_URI: photos.full.path, SCRIPT: script };
  const html = inline(template.replace(/%%([A-Z_]+)%%/g, (_, key) => slots[key]));
  assert(Buffer.byteLength(html) < 240_000);
  await Promise.all([
    writeFile(join(root, "diagnostics.html"), html),
    writeFile(join(root, "diagnostics-probe.txt"), probe),
    writeFile(join(root, "assets", basename(packPath)), pack),
  ]);
  return { build, release, htmlBytes: Buffer.byteLength(html), packBytes: Buffer.byteLength(pack), packPath };
}
