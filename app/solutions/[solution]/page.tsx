import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ButtonLink } from "@/components/ButtonLink";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { SectionTitle } from "@/components/SectionTitle";
import { categories, getCategory } from "@/lib/products";
import { getSolution, solutionPackages } from "@/lib/solutions";

type Props = { params: Promise<{ solution: string }> };

export function generateStaticParams() {
  return solutionPackages.map((solution) => ({ solution: solution.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { solution: slug } = await params;
  const solution = getSolution(slug);
  return {
    title: solution ? `${solution.h1} for B2B Smart Home Projects` : "Smart Home Solution",
    description: solution?.intro ?? "Smart home solution detail page for B2B product selection and project matching."
  };
}

export default async function SolutionDetailPage({ params }: Props) {
  const { solution: slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const relatedCategories = solution.relatedCategories
    .map((categorySlug) => getCategory(categorySlug))
    .filter((category): category is (typeof categories)[number] => Boolean(category));

  return (
    <>
      <Breadcrumb items={[{ label: "Solutions", href: "/solutions" }, { label: solution.title }]} />
      <section className="bg-slate-50 py-14">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-4xl font-bold text-slate-950 md:text-5xl">{solution.h1}</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">{solution.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Submit Project Requirements</ButtonLink>
              <ButtonLink href="/products" variant="secondary">Request Product Matching</ButtonLink>
            </div>
          </div>
          <PlaceholderImage label={solution.title} className="min-h-80" />
        </div>
      </section>

      <section className="py-16">
        <div className="container grid gap-6 lg:grid-cols-3">
          <InfoList title="Buyer Type" items={solution.buyerTypes} />
          <InfoList title="Common Buyer Needs" items={solution.needs} />
          <InfoList title="Suggested Product Mix" items={solution.mix} />
        </div>
      </section>

      <section className="bg-blue-50 py-16">
        <div className="container grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle
              title="Project Scenario"
              text="This solution can be adjusted around the building type, room plan, user role, installation stage, and sales channel."
            />
            <div className="mt-6 grid gap-3">
              {solution.scenarios.map((scenario) => (
                <div key={scenario} className="rounded-md bg-white p-4 font-semibold text-slate-800">
                  {scenario}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-blue-100 bg-white p-6">
            <h2 className="text-2xl font-bold text-slate-950">Customization Options</h2>
            <p className="mt-4 leading-8 text-slate-600">{solution.customization}</p>
            <ul className="mt-5 grid gap-3 text-slate-600">
              {solution.customizationOptions.map((item) => <li key={item}>- {item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container grid gap-6 lg:grid-cols-2">
          <InfoList title="What Buyers Should Prepare Before Inquiry" items={getProjectPreparation(solution.slug)} />
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-950">How We Narrow Down the Product Match</h2>
            <p className="mt-4 leading-8 text-slate-600">
              We start with the project type, target market, product categories, installation environment, and sample
              goals. From there, the product mix can be adjusted for budget level, packaging needs, and how the buyer
              plans to present the solution to customers or project teams.
            </p>
            <div className="mt-6">
              <ButtonLink href="/contact" variant="secondary">Tell Us Your Market</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container">
          <SectionTitle
            eyebrow="Product Categories"
            title="Related Product Categories"
            text="Review related product categories and product detail pages to plan samples, packaging, and project product combinations."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {relatedCategories.map((category) => (
              <article key={category.slug} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-bold text-slate-950">{category.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{category.intro}</p>
                <a href={`/products/${category.slug}`} className="mt-5 inline-flex text-sm font-bold text-blue-700 hover:text-blue-900">
                  View Category
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <SectionTitle eyebrow="FAQ" title={`${solution.title} FAQ`} text="Short answers for B2B buyers comparing product combinations, samples, customization, and project needs." />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {solution.faq.map((item) => (
              <article key={item.question} className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-bold text-slate-950">{item.question}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-700 py-16 text-white">
        <div className="container rounded-lg border border-slate-200 bg-white p-8">
          <h2 className="text-3xl font-bold text-slate-950">Submit Your Target Market and Project Needs</h2>
          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            Share your target market, project type, preferred product categories, sample needs, packaging direction, and
            expected order plan. We will help you match suitable smart home products and build a practical product mix.
          </p>
          <div className="mt-7">
            <ButtonLink href="/contact">Submit Project Requirements</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

function getProjectPreparation(slug: string) {
  const shared = ["Target country or region", "Project type and room list", "Preferred product categories", "Sample plan and expected decision timeline", "Packaging, logo, or documentation needs"];
  const projectNotes: Record<string, string> = {
    "residential-smart-living": "Sales channel, starter kit idea, and local customer budget range",
    "apartment-smart-home": "Number of units, access control needs, and common area requirements",
    "hotel-smart-control": "Room type, sample room plan, guest control needs, and installation schedule",
    "office-smart-automation": "Office layout, lighting zones, meeting room needs, and monitoring areas",
    "rental-property-smart-upgrade": "Property type, lock management method, and tenant turnover scenario",
    "smart-building-project": "Building zones, installation phases, product category priority, and project timeline"
  };
  return [...shared, projectNotes[slug] ?? "Project scope and installation requirements"];
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-950">{title}</h2>
      <ul className="mt-5 grid gap-3 text-slate-600">
        {items.map((item) => <li key={item}>- {item}</li>)}
      </ul>
    </div>
  );
}
