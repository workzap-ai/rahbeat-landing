import { DemoForm } from "@/components/DemoForm";
import { Hero } from "@/components/Hero";
import { Rahbeat, Workzap } from "@/components/Logo";
import { Scenes } from "@/components/Scenes";
import { Smooth } from "@/components/Smooth";

export default function Page() {
  return (
    <>
      <Smooth />
      <a className="skip" href="#try">Skip to the app</a>
      <header className="nav">
        <a href="#top" aria-label="Rahbeat by Workzap, top of page"><Rahbeat /></a>
        <nav aria-label="Page">
          <a className="nav-link" href="#try">Try it</a>
          <a className="btn btn-green" href="#demo">Get a demo</a>
        </nav>
      </header>
      <main>
        <Hero />
        <Scenes />
        <section className="ask" id="demo" aria-labelledby="ask-h">
          <div>
            <h2 id="ask-h">Your shops. Your team. Show us.</h2>
            <p>Ask for a walk through the app, or get support. Works on a weak signal, in English and Urdu.</p>
          </div>
          <DemoForm />
        </section>
      </main>
      <footer>
        <a href="https://workzap.ai" aria-label="Workzap website"><Workzap /></a>
        <a href="#demo">Support</a>
        <p>Rahbeat is a Workzap product. Shops, people, products and figures shown are illustrative. The iPhone app is not built yet.</p>
      </footer>
    </>
  );
}
