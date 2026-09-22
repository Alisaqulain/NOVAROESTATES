"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { CONTACT } from "@/lib/contact";
import { useBodyScrollLock } from "@/hooks/useMediaQuery";

type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export default function MobileNav({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useBodyScrollLock(open);

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  return (
    <>
      <button
        className="relative z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-gold/20 text-white transition-colors hover:border-gold/40 lg:hidden"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        {open ? (
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        ) : (
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M4 5h16" />
            <path d="M4 12h16" />
            <path d="M4 19h16" />
          </svg>
        )}
      </button>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-bg-dark/95" onClick={close} />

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
                onClick={close}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20"
                aria-label="Close menu"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6">
              {links.map((link) => (
                <div key={link.label} className="border-b border-gold/5">
                  {link.children ? (
                    <>
                      <button
                        onClick={() =>
                          setExpanded(expanded === link.label ? null : link.label)
                        }
                        className="flex w-full items-center justify-between py-4 text-left font-serif text-xl text-white"
                      >
                        {link.label}
                        <svg
                          className={`h-4 w-4 text-gold transition-transform duration-200 ${
                            expanded === link.label ? "rotate-180" : ""
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                      {expanded === link.label && (
                        <div className="overflow-hidden pb-3 pl-2">
                          {link.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              onClick={close}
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
                      onClick={close}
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
                {CONTACT.phoneDisplay}
              </a>
              <Link
                href="#contact"
                onClick={close}
                className="flex w-full items-center justify-center rounded-full bg-gold py-3.5 text-sm font-medium text-emerald-deep"
              >
                Schedule Visit
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
