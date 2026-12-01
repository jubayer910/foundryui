/**
 * JSX → Vue 3 SFC converter for Ingot's generated components (Figma → React → Vue).
 *
 * The generated React files are one exported function that returns static JSX with inline styles, plus
 * Ingot icons inlined through an `icon("<svg body>")` helper. This turns such a file into a
 * `<script setup lang="ts">` + `<template>` SFC that renders the same DOM:
 *   - static `style={{…}}` objects become plain `style="…"` strings (React's px rules applied);
 *   - SVG camelCase attributes become their real names (strokeWidth → stroke-width, viewBox stays);
 *   - `{a && <X/>}` → v-if, `{c ? <A/> : <B/>}` → v-if / v-else, `{list.map((x, i) => <X/>)}` → v-for;
 *   - `onClick={…}` → `@click="…"`; `dangerouslySetInnerHTML` → v-html.
 * Anything it can't express (hooks, several components, helper components) throws UnsupportedError,
 * so the caller can skip the file instead of shipping a wrong port.
 *
 * Usage (module): import { jsxToVue } from "./jsx-to-vue.mjs"; const { sfc, name } = jsxToVue(code);
 * CLI: node scripts/vue/jsx-to-vue.mjs <in.tsx|txt> [out.vue]
 */
import { parse } from "@babel/parser";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export class UnsupportedError extends Error {}

// CSS properties React leaves unitless (from react-dom's isUnitlessNumber).
const UNITLESS = new Set(
  "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth".split(" "),
);
// SVG attributes that keep their camelCase spelling in the DOM.
const SVG_CAMEL = new Set(
  "allowReorder attributeName attributeType autoReverse baseFrequency baseProfile calcMode clipPathUnits contentScriptType contentStyleType diffuseConstant edgeMode externalResourcesRequired filterRes filterUnits glyphRef gradientTransform gradientUnits kernelMatrix kernelUnitLength keyPoints keySplines keyTimes lengthAdjust limitingConeAngle markerHeight markerUnits markerWidth maskContentUnits maskUnits numOctaves pathLength patternContentUnits patternTransform patternUnits pointsAtX pointsAtY pointsAtZ preserveAlpha preserveAspectRatio primitiveUnits refX refY repeatCount repeatDur requiredExtensions requiredFeatures specularConstant specularExponent spreadMethod startOffset stdDeviation stitchTiles surfaceScale systemLanguage tableValues targetX targetY textLength viewBox viewTarget xChannelSelector yChannelSelector zoomAndPan".split(" "),
);
const RENAME = { className: "class", htmlFor: "for", xlinkHref: "xlink:href", xmlnsXlink: "xmlns:xlink", xmlSpace: "xml:space", tabIndex: "tabindex", readOnly: "readonly", autoComplete: "autocomplete", autoFocus: "autofocus", maxLength: "maxlength", colSpan: "colspan", rowSpan: "rowspan", crossOrigin: "crossorigin", spellCheck: "spellcheck", contentEditable: "contenteditable" };
const kebab = (s) => s.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase());
const cssName = (k) => (k.startsWith("--") ? k : /^(Webkit|Moz|ms)[A-Z]/.test(k) ? "-" + kebab(k).replace(/^-?/, "") : kebab(k));
const escText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const escAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function attrName(name, isComponent) {
  if (isComponent) return name;
  if (RENAME[name]) return RENAME[name];
  if (name.startsWith("aria") || name.startsWith("data")) return name.includes("-") ? name : kebab(name);
  if (SVG_CAMEL.has(name)) return name;
  return /[A-Z]/.test(name) ? kebab(name) : name;
}

/** Literal value of a static expression, or undefined when it isn't static. */
function staticValue(n) {
  if (!n) return undefined;
  if (n.type === "StringLiteral") return n.value;
  if (n.type === "NumericLiteral") return n.value;
  if (n.type === "BooleanLiteral") return n.value;
  if (n.type === "UnaryExpression" && n.operator === "-" && n.argument.type === "NumericLiteral") return -n.argument.value;
  if (n.type === "TemplateLiteral" && n.expressions.length === 0) return n.quasis[0].value.cooked;
  return undefined;
}

function staticStyle(obj) {
  const parts = [];
  for (const p of obj.properties) {
    if (p.type !== "ObjectProperty" || p.computed) return null;
    const key = p.key.type === "Identifier" ? p.key.name : p.key.type === "StringLiteral" ? p.key.value : null;
    const v = staticValue(p.value);
    if (key === null || v === undefined || v === null || typeof v === "boolean") return null;
    const val = typeof v === "number" && v !== 0 && !UNITLESS.has(key) && !key.startsWith("--") ? v + "px" : String(v);
    parts.push(cssName(key) + ":" + val);
  }
  return parts.join(";");
}

