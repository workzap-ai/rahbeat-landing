// The public pay and set-password routes. The token is read after "#", so it is never sent in an address.
import { API } from "./lead";

export type Method = { method: "easypaisa" | "jazzcash" | "bank"; accountTitle: string | null; accountNumber: string | null; iban: string | null; bankName: string | null; paymentLink: string | null; instruction: string | null; qrUrl: string | null };
export type Bill = { businessName: string; employees: number; months: number; unitPrice: number; amount: number; currency: string; methods: Method[]; state: "to_pay" | "being_checked" | "confirmed" | "rejected"; reason: string | null; expiresAt: string };

/** A different link opened in the same tab only changes what follows "#": start again with it. */
export const reloadOnNewLink = () => {
  const again = () => window.location.reload();
  window.addEventListener("hashchange", again);
  return () => window.removeEventListener("hashchange", again);
};

export type Mismatch = { fields: ("transactionId" | "paidOn")[]; receipt: { transactionId?: string | null; paidOn?: string | null } };
export type Reading = { state: "read"; transactionId: string | null; paidOn: string | null; amount: number | null } | { state: "unclear" } | { state: "off" };

export class Refused extends Error {
  constructor(public status: number, message = "", public mismatch?: Mismatch) { super(message); }
}

export async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API}/api/rb/v1/public/${path}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), cache: "no-store", signal: AbortSignal.timeout(30_000) });
  const json = await res.json().catch(() => null);
  if (res.ok && json) return json as T;
  // a refusal is either { error: { message, fields, receipt } } or those at the top
  const e = typeof json?.error === "object" && json.error ? json.error : json;
  const mismatch = res.status === 409 && Array.isArray(e?.fields) ? { fields: e.fields, receipt: e.receipt ?? {} } : undefined;
  throw new Refused(res.status, e?.message, mismatch);
}
