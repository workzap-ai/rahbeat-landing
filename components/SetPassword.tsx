"use client";

import { useEffect, useState } from "react";
import { help, SIGN_IN } from "@/lib/links";
import { post, Refused, reloadOnNewLink } from "@/lib/pay";

type Who = { businessName: string; signInName: string };

export function SetPassword() {
  const [token, setToken] = useState("");
  const [who, setWho] = useState<Who | null>(null);
  const [problem, setProblem] = useState<"" | "link" | "network">("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const t = window.location.hash.slice(1);
    setToken(t);
    if (!t) return setProblem("link");
    post<Who>("set-password/check", { token: t }).then(setWho, (e) => setProblem(e instanceof Refused && e.status === 404 ? "link" : "network"));
  }, []);

  useEffect(reloadOnNewLink, []);

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password") ?? "");
    const wrong = password.length < 10 ? "Use 10 characters or more." : password !== form.get("repeat") ? "The two passwords are not the same." : "";
    setError(wrong);
    if (wrong) return;
    setBusy(true);
    try {
      await post("set-password", { token, password });
      setDone(true);
    } catch (x) {
      if (x instanceof Refused && x.status === 404) return setProblem("link");
      setError(x instanceof Refused && x.message ? x.message : "This did not go through. Check your internet and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (problem === "link") return <div className="card"><h1>This link does not work</h1><p>It works once and lasts 48 hours. If you already set your password, just sign in.</p><a className="btn" href={SIGN_IN}>Sign in</a><a className="btn ghost" href={help("Please send me a new password link")} target="_blank" rel="noopener noreferrer">Ask for a new link on WhatsApp</a></div>;
  if (problem) return <div className="card"><h1>The page did not load</h1><p>Check your internet, then open the link again.</p></div>;
  if (!who) return <div className="card" role="status">Checking your link…</div>;

  const how = (
    <dl>
      <dt>Company name</dt><dd>{who.businessName}</dd>
      <dt>Sign in with</dt><dd>{who.signInName}</dd>
    </dl>
  );
  if (done) {
    return (
      <div className="card">
        <h1>Password saved</h1>
        <p>Sign in on the website with these and your new password.</p>
        {how}
        <a className="btn" href={SIGN_IN}>Sign in now</a>
      </div>
    );
  }
  return (
    <div className="card">
      <h1>Set your password</h1>
      {how}
      <form onSubmit={save} noValidate>
        <label>New password (10 characters or more)<input name="password" type="password" autoComplete="new-password" /></label>
        <label>Type it again<input name="repeat" type="password" autoComplete="new-password" /></label>
        {error && <p className="bad" role="alert">{error}</p>}
        <button className="btn" disabled={busy}>{busy ? "Saving…" : "Save password"}</button>
      </form>
    </div>
  );
}
