"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";

type ProtectedRouteProps = {
  children: ReactNode;
  requiredRole?: "member" | "moderator";
};

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  if (loading) return <p className="muted">Checking your session…</p>;
  if (!user) return <section className="empty-state"><h2>Login required</h2><p>Please log in to view this page.</p><Link className="button" href="/login">Go to login</Link></section>;
  if (requiredRole && user.role !== requiredRole) return <section className="empty-state"><h2>Access denied</h2><p>Your account does not have permission to view this page.</p></section>;

  return <>{children}</>;
}
