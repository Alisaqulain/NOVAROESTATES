"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { BRAND } from "@/lib/brand";
import Link from "next/link";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBodyScrollLock } from "@/hooks/useMediaQuery";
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
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useBodyScrollLock(mobileOpen);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileExpanded(null);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 safe-top transition-colors duration-200 ${
          scrolled || mobileOpen
            ? "glass-strong py-2.5 shadow-lg md:py-3"
            : "bg-transparent py-3 md:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="relative z-10 shrink-0" onClick={closeMobile}>
            <Image
              src={BRAND.logo.src}
              alt={BRAND.logo.alt}
              width={BRAND.logo.width}
              height={BRAND.logo.height}
              priority
              sizes="(max-width: 768px) 160px, 240px"
              className="h-14 w-auto max-w-[160px] rounded-md object-contain sm:h-16 sm:max-w-[190px] md:h-[4.5rem] md:max-w-[240px]"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="group relative flex items-center gap-1 px-4 py-2 text-sm tracking-wide text-soft-gray/90 transition-colors hover:text-gold"
                >
                  {link.label}
                  {link.children && <ChevronDown className="h-3 w-3 opacity-60" />}
                  <span className="absolute bottom-0 left-4 right-4 h-[1px] origin-left scale-x-0 bg-gold transition-transform duration-200 group-hover:scale-x-100" />
                </Link>

                {link.children && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-2 w-56 overflow-hidden rounded-2xl glass-strong luxury-shadow">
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
            <Link
              href={`tel:${CONTACT.phone}`}
              className="flex items-center gap-2 text-sm text-soft-gray/70 transition-colors hover:text-gold"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden xl:inline">{CONTACT.phoneDisplay}</span>
            </Link>
            <Button variant="outline" size="sm" asChild>
              <Link href="#contact">Schedule Visit</Link>
            </Button>
          </div>

          <button
            className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/20 text-white transition-colors hover:border-gold/40 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-bg-dark/95" onClick={closeMobile} />

          <nav className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-emerald-deep safe-top safe-bottom">
            <div className="flex items-center justify-between border-b border-gold/10 px-5 py-4">
              <Image
                src={BRAND.logo.src}
                alt={BRAND.logo.alt}
                width={120}
                height={120}
                className="h-12 w-auto rounded-md object-contain"
              />
              <button
                onClick={closeMobile}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6">
              {navLinks.map((link) => (
                <div key={link.label} className="border-b border-gold/5">
                  {link.children ? (
                    <>
                      <button
                        onClick={() =>
                          setMobileExpanded(mobileExpanded === link.label ? null : link.label)
                        }
                        className="flex w-full items-center justify-between py-4 text-left font-serif text-xl text-white"
                      >
                        {link.label}
                        <ChevronDown
                          className={`h-4 w-4 text-gold transition-transform duration-200 ${
                            mobileExpanded === link.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobileExpanded === link.label && (
                        <div className="overflow-hidden pb-3 pl-2">
                          {link.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              onClick={closeMobile}
                              className="block py-2.5 text-sm text-soft-gray/60 transition-colors hover:text-gold"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={closeMobile}
                      className="block py-4 font-serif text-xl text-white transition-colors hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-gold/10 p-5">
              <a
                href={`tel:${CONTACT.phone}`}
                className="flex items-center justify-center gap-2 rounded-full border border-gold/30 py-3.5 text-sm text-gold"
              >
                <Phone className="h-4 w-4" />
                {CONTACT.phoneDisplay}
              </a>
              <Button className="w-full" size="lg" onClick={closeMobile} asChild>
                <Link href="#contact">Schedule Visit</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
