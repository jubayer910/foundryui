import { Badge, type BadgeProps } from "@/components/ingot/badge";
import { Badge as Pill } from "../ingot/badge";
import { Badge as OtherBadge } from "some-other-ui";

type Tone = BadgeProps["variant"];

export function Statuses({ tone }: { tone: Tone }) {
  const rest = { title: "x" };
  return (
    <div>
      <Badge variant="positive">Paid</Badge>
      <Badge variant={tone} {...rest}>Dynamic</Badge>
      <Pill variant="warning">Pending</Pill>
      <Badge>Draft</Badge>
      <OtherBadge tone="negative">Not ours</OtherBadge>
      <Badge tone="accent" variant="accent">Both</Badge>
    </div>
  );
}
