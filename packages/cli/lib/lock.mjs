import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * ingot.json in the project root: which component, from which system and version, with the hash
 * of the files as we wrote them. `diff` and `update` compare against it; a different local hash
 * means you edited the file.
 */
export async function readLock(root) {
  try {
    return JSON.parse(await readFile(join(root, "ingot.json"), "utf8"));
  } catch {
    return { $schema: "https://ingotui.com/schema/ingot.json", components: {} };
  }
}
export async function writeLock(root, lock) {
  const sorted = Object.fromEntries(Object.entries(lock.components).sort(([a], [b]) => (a < b ? -1 : 1)));
  await writeFile(join(root, "ingot.json"), JSON.stringify({ ...lock, components: sorted }, null, 2) + "\n");
}
