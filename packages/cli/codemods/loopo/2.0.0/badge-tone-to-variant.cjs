/**
 * loopo 2.0.0 · Badge: prop `tone` → `variant` (Button already calls it `variant`).
 *
 *   <Badge tone="positive">Paid</Badge>          →  <Badge variant="positive">Paid</Badge>
 *   type T = BadgeProps["tone"]                  →  type T = BadgeProps["variant"]
 *
 * Only touches the Ingot Badge: a Badge imported from a path ending in /badge or containing "ingot",
 * under whatever local name it was imported as. Other libraries' Badge components are left alone.
 * Standard jscodeshift transform: `npx jscodeshift -t badge-tone-to-variant.cjs --parser=tsx src`.
 */
const FROM = "tone";
const TO = "variant";
const isIngotSource = (s) => /(^|\/)badge(\.tsx?)?$/.test(s) || /(^|[/@])ingot([/-]|$)/.test(s);

module.exports = function transform(file, api) {
  const j = api.jscodeshift;
  const root = j(file.source);
  const badges = new Set();
  const propsTypes = new Set();

  root.find(j.ImportDeclaration).forEach((p) => {
    if (!isIngotSource(String(p.node.source.value))) return;
    for (const s of p.node.specifiers ?? []) {
      if (s.type !== "ImportSpecifier") continue;
      if (s.imported.name === "Badge") badges.add(s.local.name);
      if (s.imported.name === "BadgeProps") propsTypes.add(s.local.name);
    }
  });
  if (!badges.size && !propsTypes.size) return undefined;

  let changed = 0;
  root.find(j.JSXOpeningElement).forEach((p) => {
    const n = p.node.name;
    if (n.type !== "JSXIdentifier" || !badges.has(n.name)) return;
    const attrs = p.node.attributes ?? [];
    const has = (name) => attrs.some((a) => a.type === "JSXAttribute" && a.name.name === name);
    for (const a of attrs) {
      if (a.type !== "JSXAttribute" || a.name.name !== FROM) continue;
      if (has(TO)) {
        api.report?.(`${file.path}:${p.node.loc?.start.line ?? "?"} <${n.name}> has both ${FROM} and ${TO}; left as is`);
        continue;
      }
      a.name.name = TO;
      changed++;
    }
  });

  // BadgeProps["tone"]
  root.find(j.TSIndexedAccessType).forEach((p) => {
    const obj = p.node.objectType, idx = p.node.indexType;
    if (obj.type === "TSTypeReference" && obj.typeName.type === "Identifier" && propsTypes.has(obj.typeName.name) && idx.type === "TSLiteralType" && idx.literal.value === FROM) {
      idx.literal.value = TO;
      changed++;
    }
  });

  return changed ? root.toSource({ quote: "double" }) : undefined;
};
module.exports.parser = "tsx";
