# Ingot UI MCP: directory listings

How to list the Ingot UI MCP server in each directory, with the text to paste. Checked on 2026-12-01.
**Nothing here has been submitted yet.** The owner submits each listing, or tells Claude "yes" for that one directory.

## Before any submission

- [ ] **MCP OAuth is live in production.** On 2026-12-01 `https://mcp.ingotui.com/.well-known/oauth-protected-resource/mcp` still returned 404. `server.json` below marks the API key as optional, so publish only after OAuth is deployed. Glama's health check and the awesome-remote CI also need `initialize` to work.
- [ ] The repo is public (it is: github.com/jubayer910/foundryui). Listings point to `apps/mcp`, which has its own README.
- [ ] A test account for directory health checks: a free Ingot UI account plus one API key named "Glama check". Revoke it in Account if it is ever misused.

Recommended order: **1 Official Registry → 2 Glama (syncs from the registry) → 3 awesome-remote-mcp-servers (needs the Glama badge) → 4 mcp.so → 5 Cursor**. PulseMCP and Smithery are closed right now (see below).

## Shared text

| Field | Text |
| --- | --- |
| Name | Ingot UI |
| Endpoint | `https://mcp.ingotui.com/mcp` (Streamable HTTP) |
| Website | https://ingotui.com/mcp |
| Repository | https://github.com/jubayer910/foundryui/tree/main/apps/mcp |
| Short (≤100) | Dashboard design systems for AI agents: React + Tailwind components, Figma layers, tokens. |
| One line (≤120, for awesome) | Dashboard design systems for AI agents: 2,700+ React + Tailwind v4 components, tokens and Figma layers. |
| Auth | MCP OAuth (browser sign-in) or `Authorization: Bearer fu_…` API key. Free account works. |
| Category | Design / UI components / Developer tools |
| Tags | design-system, ui-components, react, tailwind, figma, dashboard, shadcn, frontend |
| Support | https://ingotui.com/support |
| Privacy | https://ingotui.com/privacy |

**Long description**

> Ingot UI gives AI coding agents nine dashboard design systems: 2,700+ React + Tailwind CSS v4 components and charts checked against their Figma originals, `--fu-*` design tokens, an icon set and real Figma layers. Your agent searches components, adds them with every file and dependency, scaffolds whole screens, writes rules files (CLAUDE.md, AGENTS.md, .cursor/rules) that keep later sessions on the system, audits UI code for off-system colours, and can build components and templates in your Figma file through the Figma MCP. Free account: the Loopo system and the free components, 50 calls a day. Pro or Lifetime: every system, no limit.

**Tools (15):** list_design_systems, get_design_system, get_tokens, search_components, get_component, get_component_code, add_components, init_project, scaffold_screen, get_figma_design, get_chart, search_icons, audit_ui, get_usage, send_feedback. Full table: `apps/mcp/README.md`.

---

## 1. Official MCP Registry

The entry is not published yet (`/v0/servers/com.ingotui%2Fingot-ui` returned 404 on 2026-12-01). Domain proof is already live at `https://ingotui.com/.well-known/mcp-registry-auth`.

File: `apps/mcp/server.json` (schema 2025-12-11, version 1.0.0, API-key header optional, repository set).

- [ ] Install: `brew install mcp-publisher`
- [ ] Log in with the private key that matches the public key in `mcp-registry-auth` (kept outside the repo):
  ```bash
  cd ~/Documents/FoundryUI/apps/mcp && MCP_PRIVATE_KEY=<hex private key> mcp-publisher login http --domain ingotui.com
  ```
- [ ] Publish:
  ```bash
  cd ~/Documents/FoundryUI/apps/mcp && mcp-publisher publish
  ```
