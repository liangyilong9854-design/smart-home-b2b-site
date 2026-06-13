import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { FAQSection } from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "FAQ for Smart Home B2B Buyers",
  description:
    "Answers about OEM, ODM, MOQ, samples, packaging customization, smart home project orders, and product line planning."
};

export default function FAQPage() {
  return (
    <>
      <section className="bg-slate-50 py-16">
        <div className="container">
          <h1 className="text-4xl font-bold text-slate-950 md:text-5xl">FAQ for Smart Home B2B Buyers</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Answers about product selection, OEM/ODM, MOQ, samples, packaging, smart home projects, and order follow-up.
          </p>
        </div>
      </section>
      <FAQSection />
      <CTASection />
    </>
  );
}
