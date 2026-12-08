import { SITE_URL } from "@/lib/catalog";
import { CLIENTS, configText, mcpUrlFor } from "../connect-agent-config";
import { ClientLogo } from "../client-logo";
import { Btn, Section } from "./ui";
import { McpCommand, McpVideo } from "./mcp-live";

/**
 * Home v4 · "Your agent builds with the real system" (Figma s09): the owner's MCP film (31 s, silent, loops,
 * plays only while on screen), then a bar with the connect command, the supported clients and the setup button.
 * The command is the browser sign-in one from connect-agent-config (no key), the same text /mcp gives.
 */
const ORDER = ["claude", "cursor", "codex", "vscode"] as const;

export function HomeMcp() {
  const cmd = configText("claude", mcpUrlFor(SITE_URL), "").code;
  const clients = ORDER.map((id) => CLIENTS.find((c) => c.id === id)!).filter(Boolean);
  return (
    <Section id="home-mcp" label="MCP for AI agents" tone="soft" title="Your agent builds with the real system">
      <McpVideo />
      <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <McpCommand command={cmd} />
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
          <ul className="flex flex-wrap items-center gap-x-3.5 gap-y-2" aria-label="Works with">
            {clients.map((c) => (
              <li key={c.id} className="flex items-center gap-1.5 text-[13px] font-medium leading-[18px] text-ink-2">
                <ClientLogo id={c.id} size={16} />
                {c.name}
              </li>
            ))}
          </ul>
          <Btn href="/mcp" arrow={false} className="self-start sm:self-auto">Set up your agent</Btn>
        </div>
      </div>
    </Section>
  );
}
