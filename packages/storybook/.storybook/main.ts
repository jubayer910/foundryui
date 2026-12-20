import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../../..");
const SYSTEM = process.env.INGOT_SYSTEM ?? "loopo";

const config: StorybookConfig = {
  framework: { name: "@storybook/react-vite", options: {} },
  stories: [`../generated/${SYSTEM}/stories/**/*.stories.tsx`],
  addons: ["@storybook/addon-docs"],
  features: { sidebarOnboardingChecklist: false, menuOnboardingChecklist: false },
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  typescript: {
    reactDocgen: "react-docgen-typescript",
    // registry components live outside this package (apps/web/registry): let docgen read them
    reactDocgenTypescriptOptions: { include: [join(ROOT, "apps/web/registry/**/*.tsx")], shouldExtractLiteralValuesFromEnum: true, shouldRemoveUndefinedFromOptional: true, propFilter: (p) => !p.parent || !/node_modules/.test(p.parent.fileName) },
  },
  env: (c) => ({ ...c, INGOT_SYSTEM: SYSTEM }),
  viteFinal: async (vite) => {
    vite.plugins = [...(vite.plugins ?? []), tailwindcss()];
    vite.resolve = {
      ...vite.resolve,
      dedupe: ["react", "react-dom"],
      alias: {
        ...(vite.resolve?.alias as Record<string, string>),
        // registry components live in apps/web: make them use this package's single React copy
        react: join(HERE, "../node_modules/react"),
        "react-dom": join(HERE, "../node_modules/react-dom"),
        "@base-ui/react": join(ROOT, "apps/web/node_modules/@base-ui/react"),
      },
    };
    vite.server = { ...vite.server, fs: { ...vite.server?.fs, allow: [ROOT] } };
    return vite;
  },
};
export default config;
