export const scenarios = [
  {
    title: "Modern Homes",
    text: "Create convenient lighting, safety, and appliance control for everyday family living."
  },
  {
    title: "Apartments",
    text: "Build compact smart packages for access, lighting, sensors, and central control."
  },
  {
    title: "Hotels",
    text: "Support guest room comfort, scene control, and easier room management workflows."
  },
  {
    title: "Offices",
    text: "Improve energy use, access control, and daily automation for modern workspaces."
  },
  {
    title: "Rental Properties",
    text: "Upgrade access, monitoring, and simple automation for managed properties."
  },
  {
    title: "Smart Building Projects",
    text: "Match product combinations for contractors, integrators, and project buyers."
  }
];

export type SolutionPackage = {
  title: string;
  slug: string;
  h1: string;
  intro: string;
  painPoints: string;
  mix: string[];
  buyers: string;
  buyerTypes: string[];
  needs: string[];
  scenarios: string[];
  customization: string;
  customizationOptions: string[];
  relatedCategories: string[];
  faq: { question: string; answer: string }[];
};

export const solutionPackages: SolutionPackage[] = [
  {
    title: "Residential Smart Living Solution",
    slug: "residential-smart-living",
    h1: "Residential Smart Living Solution",
    intro:
      "Residential smart living solutions help importers, distributors, and brand owners build practical product lines for everyday homes, including lighting control, appliance control, sensors, and simple security.",
    painPoints: "Buyers need products that feel useful in everyday homes without creating complicated installation barriers.",
    mix: ["Smart switches", "Smart plugs", "Smart sensors", "Smart lighting"],
    buyers: "Importers, distributors, brand owners, and retail channel buyers",
    buyerTypes: ["Importers", "Distributors", "Brand owners", "Retail channel buyers", "Smart home solution providers"],
    needs: ["Easy product explanation for local channels", "Entry-level and mid-range product combinations", "Retail packaging options", "Simple sample selection before bulk orders"],
    scenarios: ["Living rooms", "Bedrooms", "Kitchen appliance control", "Home lighting scenes", "Basic safety alerts"],
    customization: "Logo, packaging, product bundle planning, and market-specific model selection",
    customizationOptions: ["Logo support", "Retail packaging coordination", "Product bundle planning", "Sample kit preparation", "Market-specific model selection"],
    relatedCategories: ["smart-switches", "smart-plugs", "smart-sensors", "smart-lighting"],
    faq: [
      { question: "What products are suitable for a residential starter line?", answer: "A residential starter line can begin with smart switches, smart plugs, motion sensors, door sensors, and smart lighting products." },
      { question: "Can this solution support private label packaging?", answer: "Yes. Packaging direction, logo use, manual language, and product bundle structure can be discussed according to your market." },
      { question: "Is this solution suitable for retail channels?", answer: "Yes. Residential products can be arranged as single SKUs, starter kits, or category-based product lines for retail and online channels." },
      { question: "How should buyers choose models?", answer: "Buyers should confirm target market, plug type, installation habits, app platform expectations, and packaging style before sample selection." }
    ]
  },
  {
    title: "Apartment Smart Home Solution",
    slug: "apartment-smart-home",
    h1: "Apartment Smart Home Solution",
    intro:
      "Apartment smart home solutions help project buyers and distributors combine access, lighting, sensors, and control products for compact residential buildings and managed apartments.",
    painPoints: "Apartment projects often need a practical mix for access, lighting, safety, and central control.",
    mix: ["Smart door locks", "Smart switches", "Sensors", "Control panels"],
    buyers: "Apartment project buyers, contractors, and local solution providers",
    buyerTypes: ["Apartment project buyers", "Contractors", "Smart home solution providers", "Importers", "Distributors"],
    needs: ["Access control for residents", "Lighting automation for rooms and corridors", "Central control options", "Project sample matching", "Product mix consistency"],
    scenarios: ["Smart apartments", "Managed residential buildings", "Rental units", "Corridors", "Common areas"],
    customization: "Project packaging, sample matching, model comparison, and order follow-up",
    customizationOptions: ["Project packaging", "Sample matching", "Model comparison", "Room package planning", "Bulk order follow-up"],
    relatedCategories: ["smart-door-locks", "smart-switches", "smart-sensors", "smart-control-panels"],
    faq: [
      { question: "What product mix is common for apartment projects?", answer: "Common apartment packages include smart locks, smart switches, door sensors, motion sensors, and control panels." },
      { question: "Can the product mix be adjusted by room type?", answer: "Yes. Product combinations can be adjusted for studio apartments, family units, rental rooms, and common areas." },
      { question: "Do apartment projects need control panels?", answer: "Control panels are useful when buyers want a central interface for scenes, lighting, access, and sensor status." },
      { question: "What information should project buyers provide?", answer: "Useful details include unit quantity, room type, target functions, installation plan, sample needs, and target market requirements." }
    ]
  },
  {
    title: "Hotel Smart Control Solution",
    slug: "hotel-smart-control",
    h1: "Hotel Smart Control Solution",
    intro:
      "Hotel smart control solutions help hotel project buyers, contractors, and solution providers organize room control products for guest comfort, lighting scenes, access, and operational consistency.",
    painPoints: "Hotel buyers need reliable room control options that improve guest comfort and operational consistency.",
    mix: ["Control panels", "Smart switches", "Smart lighting", "Door lock options"],
    buyers: "Hotel project buyers, contractors, and system integrators",
    buyerTypes: ["Hotel project buyers", "Contractors", "Smart home solution providers", "Importers", "Distributors"],
    needs: ["Guest room scene control", "Consistent switch and panel design", "Door access options", "Lighting ambience", "Project packaging and sample rooms"],
    scenarios: ["Guest rooms", "Suites", "Corridors", "Reception areas", "Hotel apartments"],
    customization: "Room package planning, interface language coordination, and project carton options",
    customizationOptions: ["Room package planning", "Interface language coordination", "Project carton options", "Sample room matching", "Logo and packaging support"],
    relatedCategories: ["smart-control-panels", "smart-switches", "smart-lighting", "smart-door-locks"],
    faq: [
      { question: "What products are usually included in a hotel room package?", answer: "A hotel package often includes control panels, smart switches, smart lighting, sensors, and door lock options." },
      { question: "Can products be matched for a sample room first?", answer: "Yes. A sample room plan can help confirm function, appearance, installation requirements, and guest experience before larger orders." },
      { question: "Can packaging be prepared for project delivery?", answer: "Project carton and room-based packaging options can be discussed according to installation and delivery needs." },
      { question: "Is this only for new hotels?", answer: "No. The solution can also support renovation projects when the product mix is matched to the existing wiring and room layout." }
    ]
  },
  {
    title: "Office Smart Automation Solution",
    slug: "office-smart-automation",
    h1: "Office Smart Automation Solution",
    intro:
      "Office smart automation solutions help commercial project buyers build product combinations for lighting control, energy use, access, monitoring, and daily workspace automation.",
    painPoints: "Offices need flexible control for lighting, energy use, and security without retail-style complexity.",
    mix: ["Sensors", "Smart switches", "Control panels", "Security cameras"],
    buyers: "Contractors, integrators, and commercial project companies",
    buyerTypes: ["Contractors", "System integrators", "Commercial project companies", "Importers", "Distributors"],
    needs: ["Lighting and energy automation", "Meeting room scene control", "Security monitoring", "Simple control interfaces", "Project-based supply coordination"],
    scenarios: ["Open offices", "Meeting rooms", "Private offices", "Reception areas", "Small commercial spaces"],
    customization: "Product mix planning, sample preparation, and project-based supply coordination",
    customizationOptions: ["Product mix planning", "Sample preparation", "Project-based supply coordination", "Packaging options", "Model comparison"],
    relatedCategories: ["smart-sensors", "smart-switches", "smart-control-panels", "smart-security-cameras"],
    faq: [
      { question: "What office functions can smart products support?", answer: "Office packages can support lighting control, occupancy-based automation, scene control, monitoring, and simple appliance control." },
      { question: "Are these products suitable for contractors?", answer: "Yes. Contractors can use the product mix for office renovation, new installation, and small commercial automation projects." },
      { question: "Can buyers start with a small product mix?", answer: "Yes. A simple mix can start with switches, sensors, and cameras, then expand into control panels and lighting." },
      { question: "What should be confirmed before sample selection?", answer: "Buyers should confirm room types, wiring conditions, preferred connectivity, installation plan, and local market requirements." }
    ]
  },
  {
    title: "Rental Property Smart Upgrade Solution",
    slug: "rental-property-smart-upgrade",
    h1: "Rental Property Smart Upgrade Solution",
    intro:
      "Rental property smart upgrade solutions help property operators and B2B buyers improve access, monitoring, and simple automation for rental units and managed residences.",
    painPoints: "Property operators often need smart access and monitoring products that are easy to explain and manage.",
    mix: ["Smart locks", "Door sensors", "Indoor cameras", "Smart plugs"],
    buyers: "Rental property operators, apartment buyers, and installation service companies",
    buyerTypes: ["Rental property operators", "Apartment buyers", "Installation service companies", "Importers", "Distributors"],
    needs: ["Temporary access management", "Door and window monitoring", "Indoor monitoring options", "Appliance control", "Easy replacement and explanation"],
    scenarios: ["Rental apartments", "Short-term rentals", "Managed properties", "Student housing", "Serviced apartments"],
    customization: "Access package matching, packaging options, and bulk order coordination",
    customizationOptions: ["Access package matching", "Packaging options", "Bulk order coordination", "Sample kit planning", "Instruction localization"],
    relatedCategories: ["smart-door-locks", "smart-sensors", "smart-security-cameras", "smart-plugs"],
    faq: [
      { question: "What products are useful for rental property upgrades?", answer: "Smart locks, door sensors, indoor cameras, and smart plugs are common starting points for rental property upgrades." },
      { question: "Can the products support different rental unit types?", answer: "Yes. The product mix can be adjusted for apartments, short-term rental rooms, serviced units, and managed residences." },
      { question: "Is private label packaging possible?", answer: "Packaging and manual localization can be discussed for brands, distributors, and property service providers." },
      { question: "What is the main buying focus for rental projects?", answer: "Buyers usually focus on access convenience, simple management, installation practicality, and product reliability for repeated use." }
    ]
  },
  {
    title: "Smart Building Project Solution",
    slug: "smart-building-project",
    h1: "Smart Building Project Solution",
    intro:
      "Smart building project solutions help contractors, project companies, and solution providers coordinate product categories across rooms, shared areas, access points, and different installation stages.",
    painPoints: "Project buyers need coordinated categories that can support different rooms, user roles, and installation stages.",
    mix: ["Control panels", "Sensors", "Switches", "Lighting", "Cameras"],
    buyers: "Project companies, contractors, and smart building solution providers",
    buyerTypes: ["Project companies", "Contractors", "Smart building solution providers", "Importers", "Distributors"],
    needs: ["Category coordination", "Model comparison", "Sample kits", "Phased order support", "Product matching for multiple spaces"],
    scenarios: ["Smart buildings", "Mixed-use projects", "Residential buildings", "Commercial areas", "Shared facilities"],
    customization: "Model comparison, product line planning, sample kits, and phased order support",
    customizationOptions: ["Model comparison", "Product line planning", "Sample kits", "Phased order support", "Project packaging"],
    relatedCategories: ["smart-control-panels", "smart-sensors", "smart-switches", "smart-lighting", "smart-security-cameras"],
    faq: [
      { question: "What makes a smart building project different from a single product order?", answer: "A smart building project usually needs category coordination, sample confirmation, room-based planning, and staged order support." },
      { question: "Can the product mix support multiple spaces?", answer: "Yes. Product categories can be matched for apartments, offices, corridors, shared rooms, and access points." },
      { question: "Can buyers request sample kits?", answer: "Yes. Sample kits can help project teams compare models, confirm installation needs, and prepare demonstrations." },
      { question: "What information is useful for project matching?", answer: "Useful information includes building type, room list, target functions, installation stage, target market, and required product categories." }
    ]
  }
];

export const supportProcess = [
  "Tell us your target market",
  "Share your sales channel",
  "Choose suitable product categories",
  "Confirm samples and packaging",
  "Prepare bulk order",
  "Follow up production and delivery"
];

export function getSolution(slug: string) {
  return solutionPackages.find((solution) => solution.slug === slug);
}
