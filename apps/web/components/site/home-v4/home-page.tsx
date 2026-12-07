import { HomeHeroV2 } from "../hero/home-hero-v2";
import { HomeTop } from "../hero/home-top";
import { ShowcaseBand } from "../home-hero";
import { FeatureRow } from "../feature-row";
import { HomeComponents } from "./components-preview";
import { HomeFree } from "./free";
import { HomeWall } from "./wall";
import { HomeCategories } from "./categories";
import { HomeCompleteScreens } from "./complete-screens";
import { HomeComparison } from "./comparison";
import { HomeMcp } from "./mcp";
import { HomePricing } from "./pricing";
import { HomeFaq } from "./faq";
import { HomeCommunity } from "./community";
import { HomeNewsletter } from "./newsletter";
import { HomeCta } from "./cta";
import { HomeFooter } from "./footer";

/**
 * Home page v4, in the owner's Figma order (file efvgIldqsQLd6AtXUFGUJd, page "Home v4 · Sidebar", frame 2060:7211):
 * hero, agent strip, components, MCP (owner, 2026-12-08: components second), wall of love, categories, free, complete screens, comparison, pricing, FAQ,
 * community, newsletter, final CTA, footer.
 */
export function HomePageV4() {
  return (
    <div className="-mb-24">
      <HomeTop>
        <HomeHeroV2 />
      </HomeTop>
      <div className="mt-5">
        <ShowcaseBand />
        <FeatureRow />
      </div>
      <HomeComponents />
      <HomeMcp />
      <HomeWall />
      <HomeCategories />
      <HomeFree />
      <HomeCompleteScreens />
      <HomeComparison />
      <HomePricing />
      <HomeFaq />
      <HomeCommunity />
      <HomeNewsletter />
      <HomeCta />
      <HomeFooter />
    </div>
  );
}
