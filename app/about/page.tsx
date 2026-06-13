import type { Metadata } from "next";
import { FeatureCard } from "@/components/Cards";
import { CTASection } from "@/components/CTASection";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { SectionTitle } from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "About Smart Living Solutions",
  description:
    "A smart living product selection partner helping B2B buyers compare categories, plan product lines, and prepare suitable smart home product mixes."
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-slate-50 py-16">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-4xl font-bold text-slate-950 md:text-5xl">A Practical Smart Home Product Selection Partner</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              We help B2B buyers turn broad smart home ideas into practical product choices. Our work focuses on product
              line planning, category comparison, packaging direction, sample preparation, and order follow-up for
              importers, distributors, brand owners, contractors, and project buyers.
            </p>
          </div>
          <PlaceholderImage label="About us image placeholder" className="min-h-80" />
        </div>
      </section>
      <section className="py-16">
        <div className="container">
          <SectionTitle eyebrow="What we do" title="Support for Buyers Who Need More Than a Catalog" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["Product Selection", "We help buyers compare smart switches, plugs, sensors, lighting, locks, panels, and cameras against real market needs."],
              ["Product Line Planning", "We organize single products into clearer product lines for retail channels, distributors, project buyers, and solution providers."],
              ["Buyer Fit", "We work with importers, distributors, brand owners, contractors, project buyers, and smart home solution teams."],
              ["Sample Preparation", "We help narrow down sample models, packaging direction, application scenarios, and follow-up questions before bulk purchasing."],
              ["Working Process", "We start with your target market, sales channel, application scenario, product interest, and customization needs."],
              ["Different Approach", "We focus on smart living scenarios and product combinations instead of presenting a long, unfocused product catalog."]
            ].map(([title, text]) => (
              <FeatureCard key={title} title={title} text={text} />
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Share your market, channel, and product direction."
        text="We will help you turn that information into a practical smart home product mix for samples, packaging, or project matching."
        buttonText="Build My Product Line"
      />
    </>
  );
}
