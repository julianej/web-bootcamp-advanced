import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import NewAuctionForm from "./NewAuctionForm";

export default async function NewAuctionPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("retrobid_token")?.value;

  if (!token) {
    redirect("/login");
  }

  // Check JWT expiration
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString("utf8")
    );

    if (!payload.exp || payload.exp * 1000 <= Date.now()) {
      redirect("/login");
    }
  } catch {
    redirect("/login");
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="mb-8">
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-neutral-500">
          RetroBid Marketplace
        </p>

        <h1 className="text-3xl font-bold tracking-tight">
          List an Item
        </h1>

        <p className="mt-2 text-neutral-600">
          Give your retro treasure a new home.
        </p>
      </div>

      <NewAuctionForm />
    </main>
  );
}