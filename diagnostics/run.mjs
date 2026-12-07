import assert from "node:assert/strict";
import { buildDiagnostics } from "./build.mjs";

const [root, source] = process.argv.slice(2);
assert(root && source, "Pass the publication directory and the diagnostics source directory.");
console.log(JSON.stringify(await buildDiagnostics(root, source)));
