import { asset } from "./asset";

// pi, Workzap's WhatsApp agent, as listed on workzap.ai/contact.
export const WHATSAPP = "17111374618";
export const help = (about: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Rehbar: ${about}`)}`;
export const SIGN_IN = "https://admin.rehbar.workzap.ai/login?next=/subscription";
export const HOME = asset("/");
export const PRIVACY = asset("/privacy");
export const TERMS = asset("/terms");
