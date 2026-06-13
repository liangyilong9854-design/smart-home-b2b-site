import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ButtonLink } from "@/components/ButtonLink";
import { ProductCard } from "@/components/Cards";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { categories, getCategory, getProduct, products } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import { solutionPackages } from "@/lib/solutions";

type Props = { params: Promise<{ category: string; productSlug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ category: product.category, productSlug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, productSlug } = await params;
  const product = getProduct(category, productSlug);
  return {
    title: product ? `${product.productName} for B2B Smart Home Projects and Product Lines` : "Product Detail",
    description: product
      ? `${product.shortDescription} Review applications, specifications, OEM options, packaging notes, and related smart living solutions.`
      : "Smart home B2B product detail page."
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { category: categorySlug, productSlug } = await params;
  const product = getProduct(categorySlug, productSlug);
  const category = getCategory(categorySlug);
  if (!product || !category) notFound();
  const related = products.filter((item) => product.relatedProducts.includes(item.slug));
  const relatedSolutions = solutionPackages.filter((solution) => solution.relatedCategories.includes(category.slug)).slice(0, 3);

  return (
    <>
      <Breadcrumb items={[{ label: "Products", href: "/products" }, { label: category.name, href: `/products/${category.slug}` }, { label: product.productName }]} />
      <section className="bg-slate-50 py-14">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <PlaceholderImage label={product.productName} className="min-h-96" />
          <div>
            <h1 className="text-4xl font-bold text-slate-950 md:text-5xl">{product.productName}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{product.shortDescription}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Send Product Inquiry</ButtonLink>
              <a href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`} className="focus-ring inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-blue-800 ring-1 ring-blue-200 hover:bg-blue-50">
                WhatsApp
              </a>
              <a href={`mailto:${siteConfig.email}?subject=Inquiry about ${encodeURIComponent(product.productName)}`} className="focus-ring inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-blue-800 ring-1 ring-blue-200 hover:bg-blue-50">
                Email
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="container grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-lg border border-slate-200 p-6">
            <h2 className="text-2xl font-bold text-slate-950">Lifestyle / Application Description</h2>
            <p className="mt-4 leading-8 text-slate-600">{product.lifestyleDescription}</p>
            <p className="mt-4 leading-8 text-slate-600">
              For B2B buyers, this product can be evaluated as part of a category line, a room package, or a project
              product mix. Model choice should be based on the target market, installation scenario, connectivity needs,
              packaging plan, and sample feedback.
            </p>
          </div>
          <InfoBlock title="Quality & Supply Notes" items={["Product options should be confirmed by target market and application scenario.", "Samples, packaging, and order follow-up can be coordinated before bulk purchasing.", "Certification requirements should be reviewed based on destination country."]} />
        </div>
      </section>
      <section className="bg-slate-50 py-16">
        <div className="container grid gap-6 lg:grid-cols-3">
          <InfoBlock title="Key Features" items={product.keyFeatures} />
          <InfoBlock title="Applications" items={product.applications} />
          <InfoBlock title="Suitable Buyers" items={product.suitableFor} />
        </div>
      </section>
      <section className="py-16">
        <div className="container grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 p-6">
            <h2 className="text-2xl font-bold text-slate-950">Specifications</h2>
            <dl className="mt-5 grid gap-3">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="grid gap-1 border-b border-slate-100 pb-3 sm:grid-cols-2">
                  <dt className="font-semibold text-slate-900">{key}</dt>
                  <dd className="text-slate-600">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid gap-6">
            <InfoBlock title="OEM/ODM Options" items={product.oemOptions} />
            <div className="rounded-lg border border-slate-200 p-6">
              <h2 className="text-2xl font-bold text-slate-950">MOQ / Lead Time / Packaging</h2>
              <p className="mt-4 text-slate-600"><strong>MOQ:</strong> {product.moq}</p>
              <p className="mt-3 text-slate-600"><strong>Lead Time:</strong> {product.leadTime}</p>
              <p className="mt-3 text-slate-600"><strong>Packaging:</strong> {product.packaging}</p>
              <p className="mt-3 text-slate-600"><strong>Certifications:</strong> {product.certifications}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-blue-50 py-16">
        <div className="container grid gap-6 lg:grid-cols-3">
          <InfoBlock title="Packaging Options" items={[product.packaging, "Brand label and manual localization can be reviewed by order plan.", "Single-product packaging or product bundle packaging can be discussed."]} />
          <InfoBlock title="Quality and Supply Notes" items={["Confirm product model, connectivity, installation condition, and market requirements before samples.", "Bulk order planning should include packaging, inspection points, and delivery schedule.", "Certification and document requirements should be reviewed according to the destination market."]} />
          <div className="rounded-lg border border-blue-100 bg-white p-6">
            <h2 className="text-2xl font-bold text-slate-950">Category Link</h2>
            <p className="mt-4 leading-7 text-slate-600">Review the full category page to compare related models and product line ideas.</p>
            <div className="mt-5">
              <ButtonLink href={`/products/${category.slug}`} variant="secondary">View {category.name}</ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-16">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-3xl font-bold text-slate-950">Related Products</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {related.map((item) => <ProductCard key={item.slug} product={item} />)}
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-950">Related Solution Links</h2>
            <div className="mt-8 grid gap-4">
              {relatedSolutions.map((solution) => (
                <article key={solution.slug} className="rounded-lg border border-slate-200 bg-white p-5">
                  <h3 className="font-bold text-slate-950">{solution.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{solution.painPoints}</p>
                  <a href={`/solutions/${solution.slug}`} className="mt-4 inline-flex text-sm font-bold text-blue-700 hover:text-blue-900">View Solution</a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="container rounded-lg border border-slate-200 bg-white p-8">
          <h2 className="text-3xl font-bold text-slate-950">Inquiry CTA</h2>
          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            Tell us your target market, sales channel, application scenario, expected product mix, packaging needs, and
            sample plan. We will help you match suitable smart home products for B2B sourcing, private label planning,
            or project use.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Request Product Matching</ButtonLink>
            <a href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`} className="focus-ring inline-flex items-center justify-center rounded-md bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-800 ring-1 ring-blue-200 hover:bg-blue-100">
              WhatsApp Inquiry
            </a>
            <a href={`mailto:${siteConfig.email}?subject=Inquiry about ${encodeURIComponent(product.productName)}`} className="focus-ring inline-flex items-center justify-center rounded-md bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-800 ring-1 ring-blue-200 hover:bg-blue-100">
              Email Inquiry
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="text-2xl font-bold text-slate-950">{title}</h2>
      <ul className="mt-5 grid gap-3 text-slate-600">
        {items.map((item) => <li key={item}>- {item}</li>)}
      </ul>
    </div>
  );
}
