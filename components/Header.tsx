import Link from "next/link";
import { categories } from "@/lib/products";
import { navItems, siteConfig } from "@/lib/site";
import { solutionPackages } from "@/lib/solutions";
import { ButtonLink } from "./ButtonLink";

const resources = [
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container flex min-h-20 items-center justify-between gap-6">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-md">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-700 text-lg font-bold text-white">SL</span>
          <span>
            <span className="block text-base font-bold text-slate-950">{siteConfig.name}</span>
            <span className="hidden text-xs text-slate-500 sm:block">B2B smart home product partner</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 lg:flex">
          {navItems.map((item) => (
            <NavItem key={item.href} item={item} />
          ))}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href="/contact">Contact Us</ButtonLink>
        </div>
      </div>
      <nav className="container flex gap-4 overflow-x-auto border-t border-slate-100 py-3 text-sm font-medium text-slate-700 lg:hidden">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap">
            {item.label}
          </Link>
        ))}
        {categories.map((category) => (
          <Link key={category.slug} href={`/products/${category.slug}`} className="whitespace-nowrap text-slate-500">
            {category.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function NavItem({ item }: { item: { label: string; href: string } }) {
  const menu = getMenu(item.label);

  if (!menu.length) {
    return (
      <Link href={item.href} className="focus-ring rounded-md hover:text-blue-700">
        {item.label}
      </Link>
    );
  }

  return (
    <div className="group relative">
      <Link href={item.href} className="focus-ring rounded-md py-3 hover:text-blue-700">
        {item.label}
      </Link>
      <div className="invisible absolute left-0 top-full z-50 w-72 translate-y-2 rounded-lg border border-slate-200 bg-white p-3 opacity-0 shadow-lg transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        <div className="grid gap-1">
          {menu.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-800">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function getMenu(label: string) {
  if (label === "Products") {
    return categories.map((category) => ({ label: category.name, href: `/products/${category.slug}` }));
  }
  if (label === "Solutions") {
    return solutionPackages.map((solution) => ({ label: solution.title.replace(" Solution", ""), href: `/solutions/${solution.slug}` }));
  }
  if (label === "Resources") {
    return resources;
  }
  return [];
}
