/**
 * ?f=react|vue&slug=<slug>&kind=registry|gen
 * registry: the hand-built Loopo demo (apps/web/registry/demos.tsx vs src/VueDemos.vue)
 * gen:      a generated library component (.gen/react/<slug>.tsx vs .gen/vue/<slug>.vue, made by scripts/compare.mjs)
 */
import "./style.css";

const q = new URLSearchParams(location.search);
const f = q.get("f") ?? "vue";
const slug = q.get("slug") ?? "button";
const kind = q.get("kind") ?? "registry";
const app = document.getElementById("app")!;
app.innerHTML = '<div id="stage" class="' + kind + '"></div>';
const stage = document.getElementById("stage")!;

const genReact = import.meta.glob("../.gen/react/*.tsx");
const genVue = import.meta.glob("../.gen/vue/*.vue");

async function main() {
  if (f === "react") {
    const { createElement } = await import("react");
    const { createRoot } = await import("react-dom/client");
    let node;
    if (kind === "gen") {
      const mod = (await genReact["../.gen/react/" + slug + ".tsx"]()) as Record<string, unknown>;
      node = createElement(Object.values(mod).find((v) => typeof v === "function") as () => null);
    } else {
      const { DEMOS } = await import("@web/registry/demos");
      node = DEMOS[slug].node();
    }
    createRoot(stage).render(node);
  } else {
    const { createApp, h } = await import("vue");
    if (kind === "gen") {
      const mod = (await genVue["../.gen/vue/" + slug + ".vue"]()) as { default: object };
      createApp(mod.default).mount(stage);
    } else {
      const VueDemos = (await import("./VueDemos.vue")).default;
      createApp({ render: () => h(VueDemos, { slug }) }).mount(stage);
    }
  }
  await document.fonts.ready;
  setTimeout(() => document.body.setAttribute("data-ready", "1"), 150);
}
main().catch((e) => {
  stage.textContent = "ERROR " + e.message;
  document.body.setAttribute("data-ready", "1");
  console.error(e);
});
