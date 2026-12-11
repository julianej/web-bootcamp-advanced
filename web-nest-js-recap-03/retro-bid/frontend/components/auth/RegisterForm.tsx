"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { apiRequest } from "@/lib/api";

export default function RegisterForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setMessage(""); setLoading(true);
    try {
      await apiRequest("/auth/register", { method: "POST", body: JSON.stringify({ username, password }) });
      setMessage("Account created. You can now log in.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <p className="eyebrow">JOIN THE MARKETPLACE</p><h1>Create account</h1>
      <div className="field"><label htmlFor="username">Username</label><input id="username" value={username} onChange={(e) => setUsername(e.target.value)} required autoComplete="username" /></div>
      <div className="field"><label htmlFor="password">Password</label><input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete="new-password" /></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      {message && <p role="status">{message}</p>}
      <button className="button" disabled={loading}>{loading ? "Creating account…" : "Register"}</button>
      <p className="muted">Already registered? <Link className="text-link" href="/login">Log in</Link>.</p>
    </form>
  );
}