export function jsxToVue(code, { header } = {}) {
  const ast = parse(code, { sourceType: "module", plugins: ["typescript", "jsx"] });
  const src = (n) => code.slice(n.start, n.end);
  const script = [];
  let component = null;
  let usesIcon = false;

  for (const st of ast.program.body) {
    if (st.type === "ImportDeclaration") {
      if (st.source.value === "react") continue;
      throw new UnsupportedError("import from " + st.source.value);
    }
    if (st.type === "FunctionDeclaration" && st.id?.name === "icon") {
      usesIcon = true;
      continue;
    }
    if (st.type === "ExportNamedDeclaration" && st.declaration?.type === "FunctionDeclaration") {
      if (component) throw new UnsupportedError("more than one exported component");
      component = st.declaration;
      continue;
    }
    if (st.type === "ExportDefaultDeclaration") throw new UnsupportedError("default export");
    if (st.type === "VariableDeclaration") {
      if (/<[A-Za-z>]/.test(src(st)) && /=>\s*\(?\s*</.test(src(st))) throw new UnsupportedError("helper component " + (st.declarations[0].id.name ?? ""));
      script.push(src(st));
      continue;
    }
    if (st.type === "TSTypeAliasDeclaration" || st.type === "TSInterfaceDeclaration") {
      script.push(src(st));
      continue;
    }
    if (st.type === "FunctionDeclaration") throw new UnsupportedError("helper function " + st.id?.name);
    throw new UnsupportedError("top-level " + st.type);
  }
  if (!component) throw new UnsupportedError("no exported component");
  if (component.params.length) throw new UnsupportedError("component takes props");
  const body = component.body.body;
  if (body.length !== 1 || body[0].type !== "ReturnStatement") throw new UnsupportedError("component body has logic (hooks or variables)");
  let root = body[0].argument;
  while (root.type === "ParenthesizedExpression") root = root.expression;

  const out = [];
  const pad = (d) => "  ".repeat(d);

  /** Children → template strings (inline when any text is mixed in, one per line otherwise). */
  function children(nodes, depth) {
    const items = [];
    for (const c of nodes) {
      if (c.type === "JSXText") {
        // JSX whitespace rules: trim lines that contain a newline, join the rest with one space
        const lines = c.value.split(/\r?\n/);
        const kept = lines.map((l, i) => (i === 0 ? (lines.length > 1 ? l.trimEnd() : l) : i === lines.length - 1 ? l.trimStart() : l.trim())).filter((l) => l.length);
        const t = kept.join(" ");
        if (t) items.push({ text: true, s: textOut(t) });
        continue;
      }
      if (c.type === "JSXExpressionContainer") {
        const e = c.expression;
        if (e.type === "JSXEmptyExpression") continue;
        const sv = staticValue(e);
        if (typeof sv === "string") {
          if (sv) items.push({ text: true, s: textOut(sv) });
          continue;
        }
        if (typeof sv === "number") {
          items.push({ text: true, s: String(sv) });
          continue;
        }
        const el = exprToTemplate(e, depth);
        if (el) items.push({ text: false, s: el });
        else items.push({ text: true, s: "{{ " + src(e) + " }}" });
        continue;
      }
      items.push({ text: false, s: element(c, depth) });
    }
    return items;
  }

  // Plain text when Vue's whitespace condensing can't change it; otherwise an exact string interpolation.
  function textOut(t) {
    if (/\s{2,}|^\s|\s$|\{\{|\}\}|\t/.test(t)) return "{{ " + JSON.stringify(t) + " }}";
    return escText(t);
  }

  /** `cond && <X/>`, `c ? <A/> : <B/>`, `xs.map(x => <X/>)` → directive-carrying elements. */
  function exprToTemplate(e, depth) {
    while (e.type === "ParenthesizedExpression") e = e.expression;
    if (e.type === "LogicalExpression" && e.operator === "&&" && isJsx(e.right)) return element(unwrap(e.right), depth, { dir: 'v-if="' + escAttr(src(e.left)) + '"' });
    if (e.type === "ConditionalExpression" && isJsx(e.consequent) && (isJsx(e.alternate) || isNullish(e.alternate))) {
      const a = element(unwrap(e.consequent), depth, { dir: 'v-if="' + escAttr(src(e.test)) + '"' });
      if (isNullish(e.alternate)) return a;
      return a + "\n" + pad(depth) + element(unwrap(e.alternate), depth, { dir: "v-else" });
    }
    if (e.type === "CallExpression" && e.callee.type === "MemberExpression" && e.callee.property.name === "map") {
      const fn = e.arguments[0];
      if (fn?.type !== "ArrowFunctionExpression" || !isJsx(fn.body)) throw new UnsupportedError("map without a JSX arrow");
      const params = fn.params.map(src).join(", ");
      return element(unwrap(fn.body), depth, { dir: 'v-for="(' + escAttr(params) + ") in " + escAttr(src(e.callee.object)) + '"', loop: true });
    }
    if (isJsx(e)) return element(unwrap(e), depth);
    return null;
  }
  const unwrap = (e) => {
    while (e.type === "ParenthesizedExpression") e = e.expression;
    return e;
  };
  const isJsx = (e) => ["JSXElement", "JSXFragment"].includes(unwrap(e).type);
  const isNullish = (e) => e.type === "NullLiteral" || (e.type === "Identifier" && e.name === "undefined") || (e.type === "BooleanLiteral" && !e.value);

  function element(n, depth, extra = {}) {
    if (n.type === "JSXFragment") {
      const kids = children(n.children, depth + 1);
      return "<template" + (extra.dir ? " " + extra.dir : "") + ">" + joinKids(kids, depth) + "</template>";
    }
    const nameNode = n.openingElement.name;
    if (nameNode.type !== "JSXIdentifier") throw new UnsupportedError("namespaced or member tag " + src(nameNode));
    const tag = nameNode.name;
    const isComponent = /^[A-Z]/.test(tag);
    const attrs = [];
    if (extra.dir) attrs.push(extra.dir);
    let html = null;
    for (const a of n.openingElement.attributes) {
      if (a.type === "JSXSpreadAttribute") {
        attrs.push('v-bind="' + escAttr(src(a.argument)) + '"');
        continue;
      }
      const name = a.name.type === "JSXNamespacedName" ? a.name.namespace.name + ":" + a.name.name.name : a.name.name;
      if (name === "key") {
        if (extra.loop) attrs.push(':key="' + escAttr(src(a.value.expression ?? a.value)) + '"');
        continue;
      }
      if (a.value === null) {
        attrs.push(attrName(name, isComponent));
        continue;
      }
      if (a.value.type === "StringLiteral") {
        attrs.push(attrName(name, isComponent) + '="' + escAttr(a.value.value) + '"');
        continue;
      }
      const e = a.value.expression;
      if (name === "dangerouslySetInnerHTML") {
        const prop = e.type === "ObjectExpression" && e.properties.find((p) => p.key?.name === "__html");
        if (!prop) throw new UnsupportedError("dangerouslySetInnerHTML without __html");
        html = src(prop.value);
        continue;
      }
      if (/^on[A-Z]/.test(name)) {
        attrs.push("@" + name.slice(2, 3).toLowerCase() + name.slice(3) + '="' + escAttr(src(e)) + '"');
        continue;
      }
      if (name === "style" && e.type === "ObjectExpression") {
        const s = staticStyle(e);
        if (s !== null) {
          attrs.push('style="' + escAttr(s) + '"');
          continue;
        }
      }
      const sv = staticValue(e);
      if (typeof sv === "string" && !isComponent) {
        attrs.push(attrName(name, isComponent) + '="' + escAttr(sv) + '"');
        continue;
      }
      attrs.push(":" + attrName(name, isComponent) + '="' + escAttr(src(e)) + '"');
    }
    if (html !== null) attrs.push('v-html="' + escAttr(html) + '"');
    const open = "<" + tag + (attrs.length ? " " + attrs.join(" ") : "");
    const kids = html !== null ? [] : children(n.children, depth + 1);
    if (!kids.length) return open + " />";
    return open + ">" + joinKids(kids, depth) + "</" + tag + ">";
  }

  function joinKids(kids, depth) {
    if (kids.some((k) => k.text)) return kids.map((k) => k.s).join("");
    return kids.map((k) => "\n" + pad(depth + 1) + k.s).join("") + "\n" + pad(depth);
  }

  out.push(pad(1) + (exprToTemplate(root, 1) ?? element(root, 1)));
  const name = component.id.name;

  const lead = [];
  const firstComments = ast.comments.filter((c) => c.end <= (ast.program.body[0]?.start ?? 0) && c.type === "CommentLine").map((c) => "//" + c.value);
  for (const l of firstComments) lead.push(l.replace(/\bReact\b(?! code)/, "Vue").replace("Generated from the Figma original and checked against it.", "Vue port of the generated React component, checked against it side by side."));
  if (header) lead.unshift(header);
  const iconFn = usesIcon
    ? `
// Ingot Icons used here, inlined so this file needs no icon package.
function icon(body: string) {
  const C: FunctionalComponent<{ size?: number | string; strokeWidth?: number | string }> = ({ size = 24, strokeWidth = 1.5 }) =>
    h("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      "aria-hidden": "true",
      innerHTML: strokeWidth == 1.5 ? body : body.replace(/stroke-width="([\\d.]+)"/g, (_, w) => \`stroke-width="\${(Number(w) * Number(strokeWidth)) / 1.5}"\`),
    });
  C.props = ["size", "strokeWidth"];
  return C;
}`
    : "";
  const sfc =
    "<script setup lang=\"ts\">\n" +
    lead.join("\n") +
    (usesIcon ? '\nimport { h, type FunctionalComponent } from "vue";\n' : "\n") +
    iconFn +
    (script.length ? "\n" + script.join("\n") + "\n" : "\n") +
    `defineOptions({ name: "${name}" });\n` +
    "</script>\n\n<template>\n" +
    out.join("\n") +
    "\n</template>\n";
  return { sfc, name };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [, , input, output] = process.argv;
  if (!input) {
    console.error("usage: node scripts/vue/jsx-to-vue.mjs <in.tsx|txt> [out.vue]");
    process.exit(1);
  }
  const { sfc } = jsxToVue(readFileSync(input, "utf8"));
  if (output) writeFileSync(output, sfc);
  else process.stdout.write(sfc);
}
