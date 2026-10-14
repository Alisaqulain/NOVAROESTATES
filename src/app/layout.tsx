import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import Script from "next/script";
import { CONTACT } from "@/lib/contact";
import { BRAND } from "@/lib/brand";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
  style: ["normal", "italic"],
  preload: true,
  adjustFontFallback: true,
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
  preload: false,
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: "Assetz Sora & Saki | Premium Apartments in Bangalore",
  description:
    "Explore Assetz Sora & Saki at KIADB Aerospace Park, Bagalur, Jala Hobli, Bengaluru North. Premium 3 BHK and 4 BHK high-rise apartments with 30+ amenities.",
  keywords: [
    "Assetz Sora & Saki",
    "Assetz Property Group",
    "KIADB Aerospace Park",
    "Bagalur Bengaluru",
    "North Bangalore apartments",
  ],
  openGraph: {
    title: "Assetz Sora & Saki | Premium Apartments in Karnataka",
    description:
      "Premium 3 BHK and 4 BHK apartments at Assetz Sora & Saki, Jala Hobli, Karnataka.",
    type: "website",
    locale: "en_IN",
    siteName: BRAND.name,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: [
      "yquxVZzbTjgW1woXEUMQobWn9ELgjuQomgvYvkZjjIo",
      "bZcj61oCqd8D2ZjEk1twyytx7UXyQtaIMi5kkDaOu_s",
    ],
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
    "Premium residential apartments at Assetz Sora & Saki, KIADB Aerospace Park, Jala Hobli, Bengaluru North, Karnataka.",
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
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg-dark font-sans text-white antialiased">
        <div className="scroll-progress" aria-hidden />
        {children}
        <Script id="close-mobile-nav" strategy="afterInteractive">
          {`document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var nav=document.querySelector('details.mobile-nav');if(!nav||!nav.open)return;if(t.closest('details.mobile-nav summary'))return;if(t.closest('details.mobile-nav a')||t.closest('.mobile-nav-overlay'))nav.removeAttribute('open');});`}
        </Script>
      </body>
    </html>
  );
}
