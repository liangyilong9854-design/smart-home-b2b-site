import { ButtonLink } from "@/components/ButtonLink";
import { CategoryCard, FeatureCard, ProductCard } from "@/components/Cards";
import { CTASection } from "@/components/CTASection";
import { FAQSection } from "@/components/FAQSection";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { SectionTitle } from "@/components/SectionTitle";
import { categories, products } from "@/lib/products";
import { scenarios, solutionPackages, supportProcess } from "@/lib/solutions";

const homeCategoryDescriptions: Record<string, string> = {
  "smart-switches": "Lighting control products for homes, apartments, hotels, and smart living projects.",
  "smart-plugs": "Entry-level smart products for retail starter kits, appliance control, and rental property upgrades.",
  "smart-sensors": "Automation and safety products for lighting control, security monitoring, and energy-saving solutions.",
  "smart-lighting": "Lighting products for comfortable homes, hotels, apartments, and modern smart living spaces.",
  "smart-door-locks": "Access control products for apartments, hotels, rental properties, and residential projects.",
  "smart-control-panels": "Central control interfaces for lighting, scenes, security, and connected smart spaces.",
  "smart-security-cameras": "Monitoring products for homes, offices, rental properties, and smart building projects."
};

export default function HomePage() {
  return (
    <>
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-blue-700">B2B SMART HOME PRODUCT LINE PARTNER</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-950 md:text-6xl">
              Smart Home Product Lines Built for Your Market
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              We help importers, distributors, brand owners, and project buyers build practical smart home product lines
              for homes, apartments, hotels, offices, and smart building projects - from product planning and packaging
              options to sample coordination and order follow-up.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/products">Explore Product Lines</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Build My Product Line</ButtonLink>
              <ButtonLink href="/contact" variant="ghost">Tell Us Your Market</ButtonLink>
            </div>
          </div>
          <PlaceholderImage label="Hero smart living scene" className="min-h-96" />
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <SectionTitle
            eyebrow="Scenarios"
            title="Smart Living Scenarios"
            text="Product selection starts with the space, the user, and the business model. These scenarios help buyers build more practical smart home product lines."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {scenarios.map((scenario) => (
              <FeatureCard key={scenario.title} title={scenario.title} text={scenario.text} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-50 py-16">
        <div className="container">
          <SectionTitle
            eyebrow="Selection support"
            title="Solution-Based Product Selection"
            text="We do not only offer single products. We help buyers compare categories and build product combinations for their markets, sales channels, and project needs."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {solutionPackages.slice(0, 5).map((solution) => (
              <div key={solution.title} className="rounded-lg border border-blue-100 bg-white p-6">
                <h3 className="text-lg font-bold text-slate-950">{solution.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{solution.painPoints}</p>
                <p className="mt-4 text-sm font-semibold text-blue-800">{solution.mix.join(" + ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <SectionTitle
            eyebrow="PRODUCT LINES"
            title="Smart Home Product Categories for Product Line Planning"
            text="Explore practical smart home categories that can be used as single product lines or combined into complete smart living solutions for different markets."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.slug} category={category} description={homeCategoryDescriptions[category.slug]} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container">
          <SectionTitle
            eyebrow="WHY WORK WITH US"
            title="Practical B2B Support Beyond a Product Catalog"
            text="We help buyers plan, select, combine, and follow up smart home product lines based on their market, sales channel, and project requirements."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              [
                "Market-Oriented Product Planning",
                "We do not only list products. We help you think about which smart home products fit your target market, customer budget, sales channel, and application scenario."
              ],
              [
                "Product Line Combination",
                "We help buyers combine smart switches, plugs, sensors, lighting, locks, panels, and cameras into practical product lines for retail, distribution, or project use."
              ],
              [
                "OEM/ODM Coordination",
                "We support logo, packaging, model selection, sample confirmation, and basic customization communication according to your order plan and market positioning."
              ],
              [
                "Packaging Support",
                "From retail packaging to project packaging, we help prepare suitable packaging directions for different sales channels and buyer requirements."
              ],
              [
                "Sample and Order Follow-Up",
                "We help follow up sample preparation, product confirmation, packaging details, and bulk order communication so buyers can move forward more efficiently."
              ],
              [
                "Different Product Mix for Different Markets",
                "A hotel project, apartment package, retail starter kit, and distributor product line should not use the same product mix. We help match products by business model."
              ]
            ].map(([title, text]) => (
              <FeatureCard key={title} title={title} text={text} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionTitle
              eyebrow="OEM/ODM"
              title="OEM/ODM and Packaging Support"
              text="We can coordinate product selection, sample preparation, logo customization, retail packaging, project packaging, and bulk order support."
            />
            <div className="mt-8 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
              {["Logo customization", "Packaging design coordination", "Market-specific recommendations", "Sample preparation", "Bulk order support", "Retail packaging options"].map((item) => (
                <span key={item} className="rounded-md bg-slate-50 p-3 font-semibold">{item}</span>
              ))}
            </div>
          </div>
          <PlaceholderImage label="Packaging and sample support" className="min-h-80" />
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container">
          <SectionTitle eyebrow="Featured" title="Featured Product Lines" text="Selected products that can be used to build starter lines, project packages, and retail-ready smart home mixes." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <SectionTitle eyebrow="Process" title="Buyer Support Process" text="A clear working flow helps samples, packaging, and bulk orders move with less friction." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {supportProcess.map((step, index) => (
              <div key={step} className="rounded-lg border border-slate-200 p-6">
                <span className="text-sm font-bold text-blue-700">Step {index + 1}</span>
                <h3 className="mt-3 font-bold text-slate-950">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection limit={6} />
      <CTASection
        title="Need a clearer product direction for your market?"
        text="Tell us your sales channel, target buyers, and preferred smart home categories. We will help shape a practical product line for samples or project discussion."
        buttonText="Get Product Suggestions"
      />
    </>
  );
}
