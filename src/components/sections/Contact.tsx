"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, MessageCircle, Send, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/animations/Counter";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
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
          title="Begin Your Journey"
          description="Schedule a private consultation with our luxury property specialists."
        />

        <div ref={ref} className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {[
              {
                icon: MapPin,
                title: "Visit Our Showroom",
                detail: "Novaro House, Altamount Road, Mumbai 400026",
              },
              {
                icon: Phone,
                title: "Call Us",
                detail: "+91 98765 43210",
                href: "tel:+919876543210",
              },
              {
                icon: Mail,
                title: "Email Us",
                detail: "concierge@novaroestates.com",
                href: "mailto:concierge@novaroestates.com",
              },
              {
                icon: Clock,
                title: "Office Hours",
                detail: "Mon - Sat: 10:00 AM - 7:00 PM",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="glass flex items-start gap-4 rounded-2xl p-6 transition-all hover:border-gold/30"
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
                      data-cursor="pointer"
                    >
                      {item.detail}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-soft-gray/60">{item.detail}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <div className="flex gap-4 pt-4">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/30 py-3 text-sm text-gold transition-all hover:bg-gold/10"
                data-cursor="pointer"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href="tel:+919876543210"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold py-3 text-sm text-emerald-deep transition-all hover:bg-gold-champagne"
                data-cursor="pointer"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="glass-strong luxury-shadow rounded-2xl p-6 sm:rounded-3xl sm:p-8 md:p-10"
          >
            <h3 className="font-serif text-2xl text-white">Send a Message</h3>
            <p className="mt-2 text-sm text-soft-gray/60">
              Our team will respond within 24 hours.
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
                <Input type="email" placeholder="john@example.com" required />
              </div>
              <div>
                <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                  Phone
                </label>
                <Input type="tel" placeholder="+91 98765 43210" />
              </div>
              <div>
                <label className="mb-2 block text-xs tracking-wider text-gold/80 uppercase">
                  Message
                </label>
                <textarea
                  className="flex min-h-[120px] w-full rounded-xl border border-gold/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-soft-gray/40 backdrop-blur-sm transition-all focus:border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold/20 resize-none"
                  placeholder="Tell us about your property requirements..."
                  required
                />
              </div>
            </div>

            <Button type="submit" size="lg" className="mt-8 w-full gap-2" data-cursor="pointer">
              {submitted ? "Message Sent!" : "Send Message"}
              <Send className="h-4 w-4" />
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
