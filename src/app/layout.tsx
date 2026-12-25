import type { Metadata } from "next";
import { fraunces, inter, ibmPlexMono } from "@/lib/fonts";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pinproof.example"),
  title: {
    default: "PinProof — Know the neighbourhood before you buy",
    template: "%s | PinProof",
  },
  description:
    "Concept prototype: know what is known, how sure we are, and what is still unknown about a neighbourhood before buying a home.",
  openGraph: {
    title: "PinProof — Under the Brochure",
    description:
      "Know the neighbourhood before you buy the home: what is known, how sure we are, and what is still unknown.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PinProof — Under the Brochure",
    description:
      "Know the neighbourhood before you buy the home: what is known, how sure we are, and what is still unknown.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="paper-grain min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
