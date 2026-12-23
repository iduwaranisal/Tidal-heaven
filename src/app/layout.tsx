import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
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

export const viewport: Viewport = {
  themeColor: "#0D3B52",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  alternates: {
    types: {
      "text/plain": [
        { url: "/llms.txt", title: `${SITE_NAME} LLMs.txt` },
        { url: "/llms-full.txt", title: `${SITE_NAME} Full Guide for AI` },
      ],
    },
  },
  title: {
    default: "Tidal Heaven | Coastal Apartments and Suites in Mount Lavinia",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Where Cosy Meets the Coast. Apartments and Suites in Mount Lavinia, Sri Lanka — book directly at Tidal Heaven, 2B Peiris Road, 3 minutes from Mount Lavinia Beach with Super King beds, SLT Fiber 5G Wi-Fi, workspace, and free parking.",
  keywords: [
    "Tidal Heaven",
    "Tidal Heaven Mount Lavinia",
    "Mount Lavinia apartment",
    "Mount Lavinia beach accommodation",
    "Sri Lanka coastal apartment",
    "Mount Lavinia suites",
    "Colombo beach stay",
    "holiday apartment Mount Lavinia",
    "remote work apartment Sri Lanka",
    "Super King suite Mount Lavinia",
    "2B Peiris Road Mount Lavinia",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "travel",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Tidal Heaven | Coastal Apartments and Suites in Mount Lavinia",
    description:
      "Where Cosy Meets the Coast. Apartments and Suites in Mount Lavinia — stay 3 minutes from Mount Lavinia Beach with Super King beds, SLT Fiber 5G, dedicated workspace, and direct booking rates.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Tidal Heaven — Coastal Apartment & Suites in Mount Lavinia, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tidal Heaven | Coastal Apartments and Suites in Mount Lavinia",
    description:
      "Where Cosy Meets the Coast. Apartments and Suites in Mount Lavinia, Sri Lanka — stay 3 minutes from Mount Lavinia Beach with Super King beds and SLT Fiber 5G.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="relative min-h-screen flex flex-col bg-[#F2E5D0] text-[#123342] font-sans antialiased selection:bg-[#B68945] selection:text-white">
        <div
          className="sand-grain-overlay pointer-events-none fixed inset-0 z-0 opacity-[0.05]"
          aria-hidden="true"
        />
        {children}
      </body>
    </html>
  );
}
