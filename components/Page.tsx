import { help, HOME } from "@/lib/links";
import { FootLinks } from "./FootLinks";
import { Rehbar, Workzap } from "./Logo";

/** The frame of the pages beside the front page: the same logo, ground and footer. */
export function Page({ children }: { children: React.ReactNode }) {
  return (
    <div className="doc">
      <header className="doc-bar">
        <a href={HOME} aria-label="Rehbar by Workzap, home"><Rehbar /></a>
        <a className="btn ghost" href={help("I need help")} target="_blank" rel="noopener noreferrer">Help on WhatsApp</a>
      </header>
      <main>{children}</main>
      <footer>
        <Workzap />
        <FootLinks />
      </footer>
    </div>
  );
}
