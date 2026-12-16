
import Link from "next/link";
import { cookies } from "next/headers";
import { logout } from "@/app/actions/auth";

type JwtPayload = {
  username?: string;
  exp?: number;
};

async function getUsername(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("retrobid_token")?.value;

  if (!token) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString("utf8")
    ) as JwtPayload;

    if (!payload.exp || payload.exp * 1000 <= Date.now()) {
      return null;
    }

    return payload.username ?? null;
  } catch {
    return null;
  }
}

export default async function Header() {
  const username = await getUsername();

  return (
    <header className="mx-auto border-b max-w-[1600px] px-4  border-neutral-200 bg-white">
      <nav className="mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight">
          RetroBid
        </Link>

       {/* Navigation */}
        <div className="flex items-center gap-6 text-sm font-medium">

          {username ? (
            <>
              {/* Signed-in user */}
              <span className="text-neutral-600">
                Hello, <strong className="text-black">{username}</strong>
              </span>

              <Link
                href="/my-bids"
                className="text-neutral-700 transition hover:text-black"
              >
                My Bids
              </Link>

              <Link
                href="/auctions/new"
                className="rounded-md bg-black px-4 py-2 text-white transition hover:bg-neutral-700"
              >
                + Create Auction
              </Link>

              <form action={logout}>
                <button
                  type="submit"
                  className="rounded-md border border-neutral-300 px-4 py-2 text-black transition hover:bg-neutral-100"
                >
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <>
              {/* Guest */}
              <Link
                href="/login"
                className="text-neutral-700 transition hover:text-black"
              >
                Sign in
              </Link>

              <Link
                href="/register"
                className="rounded-md border border-neutral-300 px-4 py-2 text-black transition hover:bg-neutral-100"
              >
                Sign up
              </Link>

              <Link
                href="/auctions/new"
                className="rounded-md bg-black px-4 py-2 text-white transition hover:bg-neutral-700"
              >
                + Create Auction
              </Link>
            </>
          )}

        </div>
      </nav>
    </header>
  );
}
