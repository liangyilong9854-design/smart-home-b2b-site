import Link from "next/link";
import { Category, Product } from "@/lib/products";
import { PlaceholderImage } from "./PlaceholderImage";

export function FeatureCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-slate-950">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
    </div>
  );
}

export function CategoryCard({ category, description }: { category: Category; description?: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <PlaceholderImage label={category.name} className="min-h-44" />
      <h3 className="mt-5 text-xl font-bold text-slate-950">{category.name}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{description ?? category.intro}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {category.scenarios.slice(0, 3).map((scenario) => (
          <span key={scenario} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800">
            {scenario}
          </span>
        ))}
      </div>
      <Link href={`/products/${category.slug}`} className="mt-5 inline-flex text-sm font-bold text-blue-700 hover:text-blue-900">
        View Product Line
      </Link>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <PlaceholderImage label={product.productName} className="min-h-40" />
      <h3 className="mt-5 text-lg font-bold text-slate-950">{product.productName}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{product.shortDescription}</p>
      <p className="mt-3 text-xs font-semibold uppercase text-slate-500">Applications</p>
      <p className="mt-1 text-sm text-slate-700">{product.applications.slice(0, 3).join(", ")}</p>
      <div className="mt-5 flex flex-wrap gap-4 text-sm font-bold">
        <Link href={`/products/${product.category}/${product.slug}`} className="text-blue-700 hover:text-blue-900">
          View Details
        </Link>
        <Link href="/contact" className="text-slate-700 hover:text-blue-700">
          Request Product Matching
        </Link>
      </div>
    </div>
  );
}
