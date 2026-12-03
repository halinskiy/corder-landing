/**
 * Plan changes for an account that already pays. The Worker finds the
 * account's live Paddle subscription itself; the page only asks what
 * picking a plan would mean and, for Pro to Max, confirms the in-place
 * switch with the prorated charge.
 */
import { CORDER_API } from "@/lib/corder-api";
import { getSupabase } from "@/lib/supabase";
import type { PaddleTier } from "@/lib/paddle";

export type PlanDecision =
  | { mode: "new" }
  | { mode: "current"; tier: PaddleTier }
  | { mode: "manage"; tier: PaddleTier | null }
  | {
      mode: "upgrade";
      interval: "month" | "year";
      currency: string;
      /** Lowest currency unit (cents), as Paddle reports it. */
      amount_now: string;
      next_amount: string | null;
      next_billed_at: string | null;
    };

async function bearer(): Promise<string | null> {
  const { data } = await getSupabase().auth.getSession();
  return data.session?.access_token ?? null;
}

/** Throws when the Worker can not answer; the caller decides what is safe. */
export async function previewPlanChange(tier: PaddleTier): Promise<PlanDecision> {
  const jwt = await bearer();
  if (!jwt) throw new Error("no session");
  const r = await fetch(
    `${CORDER_API}/me/change-plan/preview?tier=${encodeURIComponent(tier)}`,
    { headers: { Authorization: `Bearer ${jwt}` } },
  );
  if (!r.ok) throw new Error(`preview ${r.status}`);
  const j = (await r.json()) as { ok?: boolean } & PlanDecision;
  if (!j.ok) throw new Error("preview refused");
  return j;
}

export type ChangeResult =
  | { ok: true }
  | { ok: false; reason: "payment_failed" | "change_failed" };

export async function confirmUpgradeToMax(): Promise<ChangeResult> {
  try {
    const jwt = await bearer();
    if (!jwt) return { ok: false, reason: "change_failed" };
    const r = await fetch(`${CORDER_API}/me/change-plan`, {
      method: "POST",
      headers: { Authorization: `Bearer ${jwt}`, "Content-Type": "application/json" },
      body: JSON.stringify({ tier: "max" }),
    });
    const j = (await r.json().catch(() => ({}))) as { ok?: boolean; mode?: string; error?: string };
    if (r.ok && j.ok && j.mode === "upgraded") return { ok: true };
    return { ok: false, reason: j.error === "payment_failed" ? "payment_failed" : "change_failed" };
  } catch {
    return { ok: false, reason: "change_failed" };
  }
}

/** "$2.41", "$7", "€69" from Paddle's lowest-unit string. */
export function formatMoney(amount: string, currency: string): string {
  const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency });
  const digits = fmt.resolvedOptions().maximumFractionDigits ?? 2;
  const value = Number(amount) / 10 ** digits;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: Number.isInteger(value) ? 0 : digits,
  }).format(value);
}

/** "Jan 1", with the year when it is not this year. */
export function formatDay(iso: string): string {
  const d = new Date(iso);
  const sameYear = d.getFullYear() === new Date().getFullYear();
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
  });
}
