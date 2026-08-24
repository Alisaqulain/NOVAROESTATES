"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Send, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/animations/Counter";
import { CONTACT, INQUIRY_STATES } from "@/lib/contact";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Get In Touch"
          title="Visit Shriram Sahaana"
          description="Schedule a site visit or enquire about 3 BHK and 4 BHK layouts at Shriram Sahaana, Karnataka."
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-6">
            {[
              {
                icon: MapPin,
                title: "Property Address",
                detail: CONTACT.address,
              },
              {
                icon: Phone,
                title: "Call Us",
                detail: CONTACT.phoneDisplay,
                href: `tel:${CONTACT.phone}`,
              },
              {
                icon: Mail,
                title: "Email Us",
                detail: CONTACT.email,
                href: `mailto:${CONTACT.email}`,
              },
              {
                icon: Clock,
                title: "Visit Hours",
                detail: "Mon - Sun: 10:00 AM - 7:00 PM",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass flex items-start gap-4 rounded-2xl p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/5">
                  <item.icon className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-white">{item.title}</h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-1 text-sm text-soft-gray/60 transition-colors hover:text-gold"
                    >
                      {item.detail}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-soft-gray/60">{item.detail}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="flex gap-4 pt-4">
              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/30 py-3 text-sm text-gold transition-colors hover:bg-gold/10"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={`tel:${CONTACT.phone}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold py-3 text-sm text-emerald-deep transition-colors hover:bg-gold-champagne"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-strong luxury-shadow rounded-2xl p-6 sm:rounded-3xl sm:p-8 md:p-10"
          >
            <h3 className="font-serif text-2xl text-white">Send a Message</h3>
            <p className="mt-2 text-sm text-soft-gray/60">
              We will respond within 24 hours.
            </p>

            <div className="mt-8 space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                    First Name
                  </label>
                  <Input placeholder="John" required />
                </div>
                <div>
                  <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                    Last Name
                  </label>
                  <Input placeholder="Doe" required />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                  Email
                </label>
                <Input type="email" placeholder={CONTACT.email} required />
              </div>
              <div>
                <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                  Phone
                </label>
                <Input type="tel" placeholder={CONTACT.phoneDisplay} />
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                    State
                  </label>
                  <select
                    required
                    defaultValue=""
                    className="flex h-11 w-full rounded-xl border border-gold/15 bg-white/5 px-4 text-sm text-white focus:border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold/20"
                  >
                    <option value="" disabled className="bg-bg-dark">
                      Select state
                    </option>
                    {INQUIRY_STATES.map((state) => (
                      <option key={state} value={state} className="bg-bg-dark">
                        {state}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                    City / Place
                  </label>
                  <Input placeholder="Where are you enquiring from?" required />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                  Message
                </label>
                <textarea
                  className="flex min-h-[120px] w-full resize-none rounded-xl border border-gold/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-soft-gray/40 transition-colors focus:border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold/20"
                  placeholder="Tell us about your enquiry for Shriram Sahaana..."
                  required
                />
              </div>
            </div>

            <Button type="submit" size="lg" className="mt-8 w-full gap-2">
              {submitted ? "Message Sent!" : "Send Message"}
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
