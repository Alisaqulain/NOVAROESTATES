"use client";

import Image from "next/image";
import { BRAND } from "@/lib/brand";
import { CONTACT } from "@/lib/contact";
import Link from "next/link";
import {
  Share2,
  Globe,
  AtSign,
  MessageSquare,
  ArrowUpRight,
  Mail,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const footerLinks = {
  Properties: [
    { label: "Featured Listings", href: "#properties" },
    { label: "Villas", href: "#categories" },
    { label: "Penthouses", href: "#categories" },
    { label: "Commercial", href: "#categories" },
  ],
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Our Projects", href: "#projects" },
    { label: "Awards", href: "#awards" },
    { label: "Careers", href: "#" },
  ],
  Resources: [
    { label: "Investment Calculator", href: "#calculator" },
    { label: "Market Insights", href: "#" },
    { label: "FAQ", href: "#faq" },
    { label: "Blog", href: "#" },
  ],
};

const socialLinks = [
  { icon: Share2, href: "#", label: "Instagram" },
  { icon: Globe, href: "#", label: "LinkedIn" },
  { icon: AtSign, href: "#", label: "Twitter" },
  { icon: MessageSquare, href: "#", label: "Facebook" },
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
                alt={BRAND.logo.alt}
                width={BRAND.logo.width}
                height={BRAND.logo.height}
                className="h-12 w-auto max-w-[140px] rounded-md object-contain sm:h-14"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-soft-gray/50 sm:mt-6">
              {BRAND.name} — premium apartments at Nagenahalli Gate, Doddaballapur
              Road, Bangalore. E703 available for viewing and immediate move-in.
            </p>

            <div className="mt-6 space-y-2 text-sm text-soft-gray/50">
              <p>{CONTACT.address}</p>
              <p>
                <a href={`tel:${CONTACT.phone}`} className="hover:text-gold transition-colors">
                  {CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-gold transition-colors">
                  {CONTACT.email}
                </a>
              </p>
            </div>

            <div className="mt-8">
              <p className="text-xs tracking-wider text-gold uppercase mb-3">
                Newsletter
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input type="email" placeholder="Your email" className="flex-1" />
                <Button size="icon" variant="default" className="shrink-0 self-end sm:self-auto">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>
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
                      className="group flex items-center gap-1 text-sm text-soft-gray/50 transition-colors hover:text-gold"
                      data-cursor="pointer"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100" />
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
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/15 text-soft-gray/50 transition-colors hover:border-gold/40 hover:text-gold"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <div className="flex gap-6 text-xs text-soft-gray/40">
            <Link href="#" className="hover:text-gold transition-colors" data-cursor="pointer">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-gold transition-colors" data-cursor="pointer">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
