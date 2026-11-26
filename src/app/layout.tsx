import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Tidal Heaven @ Mount Lavinia | Coastal Boutique Apartment & Suites",
  description:
    "Where cosy meets the coast. Book your stay at Tidal Heaven, 2B Peiris Road, Mount Lavinia, Sri Lanka — 3 minutes from Mount Lavinia Beach, with SLT Fiber 5G, dedicated workspace, and king suites.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#0F2C38] font-sans antialiased selection:bg-[#156173] selection:text-white">
        {children}
      </body>
    </html>
  );
}
