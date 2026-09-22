import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { CONTACT } from "@/lib/contact";

const navLinks = [
  {
    label: "Properties",
    href: "#properties",
    children: [
      { label: "3 BHK Layouts", href: "#properties" },
      { label: "4 BHK Layout", href: "#properties" },
      { label: "Amenities", href: "#categories" },
    ],
  },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="nav-header fixed top-0 left-0 right-0 z-50 safe-top py-3 md:py-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="relative z-10 shrink-0">
          <Image
            src={BRAND.logo.src}
            alt="Novaro Estates"
            width={BRAND.logo.width}
            height={BRAND.logo.height}
            sizes="(max-width: 768px) 160px, 240px"
            className="h-14 w-auto max-w-[160px] rounded-md object-contain sm:h-16 sm:max-w-[190px] md:h-[4.5rem] md:max-w-[240px]"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <div key={link.label} className="group relative">
              <Link
                href={link.href}
                className="relative flex items-center gap-1 px-4 py-2 text-sm tracking-wide text-soft-gray/90 transition-colors hover:text-gold"
              >
                {link.label}
                {link.children && (
                  <svg
                    className="h-3 w-3 opacity-60"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                )}
                <span className="absolute bottom-0 left-4 right-4 h-[1px] origin-left scale-x-0 bg-gold transition-transform duration-200 group-hover:scale-x-100" />
              </Link>

              {link.children && (
                <div className="invisible absolute top-full left-0 mt-2 w-56 overflow-hidden rounded-2xl glass-strong luxury-shadow opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  {link.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block px-5 py-3 text-sm text-soft-gray/80 transition-colors hover:bg-gold/10 hover:text-gold"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${CONTACT.phone}`}
            className="flex items-center gap-2 text-sm text-soft-gray/80 transition-colors hover:text-gold"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span className="hidden xl:inline">{CONTACT.phoneDisplay}</span>
          </a>
          <Link
            href="#contact"
            className="inline-flex h-10 items-center justify-center rounded-full border border-gold/40 px-6 text-xs font-medium text-gold transition-colors hover:border-gold hover:bg-gold/10"
          >
            Schedule Visit
          </Link>
        </div>

        <details className="mobile-nav lg:hidden">
          <summary className="relative z-[60] flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-gold/20 text-white" aria-label="Menu">
            <svg className="icon-open h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M4 5h16" />
              <path d="M4 12h16" />
              <path d="M4 19h16" />
            </svg>
            <svg className="icon-close h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </summary>

          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="mobile-nav-overlay absolute inset-0 bg-bg-dark/95" />
            <nav className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-emerald-deep safe-top safe-bottom" aria-label="Mobile">
              <div className="flex items-center justify-between border-b border-gold/10 px-5 py-4">
                <Image
                  src={BRAND.logo.src}
                  alt=""
                  width={120}
                  height={120}
                  className="h-12 w-auto rounded-md object-contain"
                />
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6">
                {navLinks.map((link) => (
                  <div key={link.label} className="border-b border-gold/5">
                    {link.children ? (
                      <details>
                        <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-serif text-xl text-white">
                          {link.label}
                        </summary>
                        <div className="pb-3 pl-2">
                          {link.children.map((child) => (
                            <a
                              key={child.label}
                              href={child.href}
                              className="block py-2.5 text-sm text-soft-gray/80 transition-colors hover:text-gold"
                            >
                              {child.label}
                            </a>
                          ))}
                        </div>
                      </details>
                    ) : (
                      <a
                        href={link.href}
                        className="block py-4 font-serif text-xl text-white transition-colors hover:text-gold"
                      >
                        {link.label}
                      </a>
                    )}
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-gold/10 p-5">
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-gold/30 py-3.5 text-sm text-gold"
                >
                  {CONTACT.phoneDisplay}
                </a>
                <a
                  href="#contact"
                  className="flex w-full items-center justify-center rounded-full bg-gold py-3.5 text-sm font-medium text-emerald-deep"
                >
                  Schedule Visit
                </a>
              </div>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
