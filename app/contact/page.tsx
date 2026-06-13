import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Send a B2B smart home product inquiry and share your target market, sales channel, product interest, and customization needs."
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-slate-50 py-16">
        <div className="container">
          <h1 className="text-4xl font-bold text-slate-950 md:text-5xl">Contact Us</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Please tell us your target market, sales channel, product category, estimated quantity, and customization
            needs. We will help you match suitable smart home product options.
          </p>
        </div>
      </section>
      <section className="py-16">
        <div className="container grid gap-8 lg:grid-cols-[1fr_0.75fr]">
          <ContactForm />
          <aside className="grid gap-5">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h2 className="text-2xl font-bold text-slate-950">Direct Contact</h2>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`} className="focus-ring rounded-md bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800">
                  WhatsApp CTA
                </a>
                <a href={`mailto:${siteConfig.email}`} className="focus-ring rounded-md bg-white px-5 py-3 text-sm font-bold text-blue-800 ring-1 ring-blue-200 hover:bg-blue-50">
                  Email CTA
                </a>
              </div>
            </div>
            <Info title="Company Information" text={`${siteConfig.companyName} | ${siteConfig.address}`} />
            <Info title="Business Hours" text={siteConfig.businessHours} />
            <Info title="Contact Reminder" text="Share your country, company type, sales channel, product interest, estimated quantity, and packaging needs for a clearer recommendation." />
            <div className="rounded-lg bg-blue-50 p-6">
              <h2 className="text-xl font-bold text-slate-950">Need product line support?</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">We can help organize smart switches, plugs, sensors, lighting, locks, panels, and cameras into a suitable product mix.</p>
              <div className="mt-5">
                <ButtonLink href="/products" variant="secondary">View Product Line</ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Info({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-bold text-slate-950">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
    </div>
  );
}
