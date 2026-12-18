import { chmodSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Database Deleted (we typed DELETE and meant DETAILS)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.txt");

writeFileSync(target, LINE + "\n", { mode: 0o644 });
chmodSync(target, 0o644);

const written = readFileSync(target);
if (!written.equals(Buffer.from(LINE + "\n", "utf8"))) {
  process.stderr.write("entry.txt bytes differ from LINE + newline\n");
  process.exit(1);
}

process.stdout.write(LINE + "\n");
