import Link from "next/link";

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="container py-5 text-sm text-slate-500">
      <Link href="/" className="hover:text-blue-700">Home</Link>
      {items.map((item) => (
        <span key={item.label}>
          <span className="mx-2">/</span>
          {item.href ? <Link href={item.href} className="hover:text-blue-700">{item.label}</Link> : <span>{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}
