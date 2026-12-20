import type { Preview } from "@storybook/react-vite";
import { ArgTypes, Description, Primary, Stories, Subtitle, Title } from "@storybook/addon-docs/blocks";
import "../src/styles.css";

/** Every docs page: title, description, the story, then the component's real props (from its TypeScript types). */
function Page() {
  return (
    <>
      <Title />
      <Subtitle />
      <Description />
      <Primary />
      <ArgTypes />
      <Stories includePrimary={false} />
    </>
  );
}

const preview: Preview = {
  parameters: {
    docs: { page: Page },
    backgrounds: { options: { page: { name: "Page", value: "#f5f5f5" }, white: { name: "White", value: "#ffffff" } } },
    options: { storySort: { order: ["*", ["Kit", ["Foundations", "Primitives", "Overlays", "Charts", "Dashboard blocks", "Navigation"], "Templates", "*"]] } },
    controls: { expanded: true },
  },
  initialGlobals: { backgrounds: { value: "page" } },
};
export default preview;