- [ ] Check: https://registry.modelcontextprotocol.io/v0/servers?search=com.ingotui
- Every later change needs a new `version` (published versions can't be edited). For text-only edits use e.g. `1.0.1`.

## 2. Glama (connector)

Glama reads published Streamable HTTP servers from the Official Registry every hour, so step 1 usually lists it here with no form.

- [ ] Find it at https://glama.ai/mcp/connectors (search "Ingot UI"). If it isn't there a day after step 1, use **Add Server → Hosted endpoint** with Name, the short description and the endpoint URL.
- [ ] **Claim it** (needed for the "verified" ranking). In the claim panel, copy the token, then either:
  - add a DNS TXT record at `_glama-claim.ingotui.com`, or
  - serve `https://ingotui.com/.well-known/glama.json` with:
    ```json
    { "$schema": "https://glama.ai/mcp/schemas/connector.json", "claim": "glama_claim_<token from the panel>" }
    ```
    (Ask Claude to add it to `apps/web/public/.well-known/` once you have the token. It needs a deploy.)
- [ ] Admin → Test Profile: add the "Glama check" API key as `Authorization: Bearer fu_…` so the hourly health check passes.
- [ ] Add a thumbnail (the logo at https://ingotui.com/logo.png), support link and publisher info.
- Repo route (optional): `glama.json` at the repo root names `jubayer910` as maintainer, if you also add the GitHub repo.

## 3. awesome-remote-mcp-servers

The main awesome-mcp-servers list says remote-only servers belong in **punkpeye/awesome-remote-mcp-servers**. Needs the Glama connector badge first (its CI checks the badge and an `initialize` handshake).

- [ ] Star https://github.com/punkpeye/awesome-remote-mcp-servers (their rule).
- [ ] Fork, then add under **🎨 Art & Design**, in alphabetical order (case ignored). Replace `NS/NAME` with the path of the Glama connector page:
  ```markdown
  - [Ingot UI](https://ingotui.com) `https://mcp.ingotui.com/mcp`
    [![Ingot UI MCP connector](https://glama.ai/mcp/connectors/NS/NAME/badges/score.svg)](https://glama.ai/mcp/connectors/NS/NAME)
    🔐 🔑 - Dashboard design systems for AI agents: 2,700+ React + Tailwind v4 components, tokens and Figma layers.
  ```
  (🔐 = OAuth, 🔑 = API key. If their CI accepts only one marker, keep 🔐.)
- [ ] PR title: `Add Ingot UI`. Body: one line on what it does + the endpoint.

## 4. mcp.so

- [ ] Go to https://mcp.so/submit, choose **Remote Server**.
- [ ] Repository URL: `https://github.com/jubayer910/foundryui/tree/main/apps/mcp` · Name: `Ingot UI` · then the endpoint, short and long description, tags from the table above.
- Free submissions are reviewed. There is a paid $39 "submit automatically" option: not needed.

## 5. Cursor directory

cursor.directory moved to plugin submissions (github.com/cursor/community-plugins). It reads a `.mcp.json` from the **root** of a GitHub repo. Our server lives in a monorepo, so two options:

- **A (simple):** submit only through the directory's MCP form if it still exists at https://cursor.directory/mcp ("Submit"), with Name, the short description, the website and this install link.
- **B:** a tiny public repo `jubayer910/ingot-ui-mcp` with just this `.mcp.json` and the README, submitted at the plugin form. Ask Claude to make it if you want this route.

```json
{ "mcpServers": { "ingot-ui": { "url": "https://mcp.ingotui.com/mcp" } } }
```

One-click install link (also on https://ingotui.com/mcp):

```
cursor://anysphere.cursor-deeplink/mcp/install?name=ingot-ui&config=eyJ1cmwiOiJodHRwczovL21jcC5pbmdvdHVpLmNvbS9tY3AifQ%3D%3D
```

## 6. PulseMCP: closed for now

https://www.pulsemcp.com/submit says submissions are paused. They say they will pick up Official Registry entries automatically when they reopen, so step 1 covers this. Re-check the page monthly.

## 7. Smithery: closed for now

Smithery joined Arcade. Its publish flow, CLI and docs are gone (the docs return 404) and it keeps only a curated, verified list. The only way in is to email the address on https://smithery.ai/future and ask to be added, with the endpoint and the short description. Optional later: serve an MCP Server Card (SEP-2127) at `https://mcp.ingotui.com/mcp/server-card` so registries can read our metadata without signing in. That is a change to `apps/mcp`, after the OAuth work lands.

---

## Status

| Directory | Files in repo | Submitted |
| --- | --- | --- |
| Official MCP Registry | `apps/mcp/server.json` | No |
| Glama | `glama.json`, claim file after token | No |
| awesome-remote-mcp-servers | entry text above | No |
| mcp.so | text above | No |
| Cursor | `.mcp.json` text + deeplink above | No |
| PulseMCP | via the registry | Closed |
| Smithery | email only | Closed |
