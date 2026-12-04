# Ingot UI

**Dashboard design systems in Figma and React.** Website: [ingotui.com](https://ingotui.com)

Ingot UI is a library of nine dashboard design systems built from real product screens: analytics, email marketing, AI agents, security, finance and more. Each system ships Figma layers and React 19 + Tailwind CSS v4 components. Every generated component is checked against its Figma original before it is published.

- **Browse the library:** [ingotui.com/components](https://ingotui.com/components)
- **Design systems:** [ingotui.com/systems](https://ingotui.com/systems). [Loopo](https://ingotui.com/systems/loopo) is free in Figma and code.
- **For AI coding agents:** a hosted MCP server at `https://mcp.ingotui.com/mcp` for Claude Code, Cursor, VS Code and Codex. See [ingotui.com/mcp](https://ingotui.com/mcp) and [apps/mcp](apps/mcp).
- **CLI:** `npx ingotui add <component>`, also works with the shadcn CLI. See [packages/cli](packages/cli).
- **Guides:** [ingotui.com/blog](https://ingotui.com/blog)

## Quick start

```bash
npx ingotui init
npx ingotui add kpi-card
```

## What's in this repository

| Path | What it is |
|---|---|
| `apps/web` | The ingotui.com site (Next.js on Cloudflare Workers) |
| `apps/mcp` | The MCP server for AI coding agents |
| `packages/cli` | The `ingotui` command-line tool on npm |
| `packages/icons` | The icon set used by the components |

Made by [Maniruzzaman Jubayer](https://maniruzzamanjubayer.com), founder of Ingot UI.
