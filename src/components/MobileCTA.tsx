"use client";

import { Phone, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function MobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 flex gap-2 border-t border-gold/10 bg-bg-dark/95 p-3 backdrop-blur-xl md:hidden">
      <a
        href="tel:+919876543210"
        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold py-3 text-sm font-medium text-emerald-deep"
      >
        <Phone className="h-4 w-4" />
        Call
      </a>
      <Link
        href="#contact"
        className="flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/30 py-3 text-sm text-gold"
      >
        <MessageCircle className="h-4 w-4" />
        Enquire
      </Link>
    </div>
  );
}
