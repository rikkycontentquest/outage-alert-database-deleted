import { chmodSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Database Deleted (we typed DELETE and meant DETAILS)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.txt");

const expected = Buffer.from(LINE + "\n", "utf8");
if (!readFileSync(target).equals(expected)) {
  process.stderr.write("entry.txt bytes differ from LINE + newline\n");
  process.exit(1);
}

writeFileSync(target, LINE + "\n", { mode: 0o644 });
chmodSync(target, 0o644);
process.stdout.write(LINE + "\n");
