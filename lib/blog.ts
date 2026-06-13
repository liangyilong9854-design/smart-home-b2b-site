export const blogPosts = [
  {
    title: "How to Choose Smart Home Products for Your Market",
    slug: "how-to-choose-smart-home-products-for-your-market",
    excerpt:
      "A practical guide for matching smart home categories with local demand, sales channels, and buyer expectations.",
    body:
      "Choosing smart home products should start with the target market, not only with product specifications. Importers and distributors should review local housing types, customer budget levels, common sales channels, and after-sales expectations before selecting product categories."
  },
  {
    title: "How Importers Can Build a Smart Home Product Line",
    slug: "how-importers-can-build-a-smart-home-product-line",
    excerpt:
      "Learn how to move from single products to a balanced product line for smart living applications.",
    body:
      "A smart home product line can begin with simple entry products and expand into solution packages. Buyers can combine smart plugs, switches, sensors, lighting, locks, and control panels according to channel needs."
  },
  {
    title: "Smart Switches vs Smart Plugs: What Should Distributors Focus On?",
    slug: "smart-switches-vs-smart-plugs-what-should-distributors-focus-on",
    excerpt:
      "Compare two common entry categories and understand where each product type fits in a B2B product mix.",
    body:
      "Smart plugs are often easier for retail entry, while smart switches can create stronger installation-based product lines. Distributors should consider local electrician channels, customer education, and packaging strategy."
  },
  {
    title: "OEM Smart Home Devices: What Buyers Should Prepare Before Ordering",
    slug: "oem-smart-home-devices-what-buyers-should-prepare-before-ordering",
    excerpt:
      "A preparation checklist for logo, packaging, instruction materials, samples, and order planning.",
    body:
      "Before an OEM order, buyers should prepare logo files, packaging direction, target market requirements, product model preferences, estimated quantity, and sample confirmation plans."
  },
  {
    title: "Smart Home Product Trends for Importers and Wholesalers",
    slug: "smart-home-product-trends-for-importers-and-wholesalers",
    excerpt:
      "Review practical smart living categories that continue to support channel growth.",
    body:
      "The most useful smart home trends for B2B buyers are often practical: easier access control, better lighting scenes, security monitoring, and entry-level automation bundles."
  },
  {
    title: "How to Evaluate a Smart Home Product Supplier",
    slug: "how-to-evaluate-a-smart-home-product-supplier",
    excerpt:
      "Look beyond single-product pricing and evaluate communication, matching ability, packaging support, and follow-up.",
    body:
      "A suitable supplier or sourcing partner should understand your market, help compare product options, support sample preparation, and communicate clearly during bulk order follow-up."
  },
  {
    title: "Smart Home Products for Hotels and Apartments",
    slug: "smart-home-products-for-hotels-and-apartments",
    excerpt:
      "Explore product combinations for access, lighting control, guest experience, and property management.",
    body:
      "Hotels and apartments often need product packages instead of isolated devices. Useful combinations include smart locks, switches, control panels, sensors, and lighting products."
  },
  {
    title: "How to Build a Retail-Ready Smart Home Product Mix",
    slug: "how-to-build-a-retail-ready-smart-home-product-mix",
    excerpt:
      "Build a product mix that is easy to explain, package, display, and reorder.",
    body:
      "Retail-ready product mixes should be simple, clear, and easy to understand. Smart plugs, bulbs, sensors, and selected switches can create a balanced entry-level offering."
  }
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
