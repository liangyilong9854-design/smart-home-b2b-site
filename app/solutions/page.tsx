import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { SectionTitle } from "@/components/SectionTitle";
import { solutionPackages } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Smart Home Solutions for Homes, Hotels, Apartments, and Projects",
  description:
    "Smart living product solutions for residential, apartment, hotel, office, rental property, and smart building project buyers."
};

export default function SolutionsPage() {
  return (
    <>
      <section className="bg-slate-50 py-16">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-4xl font-bold text-slate-950 md:text-5xl">Smart Home Solutions Built Around Real Application Scenarios</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              We help B2B buyers build product combinations for homes, apartments, hotels, offices, rental properties,
              and smart building projects.
            </p>
          </div>
          <PlaceholderImage label="Solution application image" className="min-h-80" />
        </div>
      </section>
      <section className="py-16">
        <div className="container">
          <SectionTitle
            eyebrow="Solutions"
            title="Product Combination Support for Different Markets"
            text="Each solution can be adjusted according to your target market, budget level, sales channel, packaging plan, and project requirements."
          />
          <div className="mt-10 grid gap-6">
            {solutionPackages.map((solution) => (
              <article key={solution.title} className="grid gap-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[0.8fr_1.2fr]">
                <PlaceholderImage label={solution.title} className="min-h-64" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-950">{solution.title}</h2>
                  <p className="mt-4 leading-8 text-slate-600">{solution.painPoints}</p>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <Small title="Recommended Product Mix" text={solution.mix.join(", ")} />
                    <Small title="Suitable Buyers" text={solution.buyers} />
                    <Small title="Customizable Support" text={solution.customization} />
                    <div className="flex items-end">
                      <ButtonLink href={`/solutions/${solution.slug}`}>View Solution</ButtonLink>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Share your project type and target market."
        text="We will help match product categories, sample options, and packaging direction for the solution you want to build."
        buttonText="Submit Project Requirements"
      />
    </>
  );
}

function Small({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-md bg-slate-50 p-4">
      <h3 className="text-sm font-bold uppercase text-blue-700">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
    </div>
  );
}
