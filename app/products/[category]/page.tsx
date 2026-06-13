import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ButtonLink } from "@/components/ButtonLink";
import { ProductCard } from "@/components/Cards";
import { CTASection } from "@/components/CTASection";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { SectionTitle } from "@/components/SectionTitle";
import { categories, getCategory, getProductsByCategory } from "@/lib/products";
import { solutionPackages } from "@/lib/solutions";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  return {
    title: category ? `${category.name} for Homes, Apartments, Hotels and Smart Projects` : "Product Category",
    description: category
      ? `${category.name} product selection support for importers, distributors, brand owners, contractors, and project buyers.`
      : "Smart home product category page."
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const categoryProducts = getProductsByCategory(category.slug);
  const commonApplications = ["Homes", "Apartments", "Hotels", "Offices", "Rental properties", "Smart building projects"];
  const suitableBuyers = ["Importers", "Distributors", "Brand owners", "Contractors", "Project buyers", "Smart home solution providers"];
  const productTypes = getRecommendedTypes(category.slug);
  const relatedSolutions = solutionPackages.filter((solution) => solution.relatedCategories.includes(category.slug)).slice(0, 3);
  const faq = getCategoryFaq(category.name);

  return (
    <>
      <Breadcrumb items={[{ label: "Products", href: "/products" }, { label: category.name }]} />
      <section className="bg-slate-50 py-14">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-4xl font-bold text-slate-950 md:text-5xl">{category.name} for Homes, Apartments, Hotels and Smart Projects</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              {category.name} help B2B buyers shape practical smart living offers for homes, apartments, hotels,
              offices, rental properties, and smart building projects. Use this page to understand where the category
              fits, how it connects with other products, and what to prepare before requesting product matching.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {suitableBuyers.slice(0, 4).map((buyer) => <span key={buyer} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-blue-800">{buyer}</span>)}
            </div>
          </div>
          <PlaceholderImage label={`${category.name} category image`} className="min-h-80" />
        </div>
      </section>
      <section className="py-16">
        <div className="container grid gap-6 lg:grid-cols-3">
          <InfoList title="Application Scenarios" items={commonApplications} />
          <InfoList title="Suitable Buyers" items={suitableBuyers} />
          <InfoList title="Recommended Product Types" items={productTypes} />
        </div>
      </section>
      <section className="bg-blue-50 py-16">
        <div className="container grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <SectionTitle title="How This Category Works with Other Smart Home Products" text={category.lineBuilder} />
            <p className="mt-5 leading-8 text-slate-600">
              Buyers can keep {category.name.toLowerCase()} as a focused product line or connect it with sensors,
              lighting, control panels, door locks, plugs, and cameras. The right mix depends on the target user, local
              installation habits, sales channel, packaging plan, and how the sample set will be presented.
            </p>
          </div>
          <div className="rounded-lg border border-blue-100 bg-white p-6">
            <h2 className="text-2xl font-bold text-slate-950">Related Solution Pages</h2>
            <div className="mt-5 grid gap-3">
              {relatedSolutions.map((solution) => (
                <ButtonLink key={solution.slug} href={`/solutions/${solution.slug}`} variant="secondary">
                  {solution.title}
                </ButtonLink>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="container grid gap-6 lg:grid-cols-2">
          <InfoList title="Buyer Type / Suggested Product Mix" items={getBuyerMix(category.slug)} />
          <InfoList title="What Buyers Should Prepare Before Inquiry" items={getInquiryPreparation(category.slug)} />
        </div>
      </section>
      <section className="bg-slate-50 py-16">
        <div className="container">
          <SectionTitle eyebrow="Product List" title={`Recommended ${category.name}`} text="Review example models, then share your target market and channel so the product mix can be narrowed down for samples or project use." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {categoryProducts.map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="container">
          <SectionTitle eyebrow="FAQ" title={`${category.name} Buyer Questions`} text="Short answers to common B2B questions about product selection, customization, and project matching." />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {faq.map((item) => (
              <article key={item.question} className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-bold text-slate-950">{item.question}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTASection buttonText="Get Product Suggestions" />
    </>
  );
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

function getRecommendedTypes(slug: string) {
  const types: Record<string, string[]> = {
    "smart-switches": ["Wi-Fi touch switches", "Zigbee scene switches", "Multi-gang wall switches", "Scene controllers", "Neutral and non-neutral wire options"],
    "smart-plugs": ["Energy monitoring plugs", "Compact Wi-Fi plugs", "Regional plug type options", "Timer control plugs", "Starter kit plug packs"],
    "smart-sensors": ["Motion sensors", "Door and window sensors", "Presence sensors", "Safety alert sensors", "Automation trigger sensors"],
    "smart-lighting": ["Smart LED bulbs", "RGB light strips", "Scene lighting products", "Dimmable lighting options", "Lighting bundle products"],
    "smart-door-locks": ["Fingerprint smart locks", "App managed locks", "PIN and card access locks", "Apartment lock options", "Project access packages"],
    "smart-control-panels": ["Wall-mounted control panels", "Gateway control panels", "Scene control panels", "Room control interfaces", "Smart apartment panels"],
    "smart-security-cameras": ["Indoor cameras", "Outdoor Wi-Fi cameras", "Motion alert cameras", "Two-way audio camera options", "Property monitoring cameras"]
  };
  return types[slug] ?? ["Entry models", "Project models", "Retail packaging options", "OEM options"];
}

function getBuyerMix(slug: string) {
  const mixes: Record<string, string[]> = {
    "smart-switches": ["Importers: touch switches, scene switches, and matching sensors", "Project buyers: switches, control panels, and lighting products", "Brand owners: two to four switch models with consistent packaging"],
    "smart-plugs": ["Retail channel buyers: compact plugs and energy monitoring plugs", "Distributors: regional plug types with starter kit packaging", "Brand owners: single-pack and multi-pack options"],
    "smart-sensors": ["Contractors: motion sensors, door sensors, and lighting triggers", "Solution providers: sensors with panels, switches, and security devices", "Distributors: entry sensors for retail and project channels"],
    "smart-lighting": ["Retail buyers: bulbs, light strips, and simple lighting bundles", "Hotel buyers: lighting with switches and room control panels", "Brand owners: scene-based lighting products with clear packaging"],
    "smart-door-locks": ["Project buyers: app managed locks, door sensors, and access packages", "Contractors: lock models matched to door type and installation plan", "Distributors: residential and rental property lock options"],
    "smart-control-panels": ["Solution providers: panels with switches, sensors, and lighting", "Hotel buyers: room panels with scene control products", "Project companies: panels for apartments, offices, and smart buildings"],
    "smart-security-cameras": ["Security solution providers: indoor and outdoor cameras with sensors", "Property buyers: cameras with locks and door sensors", "Distributors: camera models for home, office, and rental channels"]
  };
  return mixes[slug] ?? ["Importers: entry models and sample kits", "Project buyers: category mix by room type", "Brand owners: packaging-ready product options"];
}

function getInquiryPreparation(slug: string) {
  const base = ["Target market and sales channel", "Preferred application scenario", "Sample quantity and expected order plan", "Packaging, logo, or manual requirements"];
  const extra: Record<string, string> = {
    "smart-switches": "Wiring condition, gang options, and preferred connectivity",
    "smart-plugs": "Plug type, load requirements, and energy monitoring needs",
    "smart-sensors": "Detection scenario, installation position, and battery preference",
    "smart-lighting": "Base type, color option, length, power, or lighting scene",
    "smart-door-locks": "Door type, access method, finish, and management method",
    "smart-control-panels": "Room type, device categories, screen preference, and gateway needs",
    "smart-security-cameras": "Indoor or outdoor use, power method, resolution needs, and storage preference"
  };
  return [...base, extra[slug] ?? "Model preference and project requirements"];
}

function getCategoryFaq(categoryName: string) {
  return [
    {
      question: `Who should consider ${categoryName}?`,
      answer: `${categoryName} are suitable for importers, distributors, brand owners, contractors, project buyers, and smart home solution providers who need practical products for local channels or projects.`
    },
    {
      question: `Can ${categoryName} support OEM or private label orders?`,
      answer: "Logo, packaging, manual localization, and product bundle planning can be discussed according to the selected model, target market, and order plan."
    },
    {
      question: `How can buyers combine ${categoryName} with other products?`,
      answer: "Buyers can combine this category with switches, plugs, sensors, lighting, locks, panels, or cameras to create starter lines, room packages, or project product mixes."
    },
    {
      question: "What information should buyers provide before sample selection?",
      answer: "Useful details include target market, sales channel, application scenario, preferred connectivity, packaging needs, sample quantity, and expected bulk order plan."
    },
    {
      question: "Is this category suitable for project orders?",
      answer: "Yes. Product models can be compared and matched for homes, apartments, hotels, offices, rental properties, and smart building projects."
    }
  ];
}
