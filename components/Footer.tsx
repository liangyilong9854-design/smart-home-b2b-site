import Link from "next/link";
import { categories } from "@/lib/products";
import { solutionPackages } from "@/lib/solutions";

const buyerSupportLinks = [
  { label: "Product Selection Support", href: "/contact" },
  { label: "OEM/ODM Coordination", href: "/contact" },
  { label: "Packaging Customization", href: "/contact" },
  { label: "Sample Preparation", href: "/contact" },
  { label: "Bulk Order Follow-up", href: "/contact" },
  { label: "Contact Us", href: "/contact" }
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="container grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr] lg:gap-12">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Smart Living Solutions</h2>
          <p className="mt-5 text-sm leading-7 text-slate-300">
            We help global buyers build practical smart home product lines for their local markets. Instead of only
            offering a fixed product catalog, we support product selection, packaging coordination, OEM/ODM communication,
            sample follow-up, and order preparation.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Our focus is to help importers, distributors, brand owners, and project buyers match suitable smart living
            products for homes, apartments, hotels, offices, and smart building projects.
          </p>
          <div className="mt-6 grid gap-2 text-sm text-slate-300">
            <span><strong className="font-semibold text-white">Email:</strong> sales@yourdomain.com</span>
            <span><strong className="font-semibold text-white">WhatsApp:</strong> +XX XXXXXXXX</span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">Product Lines</h3>
          <div className="mt-5 grid gap-3 text-sm text-slate-300">
            {categories.map((category) => (
              <Link key={category.slug} href={`/products/${category.slug}`} className="transition hover:text-white">
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">Solutions</h3>
          <div className="mt-5 grid gap-3 text-sm text-slate-300">
            {solutionPackages.map((solution) => (
              <Link key={solution.slug} href={`/solutions/${solution.slug}`} className="transition hover:text-white">
                {solution.title.replace(" Solution", "")}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">Buyer Support</h3>
          <div className="mt-5 grid gap-3 text-sm text-slate-300">
            {buyerSupportLinks.map((item) => (
              <Link key={item.label} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5">
        <div className="container text-sm leading-6 text-slate-400">
          &copy; 2018&ndash;2026 Your Company Name. Helping global B2B buyers build practical smart living product lines since 2018.
        </div>
      </div>
    </footer>
  );
}
