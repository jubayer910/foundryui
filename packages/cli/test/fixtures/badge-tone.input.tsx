import { Badge, type BadgeProps } from "@/components/ingot/badge";
import { Badge as Pill } from "../ingot/badge";
import { Badge as OtherBadge } from "some-other-ui";

type Tone = BadgeProps["tone"];

export function Statuses({ tone }: { tone: Tone }) {
  const rest = { title: "x" };
  return (
    <div>
      <Badge tone="positive">Paid</Badge>
      <Badge tone={tone} {...rest}>Dynamic</Badge>
      <Pill tone="warning">Pending</Pill>
      <Badge>Draft</Badge>
      <OtherBadge tone="negative">Not ours</OtherBadge>
      <Badge tone="accent" variant="accent">Both</Badge>
    </div>
  );
}
