import { help, HOME, PRIVACY, SIGN_IN, TERMS } from "@/lib/links";

export function FootLinks({ home = true }: { home?: boolean }) {
  return (
    <nav className="foot-links" aria-label="More">
      {home && <a href={HOME}>Rehbar home</a>}
      <a href={SIGN_IN}>Owner sign in</a>
      <a href={PRIVACY}>Privacy policy</a>
      <a href={TERMS}>Terms</a>
      <a href={help("I need help")} target="_blank" rel="noopener noreferrer">WhatsApp support</a>
    </nav>
  );
}
