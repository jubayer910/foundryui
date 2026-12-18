import { TEMPLATES } from "@/components/site/templates/data";
import { systems } from "@/lib/catalog";
import { Btn, Section } from "./ui";
import { CompleteScreensStage, type StageScreen } from "./complete-screens-stage";

/**
 * Home v4 · "Complete screens" (Figma s07): one tab per system over a grey stage that holds the selected system's
 * full dashboard template, rendered live from its React code (ScreenPreview), Montra first like the Figma frame.
 * The template list is resolved here on the server so the client only gets one small screen record per system.
 */
const ORDER: [system: string, screen: string][] = [
  ["loopo", "loopo-overview"],
  ["mailpulse", "mailpulse-analytics"],
  ["montra", "montra-dashboard"],
  ["veriq", "veriq-team-access"],
  ["vantage", "vantage-home"],
  ["axon", "axon-analytics"],
  ["auton", "auton-agents"],
  ["spendix", "spendix-team-spending"],
  ["abotix", "abotix-overview"],
  ["vigil", "vigil-overview"],
  ["hue", "hue-overview"],
  ["nuvio", "nuvio-campaigns"],
];

export function HomeCompleteScreens() {
  const screens: StageScreen[] = ORDER.flatMap(([sys, screen]) => {
    const t = TEMPLATES.find((x) => x.screen.slug === screen) ?? TEMPLATES.find((x) => x.system === sys);
    if (!t) return [];
    return [{ system: sys, name: systems.find((s) => s.slug === sys)?.name ?? t.systemName, title: t.title, href: "/components/" + t.slug, screen: t.screen }];
  });
  return (
    <Section id="home-screens" label="Complete screens (templates)" tone="soft" title={"Complete screens,\nnot just parts"} inner="lg:py-[84px]!">
      <CompleteScreensStage screens={screens} initial="montra" />
      <div className="mt-6 flex justify-center">
        <Btn href="/templates" kind="secondary">Browse templates</Btn>
      </div>
    </Section>
  );
}
