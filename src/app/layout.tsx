import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import ClientProviders from "@/components/providers/ClientProviders";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Novaro Estates | Luxury Real Estate India",
  description:
    "Discover India's most exclusive luxury properties. Novaro Estates curates extraordinary villas, penthouses, and commercial spaces for discerning clients.",
  keywords: [
    "luxury real estate",
    "premium properties",
    "Mumbai villas",
    "penthouses India",
    "Novaro Estates",
  ],
  openGraph: {
    title: "Novaro Estates | Luxury Real Estate India",
    description:
      "Discover India's most exclusive luxury properties curated for those who demand perfection.",
    type: "website",
    locale: "en_IN",
    siteName: "Novaro Estates",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#041612",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Novaro Estates",
  description:
    "India's premier luxury real estate brand specializing in villas, penthouses, and commercial properties.",
  url: "https://novaroestates.com",
  telephone: "+91-9876543210",
  email: "concierge@novaroestates.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Novaro House, Altamount Road",
    addressLocality: "Mumbai",
    postalCode: "400026",
    addressCountry: "IN",
  },
  priceRange: "₹₹₹₹",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg-dark font-sans text-white antialiased">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
