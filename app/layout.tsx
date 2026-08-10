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
  title: "WARABA SECURITY | Sécurité privée à Bourges",
  description:
    "WARABA SECURITY est spécialisée en sécurité privée, gardiennage et surveillance à Bourges pour les entreprises, commerces, sites industriels, entrepôts et événements.",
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
    title: "WARABA SECURITY | Votre sécurité. Notre vigilance.",
    description:
      "Des solutions professionnelles de sécurité, de gardiennage et de surveillance adaptées à vos besoins.",
    url: "https://waraba-security.fr",
    siteName: "WARABA SECURITY",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Logo WARABA SECURITY",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WARABA SECURITY | Sécurité privée à Bourges",
    description:
      "Gardiennage, surveillance et sécurité privée pour les professionnels à Bourges et dans le Cher.",
    images: ["/logo.png"],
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
      <body className="min-h-full flex flex-col bg-[#10203a] text-slate-100">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <QuoteFab />
      </body>
    </html>
  );
}
