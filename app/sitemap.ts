import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { categories, products } from "@/lib/products";
import { solutionPackages } from "@/lib/solutions";

const baseUrl = "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/products", "/solutions", "/about", "/blog", "/faq", "/contact"];
  const categoryRoutes = categories.map((category) => `/products/${category.slug}`);
  const productRoutes = products.map((product) => `/products/${product.category}/${product.slug}`);
  const solutionRoutes = solutionPackages.map((solution) => `/solutions/${solution.slug}`);
  const blogRoutes = blogPosts.map((post) => `/blog/${post.slug}`);

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...solutionRoutes, ...blogRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date()
  }));
}
