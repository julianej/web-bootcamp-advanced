"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function Navigation() {
  const { user, logout } = useAuth();

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link className="brand" href="/">RETROBID.</Link>
        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/auctions">Auctions</Link>
          {user && <><Link href="/auctions/new">Sell</Link><Link href="/my-auctions">My auctions</Link><Link href="/my-bids">My bids</Link></>}
          {user?.role === "moderator" && <Link href="/admin">Admin</Link>}
          {!user ? <><Link href="/login">Login</Link><Link href="/register">Register</Link></> : <button className="button button-secondary" onClick={logout}>Log out</button>}
        </nav>
      </div>
    </header>
  );
}
