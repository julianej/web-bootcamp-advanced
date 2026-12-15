import Link from "next/link";
import { cookies } from "next/headers";
import { logout } from "@/app/actions/auth";

export default async function Header() {

  const cookieStore = await cookies();
  const token = cookieStore.get("retrobid_token")?.value;

  // If a token exists, the user is considered signed in.
  // We will improve this by validating the token with RetroBid.
  const isLoggedIn = Boolean(token);


  return (
    <header className="site-header">
      <Link href="/" className="logo">
        RetroBid
      </Link>

      <nav>
        <Link href="/">Home</Link>
        
       {isLoggedIn ? (
          <form action={logout}>
            <button type="submit">
              Sign Out
            </button>
          </form>
        ) : (
          <>
            <Link href="/login">Sign In</Link>
            <Link href="/register">Sign Up</Link>
          </>
        )}

        <Link href="/?status=closed">Ended Auctions</Link>
      </nav>
    </header>
  );
}