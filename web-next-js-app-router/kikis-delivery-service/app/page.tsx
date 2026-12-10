
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";


export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="mx-auto flex min-h-[80vh] max-w-7xl items-center px-6 py-16 md:px-16">

        {/* Card */}
        <div className="CardContent delivery-card flex w-full flex-col items-center justify-between gap-10 rounded-3xl md:flex-row">

          {/* Left: Content */}
          <div className="flex max-w-xl flex-col gap-6 pl-4">
          <div>

            {/* Logo */}
            <Link
              href="/"
              className="text-center font-cherry-bomb text-6xl"
            >
             Parcel Delivery
            </Link>
            </div>
            <h1 className="text-5xl leading-tight [font-family:var(--font-cherry-bomb),cursive] md:text-6xl">
                 Service
            </h1>
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] brand-color">
              Your friendly delivery service
            </p>

            <p className="font-sans text-lg leading-relaxed text-gray-600">
              Manage and track your deliveries in one place.
            </p>

             <Link
               href={`/deliveries/`}
               className={buttonVariants({
                variant: "default",
                size: "default",
                className:
                  "mb-4 w-full rounded-lg bg-brand px-5 py-4 font-semibold text-primary-foreground transition hover:brightness-95 active:translate-y-0 hover:-translate-y-px",
              })}
              >
                View All Deliveries
              </Link>

          </div>

          {/* Right: Image */}
          <div className="flex w-full max-w-md justify-center">
            <Image
              src="/kiki.png"
              alt="Kiki, the delivery courier"
              width={400}
              height={300}
              priority
              className="h-auto w-full object-contain"
            />
          </div>

        </div>
      </section>
    </main>
  );
}
