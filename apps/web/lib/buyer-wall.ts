import "server-only";
import { getEnv } from "./db";

/**
 * Lifetime buyers who chose to be shown on the site (migration 0027). Nobody appears unless they ticked the box
 * themselves; unticking deletes their row. The owner can hide a row in admin → Wall of love.
 */
export type BuyerFace = { userId: string; name: string; role: string | null; image: string | null; hidden: boolean; createdAt: number };

type Row = { userId: string; name: string; role: string | null; image: string | null; hidden: number; createdAt: number };
const toFace = (r: Row): BuyerFace => ({ ...r, hidden: !!r.hidden });

async function db() {
  return (await getEnv()).DB;
}

export async function getMine(userId: string): Promise<BuyerFace | null> {
  try {
    const r = await (await db()).prepare("SELECT * FROM buyer_wall WHERE userId = ?").bind(userId).first<Row>();
    return r ? toFace(r) : null;
  } catch {
    return null;
  }
}

export async function setMine(userId: string, on: boolean, info: { name: string; role: string | null; image: string | null }) {
  const d = await db();
  if (!on) return void (await d.prepare("DELETE FROM buyer_wall WHERE userId = ?").bind(userId).run());
  await d
    .prepare("INSERT INTO buyer_wall (userId, name, role, image, hidden, createdAt) VALUES (?, ?, ?, ?, 0, ?) ON CONFLICT(userId) DO UPDATE SET name = excluded.name, role = excluded.role, image = excluded.image")
    .bind(userId, info.name, info.role, info.image, Date.now())
    .run();
}

/** Shown on the site: opted in and not hidden by the owner, newest first. */
export async function publicBuyers(limit = 12): Promise<BuyerFace[]> {
  try {
    const { results } = await (await db()).prepare("SELECT * FROM buyer_wall WHERE hidden = 0 ORDER BY createdAt DESC LIMIT ?").bind(limit).all<Row>();
    return (results ?? []).map(toFace);
  } catch {
    return [];
  }
}

export async function allBuyers(): Promise<BuyerFace[]> {
  try {
    const { results } = await (await db()).prepare("SELECT * FROM buyer_wall ORDER BY createdAt DESC").all<Row>();
    return (results ?? []).map(toFace);
  } catch {
    return [];
  }
}

export async function setHidden(userId: string, hidden: boolean) {
  await (await db()).prepare("UPDATE buyer_wall SET hidden = ? WHERE userId = ?").bind(hidden ? 1 : 0, userId).run();
}

export async function removeBuyer(userId: string) {
  await (await db()).prepare("DELETE FROM buyer_wall WHERE userId = ?").bind(userId).run();
}
