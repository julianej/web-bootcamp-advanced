
import { Cherry_Bomb_One, Inter } from "next/font/google";

import Link from "next/link";
import "./globals.css";
import { cn } from "@/lib/utils";
import FlightPlanCount from "@/components/FlightPLanCount";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cherryBomb = Cherry_Bomb_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cherry-bomb",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(inter.variable, cherryBomb.variable)}
    >
      <body 
      className={`${inter.variable} ${cherryBomb.variable} min-h-screen font-sans text-black`}
        style={{
          backgroundImage: "url('/kiki-3.png')",
        }}>
        {/* Global Header */}
        <header className="relative z-50 w-full">
          <div className="delivery-card  mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-14">
            
            <Link
              href="/"
              className="text-center font-cherry-bomb text-6xl"
            >
              Kikis
            </Link>
            {/* Navigation */}
            <nav aria-label="Main navigation">
              <ul className="flex flex-wrap items-center gap-6 text-sm font-medium text-black">

                <li>
                  <Link href="/" className="hover:text-gray-500">
                    Home
                  </Link>
                </li>

                <li>
                  <Link href="/deliveries" className="hover:text-gray-500">
                    Deliveries
                  </Link>
                </li>

                <Link href="/flight-plan">
                <FlightPlanCount />
              </Link>
                <li>
                  <Link
                    href="/deliveries/new"
                    className="rounded-lg bg-black px-4 py-2 text-white hover:bg-gray-700"
                  >
                    + New Delivery
                  </Link>
                </li>

              </ul>
            </nav>
            {/* Navigation */}
            {/* <nav aria-label="Main navigation">
              <ul className="flex flex-wrap items-center gap-6 text-sm font-medium text-black">

                <li>
                  <Link href="/" className="hover:text-gray-500">
                    Home
                  </Link>
                </li>

                <li>
                  <Link href="/deliveries" className="hover:text-gray-500">
                    Deliveries
                  </Link>
                </li>

                <li>
                  <Link
                    href="/deliveries/new"
                    className="rounded-lg bg-black px-4 py-2 text-white hover:bg-gray-700"
                  >
                    + New Delivery
                  </Link>
                </li>

              </ul>
            </nav> */}
          </div>
        </header>

        {/* Page content */}
        {children}

      </body>
    </html>
  );
}
