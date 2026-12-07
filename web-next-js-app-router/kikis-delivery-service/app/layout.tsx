import { Cherry_Bomb_One } from "next/font/google";
import "./globals.css";

const cherryBomb = Cherry_Bomb_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cherry-bomb",
});

export default function RootLayout(
  {children,}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cherryBomb.variable}>
      <body>
          <header className="site-header">
          <h1>Kiki’s Delivery Service</h1>
        </header>
        {children}
      </body>
    </html>
  );
};