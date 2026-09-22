import Image from "next/image";
import { BRAND } from "@/lib/brand";
import { CONTACT } from "@/lib/contact";
import Link from "next/link";
import { Input } from "@/components/ui/input";

const footerLinks = {
  Properties: [
    { label: "Featured Listings", href: "#properties" },
    { label: "3 BHK Layouts", href: "#properties" },
    { label: "4 BHK Layout", href: "#properties" },
    { label: "Amenities", href: "#categories" },
  ],
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Our Projects", href: "#projects" },
  ],
  Resources: [
    { label: "Investment Calculator", href: "#calculator" },
    { label: "FAQ", href: "#faq" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],
};

const socialLinks = [
  {
    href: "#",
    label: "Instagram",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <rect width="20" height="20" x="2" y="2" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    href: "#",
    label: "LinkedIn",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4zM8.5 8.5h3.8v2.1h.05c.53-1 1.84-2.2 3.79-2.2 4.05 0 4.8 2.67 4.8 6.14V24h-4v-7.7c0-1.84-.03-4.2-2.56-4.2-2.56 0-2.95 2-2.95 4.07V24h-4z" />
      </svg>
    ),
  },
  {
    href: "#",
    label: "Twitter",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M18.24 2H21l-6.51 7.44L22 22h-6.17l-4.82-6.3L5.4 22H2.63l6.97-7.97L2 2h6.32l4.36 5.77zm-1.08 18h1.7L6.95 3.91H5.13z" />
      </svg>
    ),
  },
  {
    href: "#",
    label: "Facebook",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4V10c0-.6.4-1 1-1z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-gold/10 bg-bg-dark pt-14 pb-4 safe-bottom sm:pt-20 sm:pb-8">
      <div className="section-divider absolute top-0 left-1/2 w-1/2 -translate-x-1/2" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div>
              <Image
                src={BRAND.logo.src}
                alt="Novaro Estates"
                width={BRAND.logo.width}
                height={BRAND.logo.height}
                sizes="(max-width: 768px) 200px, 260px"
                className="h-16 w-auto max-w-[200px] rounded-md object-contain sm:h-20 sm:max-w-[260px]"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-soft-gray/50 sm:mt-6">
              {BRAND.name} — premium 3 BHK and 4 BHK high-rise apartments in
              Bagalur, North Bengaluru.
            </p>

            <div className="mt-6 space-y-2 text-sm text-soft-gray/50">
              <p>{CONTACT.address}</p>
              <p>
                <a href={`tel:${CONTACT.phone}`} className="transition-colors hover:text-gold">
                  {CONTACT.phoneDisplay}
                </a>
                {" · "}
                <a
                  href={`tel:${CONTACT.phoneSecondary}`}
                  className="transition-colors hover:text-gold"
                >
                  {CONTACT.phoneSecondaryDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-gold">
                  {CONTACT.email}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${CONTACT.emailSecondary}`}
                  className="transition-colors hover:text-gold"
                >
                  {CONTACT.emailSecondary}
                </a>
              </p>
            </div>

            <form className="mt-8" action="#contact">
              <label htmlFor="newsletter-email" className="mb-3 block text-xs tracking-wider text-gold uppercase">
                Newsletter
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  id="newsletter-email"
                  type="email"
                  placeholder="Your email"
                  className="flex-1"
                  name="email"
                  autoComplete="email"
                />
                <button
                  type="submit"
                  className="flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-full bg-gold text-emerald-deep sm:self-auto"
                  aria-label="Subscribe"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:contents">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-serif text-lg text-white">{title}</h4>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-soft-gray/50 transition-colors hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="section-divider my-8 sm:my-12" />

        <div className="flex flex-col items-center justify-between gap-5 sm:gap-6 md:flex-row">
          <p className="text-xs text-soft-gray/40">
            &copy; {new Date().getFullYear()} {BRAND.company}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/15 text-sm text-soft-gray/50 transition-colors hover:border-gold/40 hover:text-gold"
              >
                {social.icon}
              </a>
            ))}
          </div>

          <div className="flex gap-6 text-xs text-soft-gray/40">
            <Link href="/privacy-policy" className="transition-colors hover:text-gold">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-gold">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
