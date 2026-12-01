# Ingot UI MCP server

Dashboard design systems for AI coding agents. Ingot UI gives Claude Code, Cursor, VS Code, Codex and any other
MCP client nine dashboard design systems: 2,700+ React + Tailwind CSS v4 components and charts checked against
their Figma originals, `--fu-*` design tokens, an icon set, and real Figma layers your agent can build in your file.

- Endpoint: `https://mcp.ingotui.com/mcp` (Streamable HTTP, hosted)
- Website and docs: https://ingotui.com/mcp
- Auth: MCP OAuth (your agent opens the browser, you press Approve) or an API key in `Authorization: Bearer fu_…`
- Free account: the Loopo system and the free components, 50 MCP calls a day. Pro or Lifetime: every system, no daily limit.

## Connect

**Claude Code**

```bash
claude mcp add --scope user --transport http ingot-ui https://mcp.ingotui.com/mcp
```

Then run `/mcp`, pick `ingot-ui` and choose Authenticate.

**Cursor** (`~/.cursor/mcp.json`), or use the one-click link on https://ingotui.com/mcp

```json
{ "mcpServers": { "ingot-ui": { "url": "https://mcp.ingotui.com/mcp" } } }
```

**VS Code** (`.vscode/mcp.json`)

```json
{ "servers": { "ingot-ui": { "type": "http", "url": "https://mcp.ingotui.com/mcp" } } }
```

**Codex**

```bash
codex mcp add ingot-ui --url https://mcp.ingotui.com/mcp
```

```bash
codex mcp login ingot-ui
```

**With an API key** (clients without MCP OAuth): create a key at https://ingotui.com/account and send it as a header.

```json
{ "mcpServers": { "ingot-ui": { "url": "https://mcp.ingotui.com/mcp", "headers": { "Authorization": "Bearer fu_YOUR_KEY" } } } }
```

## Tools

| Tool | What it does |
| --- | --- |
| `list_design_systems` | The systems with status, accent, font and tier |
| `get_design_system` | Foundations for one system: tokens CSS, rules, icon style |
| `get_tokens` | Tokens as CSS variables, a Tailwind v4 theme or JSON |
| `search_components` | Keyword search with category and tier filters |
| `get_component` | Metadata, dependencies and usage for one component |
| `get_component_code` | Every source file a component needs, dependencies included |
| `add_components` | A ready-to-write file set and the npm install command for several components |
| `init_project` | Tokens, globals.css lines and rules files (CLAUDE.md, AGENTS.md, .cursor/rules) that keep later sessions on the system |
| `scaffold_screen` | Turns a screen description into a page assembled from library components |
| `get_figma_design` | Builds a component or a whole dashboard template in your Figma file as editable layers, through the Figma MCP |
| `get_chart` | Picks the right chart for a question and returns it wired to your data shape |
| `search_icons` | Finds Ingot Icons by name and returns the JSX |
| `audit_ui` | Checks your UI code for hard-coded colours and off-system patterns |
| `get_usage` | Your plan and limits |
| `send_feedback` | Request a component or report a problem |

## Example prompts

- "Use Ingot UI to build a SaaS analytics dashboard page with KPI cards, a revenue chart and a transactions table."
- "Run init_project for this Next.js app, then add the Loopo sidebar and KPI cards."
- "Build the Loopo overview template in my Figma file with get_figma_design."

## Privacy

The server only reads the Ingot UI library. It cannot see your code, change your account or make payments.
Keys are stored as SHA-256 hashes. Privacy policy: https://ingotui.com/privacy

## Source

This folder is the server (Cloudflare Worker, TypeScript, `@modelcontextprotocol/sdk`). Registry metadata:
[`server.json`](./server.json). Directory listings: [`docs/MCP-DIRECTORIES.md`](../../docs/MCP-DIRECTORIES.md).
