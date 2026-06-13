import type { Metadata } from "next";
import { CategoryCard, ProductCard } from "@/components/Cards";
import { CTASection } from "@/components/CTASection";
import { SectionTitle } from "@/components/SectionTitle";
import { categories, products } from "@/lib/products";
import { solutionPackages } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Smart Home Products for Modern Living Spaces",
  description:
    "Explore smart home products for importers, distributors, brand owners, contractors, and project buyers building smart home product lines."
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-slate-50 py-16">
        <div className="container">
          <h1 className="max-w-4xl text-4xl font-bold text-slate-950 md:text-5xl">Smart Home Products for Modern Living Spaces</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            These products are suitable for importers, distributors, brand owners, contractors, and project buyers who
            want to build smart home product lines for different markets and sales channels.
          </p>
        </div>
      </section>
      <section className="py-16">
        <div className="container">
          <SectionTitle eyebrow="Categories" title="Product Categories" text="Choose a category to review application scenarios, suitable buyers, and recommended products." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => <CategoryCard key={category.slug} category={category} />)}
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-16">
        <div className="container">
          <SectionTitle eyebrow="Product lines" title="Featured Product Lines" text="Use these examples to start planning a smart living product mix for your channel." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 8).map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="container">
          <SectionTitle
            eyebrow="Support"
            title="Product Selection Support"
            text="We can help you select suitable products, compare options, build a product line, customize packaging, prepare samples, support bulk orders, and coordinate supplier follow-up."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {solutionPackages.map((solution) => (
              <a key={solution.slug} href={`/solutions/${solution.slug}`} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-200 hover:bg-blue-50">
                <h3 className="font-bold text-slate-950">{solution.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{solution.mix.join(", ")}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Build a product line around your market, not a generic catalog."
        text="Share your target country, channel, buyer type, and preferred categories. We will help narrow the options into a practical smart living product mix."
        buttonText="Build My Product Line"
      />
    </>
  );
}
