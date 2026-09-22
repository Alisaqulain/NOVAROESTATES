import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { CONTACT } from "@/lib/contact";
import { BRAND } from "@/lib/brand";
import ContactForm from "@/components/sections/ContactForm";

export default function Contact({ sent = false }: { sent?: boolean }) {
  const contactItems = [
    {
      icon: MapPin,
      title: "Property Address",
      lines: [
        {
          text: CONTACT.address,
          href: CONTACT.mapsUrl,
        },
      ],
    },
    {
      icon: Phone,
      title: "Call Us",
      lines: [
        { text: CONTACT.phoneDisplay, href: `tel:${CONTACT.phone}` },
        { text: CONTACT.phoneSecondaryDisplay, href: `tel:${CONTACT.phoneSecondary}` },
      ],
    },
    {
      icon: Mail,
      title: "Email Us",
      lines: [
        { text: CONTACT.email, href: `mailto:${CONTACT.email}` },
        { text: CONTACT.emailSecondary, href: `mailto:${CONTACT.emailSecondary}` },
      ],
    },
    {
      icon: Clock,
      title: "Visit Hours",
      lines: [{ text: CONTACT.visitHours }],
    },
  ];

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/30 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Get In Touch"
          title={`Visit ${BRAND.name}`}
          description="Premium 3 BHK and 4 BHK high-rise apartments in North Bengaluru."
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-6">
            {contactItems.map((item) => (
              <div
                key={item.title}
                className="glass flex items-start gap-4 rounded-2xl p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/5">
                  <item.icon className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-white">{item.title}</h3>
                  <div className="mt-1 space-y-1">
                    {item.lines.map((line) =>
                      "href" in line && line.href ? (
                        <a
                          key={line.text}
                          href={line.href}
                          target={line.href.startsWith("http") ? "_blank" : undefined}
                          rel={line.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="block text-sm text-soft-gray/80 transition-colors hover:text-gold"
                        >
                          {line.text}
                        </a>
                      ) : (
                        <p key={line.text} className="text-sm text-soft-gray/80">
                          {line.text}
                        </p>
                      ),
                    )}
                  </div>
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

          <ContactForm sent={sent} />
        </div>
      </div>
    </section>
  );
}
