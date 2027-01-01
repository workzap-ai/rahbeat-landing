export const API = process.env.NEXT_PUBLIC_RAHBEAT_API_URL || "https://api-production-1f9a3cee.up.railway.app";

/**
 * Keeps the enquiry so that we can call back. Not waited for: WhatsApp must open in the same press (or the browser
 * blocks it), and it opens whether or not the save works. `website` is the trap field a person leaves empty.
 */
export function saveLead(d: FormData, more: Record<string, unknown> = {}) {
  const text = (k: string) => String(d.get(k) ?? "").trim();
  fetch(`${API}/api/rb/v1/public/lead`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: text("name"), business: text("business"), phone: text("phone"), website: text("website"), ...more }),
    keepalive: true,
  }).catch(() => {});
}
