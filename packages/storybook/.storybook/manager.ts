import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";
import system from "../generated/system.json" with { type: "json" };

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: `Ingot UI · ${system.name}`,
    brandUrl: `https://ingotui.com/systems/${system.slug}`,
    brandTarget: "_blank",
    colorSecondary: system.accent,
    fontBase: '"Geist", ui-sans-serif, system-ui, sans-serif',
    fontCode: '"Geist Mono", ui-monospace, monospace',
    appBg: "#fafafa",
    appBorderColor: "#ececec",
    appBorderRadius: 10,
  }),
});
