"use client";

import { Phone, MessageCircle } from "lucide-react";
import Link from "next/link";
import { CONTACT } from "@/lib/contact";

export default function MobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-gold/15 bg-bg-dark/95 shadow-[0_-8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl safe-bottom md:hidden">
      <div className="flex gap-2.5 p-3">
        <a
          href={`tel:${CONTACT.phone}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-sm font-semibold text-emerald-deep active:scale-[0.98] transition-transform"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <Link
          href="#contact"
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/40 bg-gold/5 py-3.5 text-sm font-medium text-gold active:scale-[0.98] transition-transform"
        >
          <MessageCircle className="h-4 w-4" />
          Enquire
        </Link>
      </div>
    </div>
  );
}
