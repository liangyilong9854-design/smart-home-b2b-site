import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CTASection } from "@/components/CTASection";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { blogPosts, getBlogPost } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  return {
    title: post?.title ?? "Blog Article",
    description: post?.excerpt
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <>
      <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
      <article className="py-12">
        <div className="container max-w-4xl">
          <PlaceholderImage label={post.title} className="min-h-80" />
          <h1 className="mt-10 text-4xl font-bold text-slate-950 md:text-5xl">{post.title}</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">{post.excerpt}</p>
          <div className="mt-10 grid gap-6 text-base leading-8 text-slate-700">
            <p>{post.body}</p>
            <p>
              For B2B buyers, the most useful starting point is to define the target customer, sales channel,
              expected product positioning, and packaging plan. After that, product categories can be matched more
              clearly and samples can be reviewed with a specific purpose.
            </p>
            <p>
              A product line may include entry-level devices for retail channels and more coordinated product packages
              for projects. The right mix depends on market maturity, installation resources, budget range, and local
              customer expectations.
            </p>
          </div>
        </div>
      </article>
      <CTASection />
    </>
  );
}
