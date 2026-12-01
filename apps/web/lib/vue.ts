import "server-only";
import data from "./vue.generated.json";
import paths from "./code-paths.generated.json";

/**
 * Vue versions (pilot). Built by scripts/vue/build-vue.mjs from registry-vue/ and the converted library code;
 * only components that matched their React original side by side (apps/vue-check) are listed.
 */
type VueFile = { path: string; target: string; content: string };
type VueItem = { files: VueFile[]; dependencies: string[]; registryDependencies: string[]; tier: string };
const REG = data.registry as Record<string, VueItem>;
const GEN = new Set(data.generated as string[]);

export const VUE_STACK: string = data.stack;
export type Framework = "react" | "vue";
export const isFramework = (f: unknown): f is Framework => f === "react" || f === "vue";

/** Does this component have a published Vue version? */
export const hasVue = (slug: string) => slug in REG || GEN.has(slug);
export const vueCount = () => Object.keys(REG).length + GEN.size;

/** Every Vue file a hand-built component needs, registry dependencies first (deduped). */
export function vueFiles(slug: string, seen = new Set<string>()): { path: string; content: string }[] {
  if (seen.has(slug)) return [];
  seen.add(slug);
  const it = REG[slug];
  if (!it) return [];
  return [...it.registryDependencies.flatMap((d) => vueFiles(d, seen)), ...it.files.map((f) => ({ path: f.target, content: f.content }))];
}
export const vueDependencies = (slug: string) => [...new Set([slug, ...(REG[slug]?.registryDependencies ?? [])].flatMap((s) => REG[s]?.dependencies ?? []))];

/** Unguessable URL of a generated component's Vue port. Server only; hand it out after the plan check. */
export function vueCodePath(slug: string): string | null {
  if (!GEN.has(slug)) return null;
  const token = (paths as Record<string, string>)["vue:" + slug];
  return token ? "/c/" + token + ".txt" : null;
}
