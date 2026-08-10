import type { Metadata } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import "./globals.css";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import QuoteFab from "@/components/quote-fab";

const headings = Barlow_Condensed({
  variable: "--font-headings",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

const body = Manrope({
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://waraba-security.fr"),
  title: "WARABA SECURITY | Securite privee a Bourges",
  description:
    "WARABA SECURITY est specialisee en securite privee, gardiennage et surveillance a Bourges pour les entreprises, commerces, sites industriels, entrepots et evenements.",
  keywords: [
    "securite privee Bourges",
    "societe de securite Bourges",
    "gardiennage Bourges",
    "surveillance Bourges",
    "agent de securite Bourges",
    "securite privee Cher",
    "gardiennage entreprise",
    "surveillance de sites professionnels",
  ],
  openGraph: {
    title: "WARABA SECURITY | Votre securite. Notre vigilance.",
    description:
      "Des solutions professionnelles de securite, de gardiennage et de surveillance adaptees a vos besoins.",
    url: "https://waraba-security.fr",
    siteName: "WARABA SECURITY",
    locale: "fr_FR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${headings.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#060b16] text-slate-100">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <QuoteFab />
      </body>
    </html>
  );
}
