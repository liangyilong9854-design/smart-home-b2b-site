import { faqs } from "@/lib/faq";
import { SectionTitle } from "./SectionTitle";

export function FAQSection({ limit }: { limit?: number }) {
  const items = limit ? faqs.slice(0, limit) : faqs;

  return (
    <section className="py-16">
      <div className="container">
        <SectionTitle
          eyebrow="FAQ"
          title="Common Questions from B2B Buyers"
          text="Clear answers about product selection, samples, customization, packaging, and order follow-up."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div key={item.question} className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="font-bold text-slate-950">{item.question}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
