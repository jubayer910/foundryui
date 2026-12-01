"use client";
import { useState } from "react";
import { ClientLogo } from "./client-logo";
import { clientFromKeyName } from "./connect-agent-config";

type Agent = { id: string; name: string; createdAt: string; lastUsedAt: string | null };

/** Agents signed in with MCP OAuth (lib/oauth.ts). Revoke disconnects one and kills its tokens at once. */
export function ConnectedAgents({ initial }: { initial: Agent[] }) {
  const [agents, setAgents] = useState(initial);
  const [confirm, setConfirm] = useState<string | null>(null);

  async function revoke(id: string) {
    const r = await fetch("/api/oauth/agents?id=" + encodeURIComponent(id), { method: "DELETE" });
    setConfirm(null);
    if (r.ok) setAgents((a) => a.filter((x) => x.id !== id));
  }

  return (
    <div className="card mt-4 overflow-hidden">
      {agents.length === 0 && (
        <p className="p-5 text-center text-[13px] text-mute">No agents yet. Add the MCP server in Claude Code, Cursor or VS Code without a key and approve it in the browser.</p>
      )}
      {agents.map((a) => {
        const client = clientFromKeyName(a.name);
        return (
          <div key={a.id} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-hair px-4 py-3 text-[13px] last:border-0">
            <div className="w-full min-w-0 sm:w-auto sm:flex-1">
              <p className="flex items-center gap-1.5 font-medium">{client && <ClientLogo id={client} size={14} />}{a.name}</p>
              <p className="text-[12px] text-mute">Approved {new Date(a.createdAt).toLocaleDateString()} · Signed in with the browser</p>
            </div>
            <p className="mr-auto text-[12px] text-mute sm:mr-0">{a.lastUsedAt ? "Used " + new Date(a.lastUsedAt).toLocaleDateString() : "Never used"}</p>
            {confirm === a.id ? (
              <span className="flex items-center gap-1.5">
                <button onClick={() => revoke(a.id)} className="pill !bg-[#c4321b] !text-white" aria-label={"Confirm revoke " + a.name}>
                  Revoke now
                </button>
                <button onClick={() => setConfirm(null)} className="pill !bg-transparent hover:!bg-chip">
                  Keep
                </button>
              </span>
            ) : (
              <button onClick={() => setConfirm(a.id)} className="pill !bg-transparent text-[#c4321b] hover:!bg-chip" aria-label={"Revoke " + a.name}>
                Revoke
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
