import type { Metadata } from "next";
import Link from "next/link";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Smart Home B2B Blog",
  description:
    "Articles about smart home product selection, product line planning, OEM smart home devices, and B2B solution support."
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-slate-50 py-16">
        <div className="container">
          <h1 className="text-4xl font-bold text-slate-950 md:text-5xl">Smart Home Product Selection Blog</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Practical notes for importers, wholesalers, distributors, brand owners, and project buyers building smart home product lines.
          </p>
        </div>
      </section>
      <section className="py-16">
        <div className="container grid gap-6 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post.slug} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <PlaceholderImage label={post.title} className="min-h-44" />
              <h2 className="mt-5 text-xl font-bold text-slate-950">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex text-sm font-bold text-blue-700 hover:text-blue-900">
                Read Article
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
