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
  title: "Tidal Haven @ Mount Lavinia | Warm Coastal Boutique Apartment & Suites",
  description:
    "Where Cozy Meets the Coast. Book your stay at Tidal Haven, 2B Peiris Road, Mount Lavinia, Sri Lanka — 3 minutes from Mount Lavinia Beach, with SLT Fiber 5G, dedicated workspace and Super King suites.",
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
      <body className="min-h-screen flex flex-col bg-[#FBF7F0] text-[#123342] font-sans antialiased selection:bg-[#B69156] selection:text-white">
        {children}
      </body>
    </html>
  );
}
