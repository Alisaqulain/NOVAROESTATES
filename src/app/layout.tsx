import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import ClientProviders from "@/components/providers/ClientProviders";
import { CONTACT } from "@/lib/contact";
import { BRAND } from "@/lib/brand";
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
  title: "Shriram Sahaana | Premium Apartments in Bangalore",
  description:
    "Explore E703 Shriram Sahaana at Nagenahalli Gate, Doddaballapur Road, Bangalore. Premium apartments with clubhouse, pool, and sports amenities.",
  keywords: [
    "Shriram Sahaana",
    "Bangalore apartments",
    "Doddaballapur Road",
    "Nagenahalli Gate",
    "premium homes Bangalore",
  ],
  openGraph: {
    title: "Shriram Sahaana | Premium Apartments in Bangalore",
    description:
      "Premium ready-to-move apartment at E703 Shriram Sahaana with clubhouse, pool, and sports amenities.",
    type: "website",
    locale: "en_IN",
    siteName: BRAND.name,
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
  name: BRAND.name,
  description:
    "Premium residential apartments at Shriram Sahaana, Nagenahalli Gate, Doddaballapur Road, Bangalore.",
  telephone: CONTACT.phone,
  email: CONTACT.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: CONTACT.address,
    addressLocality: CONTACT.city,
    postalCode: CONTACT.postalCode,
    addressCountry: "IN",
  },
  priceRange: "₹₹₹",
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
