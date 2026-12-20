/** Pro systems in the public Storybook: the static render ingotui.com already serves, never the source. */
export function ProPreview({ markup, slug }: { markup: string; slug: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div dangerouslySetInnerHTML={{ __html: markup }} />
      <a href={`https://ingotui.com/components/${slug}`} target="_blank" rel="noreferrer" style={{ font: "500 12px Geist, sans-serif", color: "#747474" }}>
        Pro component · get the React code on ingotui.com
      </a>
    </div>
  );
}
