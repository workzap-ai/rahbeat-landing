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

export class Refused extends Error {
  constructor(public status: number, message = "") { super(message); }
}

export async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API}/api/rb/v1/public/${path}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), cache: "no-store", signal: AbortSignal.timeout(30_000) });
  const json = await res.json().catch(() => null);
  if (res.ok && json) return json as T;
  throw new Refused(res.status, json?.error?.message);
}
