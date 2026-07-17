"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { BRAND } from "@/lib/brand";
import Link from "next/link";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBodyScrollLock } from "@/hooks/useMediaQuery";

const navLinks = [
  {
    label: "Properties",
    href: "#properties",
    children: [
      { label: "Featured Listings", href: "#properties" },
      { label: "Villas", href: "#categories" },
      { label: "Penthouses", href: "#categories" },
      { label: "Commercial", href: "#categories" },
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
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 1.2, ease: [0.76, 0, 0.24, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 safe-top transition-all duration-500 ${
          scrolled || mobileOpen
            ? "glass-strong py-2.5 shadow-lg md:py-3"
            : "bg-transparent py-3 md:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="relative z-10 shrink-0" data-cursor="pointer" onClick={closeMobile}>
            <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
              <Image
                src={BRAND.logo.src}
                alt={BRAND.logo.alt}
                width={BRAND.logo.width}
                height={BRAND.logo.height}
                priority
                className="h-9 w-auto max-w-[110px] rounded-md object-contain sm:h-10 sm:max-w-[130px] md:h-12 md:max-w-none"
              />
            </motion.div>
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
                  data-cursor="pointer"
                >
                  {link.label}
                  {link.children && <ChevronDown className="h-3 w-3 opacity-60" />}
                  <span className="absolute bottom-0 left-4 right-4 h-[1px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                </Link>

                <AnimatePresence>
                  {link.children && activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-56 overflow-hidden rounded-2xl glass-strong luxury-shadow"
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-5 py-3 text-sm text-soft-gray/80 transition-all hover:bg-gold/10 hover:text-gold hover:pl-7"
                          data-cursor="pointer"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="tel:+919876543210"
              className="flex items-center gap-2 text-sm text-soft-gray/70 transition-colors hover:text-gold"
              data-cursor="pointer"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden xl:inline">+91 98765 43210</span>
            </Link>
            <Button variant="outline" size="sm" data-cursor="pointer">
              Schedule Visit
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
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-bg-dark/95 backdrop-blur-xl" onClick={closeMobile} />

            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-emerald-deep/98 safe-top safe-bottom"
            >
              <div className="flex items-center justify-between border-b border-gold/10 px-5 py-4">
                <Image
                  src={BRAND.logo.src}
                  alt={BRAND.logo.alt}
                  width={120}
                  height={120}
                  className="h-10 w-auto rounded-md object-contain"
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
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="border-b border-gold/5"
                  >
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
                            className={`h-4 w-4 text-gold transition-transform ${
                              mobileExpanded === link.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileExpanded === link.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pb-3 pl-2"
                            >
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
                            </motion.div>
                          )}
                        </AnimatePresence>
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
                  </motion.div>
                ))}
              </div>

              <div className="space-y-3 border-t border-gold/10 p-5">
                <a
                  href="tel:+919876543210"
                  className="flex items-center justify-center gap-2 rounded-full border border-gold/30 py-3.5 text-sm text-gold"
                >
                  <Phone className="h-4 w-4" />
                  +91 98765 43210
                </a>
                <Button className="w-full" size="lg" onClick={closeMobile}>
                  Schedule Visit
                </Button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
