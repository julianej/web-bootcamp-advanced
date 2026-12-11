"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function LoginForm() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(username, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <p className="eyebrow">WELCOME BACK</p><h1>Log in</h1>
      <div className="field"><label htmlFor="username">Username</label><input id="username" value={username} onChange={(e) => setUsername(e.target.value)} required autoComplete="username" /></div>
      <div className="field"><label htmlFor="password">Password</label><input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button" disabled={loading}>{loading ? "Logging in…" : "Log in"}</button>
      <p className="muted">New to RetroBid? <Link className="text-link" href="/register">Create an account</Link>.</p>
    </form>
  );
}
