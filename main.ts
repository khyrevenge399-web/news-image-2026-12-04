import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outputDir = "/output";
const target = join(outputDir, "entry.png");

await mkdir(outputDir, { recursive: true });
await copyFile(source, target);
const sourceBytes = await readFile(source);
const targetBytes = await readFile(target);
const sourceHash = createHash("sha256").update(sourceBytes).digest("hex");
const targetHash = createHash("sha256").update(targetBytes).digest("hex");

if (sourceBytes.length !== targetBytes.length || sourceHash !== targetHash) {
  console.error(
    `Verification failed: source ${sourceBytes.length} bytes sha256 ${sourceHash} != target ${targetBytes.length} bytes sha256 ${targetHash}`,
  );
  process.exit(1);
}

console.log(`Wrote ${target} (${targetBytes.length} bytes, sha256 ${targetHash})`);
