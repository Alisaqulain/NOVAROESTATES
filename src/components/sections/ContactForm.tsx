import { redirect } from "next/navigation";
import { Input } from "@/components/ui/input";
import { CONTACT, INQUIRY_STATES } from "@/lib/contact";
import { BRAND } from "@/lib/brand";

async function submitInquiry() {
  "use server";
  redirect("/?sent=1#contact");
}

export default function ContactForm({ sent = false }: { sent?: boolean }) {
  return (
    <form
      action={submitInquiry}
      className="glass-strong luxury-shadow rounded-2xl p-6 sm:rounded-3xl sm:p-8 md:p-10"
    >
      <h3 className="font-serif text-2xl text-white">Send a Message</h3>
      <p className="mt-2 text-sm text-soft-gray/80">
        {sent ? "Message sent. We will respond within 24 hours." : "We will respond within 24 hours."}
      </p>

      <div className="mt-8 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="firstName" className="mb-2 block text-xs tracking-wider text-gold uppercase">
              First Name
            </label>
            <Input id="firstName" placeholder="John" required name="firstName" autoComplete="given-name" />
          </div>
          <div>
            <label htmlFor="lastName" className="mb-2 block text-xs tracking-wider text-gold uppercase">
              Last Name
            </label>
            <Input id="lastName" placeholder="Doe" required name="lastName" autoComplete="family-name" />
          </div>
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-xs tracking-wider text-gold uppercase">
            Email
          </label>
          <Input id="email" type="email" placeholder={CONTACT.email} required name="email" autoComplete="email" />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-xs tracking-wider text-gold uppercase">
            Phone
          </label>
          <Input id="phone" type="tel" placeholder={CONTACT.phoneDisplay} name="phone" autoComplete="tel" />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="state" className="mb-2 block text-xs tracking-wider text-gold uppercase">
              State
            </label>
            <select
              id="state"
              required
              name="state"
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
            <label htmlFor="city" className="mb-2 block text-xs tracking-wider text-gold uppercase">
              City / Place
            </label>
            <Input id="city" placeholder="Where are you enquiring from?" required name="city" />
          </div>
        </div>
        <div>
          <label htmlFor="message" className="mb-2 block text-xs tracking-wider text-gold uppercase">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            className="flex min-h-[120px] w-full resize-none rounded-xl border border-gold/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-soft-gray/70 transition-colors focus:border-gold/40 focus:outline-none focus:ring-2 focus:ring-gold/20"
            placeholder={`Tell us about your enquiry for ${BRAND.name}...`}
            required
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex h-14 w-full items-center justify-center rounded-full bg-gold px-10 text-base font-medium text-emerald-deep transition-colors hover:bg-gold-champagne max-md:h-12 max-md:text-sm"
      >
        {sent ? "Message Sent!" : "Send Message"}
      </button>
    </form>
  );
}
