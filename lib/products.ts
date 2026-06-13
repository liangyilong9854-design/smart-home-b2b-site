export type Category = {
  name: string;
  slug: string;
  intro: string;
  scenarios: string[];
  buyers: string[];
  image: string;
  lineBuilder: string;
};

export type Product = {
  productName: string;
  slug: string;
  category: string;
  shortDescription: string;
  lifestyleDescription: string;
  keyFeatures: string[];
  specifications: Record<string, string>;
  applications: string[];
  suitableFor: string[];
  oemOptions: string[];
  moq: string;
  leadTime: string;
  packaging: string;
  certifications: string;
  image: string;
  relatedProducts: string[];
};

export const categories: Category[] = [
  {
    name: "Smart Switches",
    slug: "smart-switches",
    intro:
      "Smart switches are suitable for lighting control in homes, apartments, hotels, and modern living spaces. They can also be combined with sensors, panels, and lighting products for project-based solutions.",
    scenarios: ["Modern Homes", "Apartments", "Hotels"],
    buyers: ["Importers", "Distributors", "Project buyers", "Brand owners"],
    image: "/images/placeholders/smart-switches.svg",
    lineBuilder:
      "Combine smart switches with sensors, control panels, and smart lighting to build a practical lighting automation line."
  },
  {
    name: "Smart Plugs",
    slug: "smart-plugs",
    intro:
      "Smart plugs are a simple entry point for smart home product lines. They are suitable for retail starter kits, home appliance control, rental properties, and entry-level smart living upgrades.",
    scenarios: ["Retail Starter Kits", "Rental Properties", "Home Appliance Control"],
    buyers: ["Wholesalers", "Retail chain buyers", "Online channel buyers", "Brand owners"],
    image: "/images/placeholders/smart-plugs.svg",
    lineBuilder:
      "Use smart plugs as an accessible product line and pair them with sensors or lighting for entry-level smart home packages."
  },
  {
    name: "Smart Sensors",
    slug: "smart-sensors",
    intro:
      "Smart sensors help improve safety, automation, and energy efficiency in residential and commercial spaces. They work well with lighting, switches, control panels, and security products.",
    scenarios: ["Security Monitoring", "Lighting Automation", "Energy Saving"],
    buyers: ["System integrators", "Contractors", "Distributors", "Solution providers"],
    image: "/images/placeholders/smart-sensors.svg",
    lineBuilder:
      "Sensors work well as supporting products for switches, control panels, lighting, and security packages."
  },
  {
    name: "Smart Lighting",
    slug: "smart-lighting",
    intro:
      "Smart lighting products help create more comfortable living, hotel, and apartment environments. They can be used for mood lighting, automation scenes, and modern smart living packages.",
    scenarios: ["Homes", "Hotels", "Apartments"],
    buyers: ["Importers", "Distributors", "Hotel project buyers", "Retail buyers"],
    image: "/images/placeholders/smart-lighting.svg",
    lineBuilder:
      "Build smart lighting lines with bulbs, light strips, sensors, and switches for scene-based packages."
  },
  {
    name: "Smart Door Locks",
    slug: "smart-door-locks",
    intro:
      "Smart door locks are suitable for apartments, rental properties, hotels, and residential projects where convenient and secure access control is important.",
    scenarios: ["Apartments", "Hotels", "Rental Properties"],
    buyers: ["Project buyers", "Contractors", "Smart home installers", "Brand owners"],
    image: "/images/placeholders/smart-door-locks.svg",
    lineBuilder:
      "Pair smart locks with sensors, cameras, and control panels for access and security-focused solution packages."
  },
  {
    name: "Smart Control Panels",
    slug: "smart-control-panels",
    intro:
      "Smart control panels provide a central interface for lighting, scenes, security, and connected smart living spaces. They are suitable for hotels, apartments, offices, and smart projects.",
    scenarios: ["Hotels", "Smart Apartments", "Offices"],
    buyers: ["System integrators", "Project companies", "Hotel buyers", "Solution providers"],
    image: "/images/placeholders/smart-control-panels.svg",
    lineBuilder:
      "Use control panels as the center of a complete product line with switches, sensors, lighting, and access devices."
  },
  {
    name: "Smart Security Cameras",
    slug: "smart-security-cameras",
    intro:
      "Smart security cameras help buyers build monitoring solutions for homes, small businesses, rental properties, and smart building projects.",
    scenarios: ["Homes", "Offices", "Rental Properties"],
    buyers: ["Distributors", "Contractors", "Retail buyers", "Security solution providers"],
    image: "/images/placeholders/smart-security-cameras.svg",
    lineBuilder:
      "Combine cameras with sensors, door locks, and control panels to create security and property management packages."
  }
];

export const products: Product[] = [
  {
    productName: "Wi-Fi Touch Smart Switch",
    slug: "wi-fi-touch-smart-switch",
    category: "smart-switches",
    shortDescription: "A clean wall switch option for lighting control in modern homes and apartment projects.",
    lifestyleDescription:
      "This touch smart switch helps users control lighting from the wall or app, making it suitable for residential rooms, hotel spaces, and smart apartment packages.",
    keyFeatures: ["Touch control panel", "App and voice assistant support", "Timer and scene settings", "Neutral wire option depends on model"],
    specifications: { Connectivity: "Wi-Fi", Gang: "1/2/3 gang options", Material: "Tempered glass panel", Voltage: "Market-specific options" },
    applications: ["Homes", "Apartments", "Hotels", "Office rooms"],
    suitableFor: ["Importers", "Distributors", "Brand owners", "Project buyers"],
    oemOptions: ["Logo printing", "Panel color selection", "Retail packaging coordination", "Manual localization"],
    moq: "MOQ depends on model and customization scope",
    leadTime: "Sample and bulk lead time to be confirmed by order plan",
    packaging: "Neutral, retail, or project packaging options",
    certifications: "Market certificates can be discussed according to target market",
    image: "/images/placeholders/product-switch.svg",
    relatedProducts: ["zigbee-scene-switch", "smart-motion-sensor"]
  },
  {
    productName: "Zigbee Scene Switch",
    slug: "zigbee-scene-switch",
    category: "smart-switches",
    shortDescription: "A compact scene controller for lighting, comfort, and smart living automation packages.",
    lifestyleDescription:
      "The scene switch helps users activate preset living scenes such as leaving home, movie time, or night mode with one touch.",
    keyFeatures: ["Multi-scene control", "Compact wall-mounted design", "Low-power wireless communication", "Works with compatible gateways"],
    specifications: { Connectivity: "Zigbee", Buttons: "Multi-button options", Power: "Battery powered", Installation: "Wall mounted" },
    applications: ["Living rooms", "Hotel rooms", "Apartment packages", "Smart building projects"],
    suitableFor: ["Solution providers", "System integrators", "Distributors"],
    oemOptions: ["Button icon customization", "Packaging design coordination", "Bundle planning"],
    moq: "MOQ depends on button layout and packaging",
    leadTime: "To be confirmed after sample selection",
    packaging: "Retail box or project carton options",
    certifications: "To be matched with market requirements",
    image: "/images/placeholders/product-switch.svg",
    relatedProducts: ["wi-fi-touch-smart-switch", "smart-control-panel-pro"]
  },
  {
    productName: "Wi-Fi Energy Monitoring Smart Plug",
    slug: "wi-fi-energy-monitoring-smart-plug",
    category: "smart-plugs",
    shortDescription: "An entry-level smart product for appliance control and energy awareness.",
    lifestyleDescription:
      "This smart plug helps households and small offices control appliances remotely and build simple automation routines.",
    keyFeatures: ["Remote appliance control", "Energy monitoring option", "Timer schedules", "Compact housing"],
    specifications: { Connectivity: "Wi-Fi", PlugType: "Market-specific plug types", Function: "Timer and energy monitoring", Load: "Model dependent" },
    applications: ["Home appliances", "Office devices", "Retail starter kits"],
    suitableFor: ["Wholesalers", "Retail chain buyers", "Importers"],
    oemOptions: ["Logo", "Plug type selection", "Retail packaging", "Instruction manual localization"],
    moq: "MOQ depends on plug type and packaging",
    leadTime: "Sample lead time and bulk plan available after confirmation",
    packaging: "Neutral or retail packaging",
    certifications: "Certification options depend on destination market",
    image: "/images/placeholders/product-plug.svg",
    relatedProducts: ["compact-wi-fi-smart-plug", "smart-motion-sensor"]
  },
  {
    productName: "Compact Wi-Fi Smart Plug",
    slug: "compact-wi-fi-smart-plug",
    category: "smart-plugs",
    shortDescription: "A practical smart plug for starter product lines and promotional smart home bundles.",
    lifestyleDescription:
      "A compact plug format makes it easy for buyers to introduce everyday smart control to local retail and distribution channels.",
    keyFeatures: ["Small profile", "App scheduling", "Voice assistant compatibility", "Easy setup"],
    specifications: { Connectivity: "Wi-Fi", PlugType: "Regional options", Color: "White or custom options", App: "Compatible app platform options" },
    applications: ["Retail shelves", "Online stores", "Home starter kits"],
    suitableFor: ["Distributors", "Brand owners", "Retail buyers"],
    oemOptions: ["Brand label", "Retail packaging", "Bundle kits"],
    moq: "MOQ varies by customization request",
    leadTime: "Confirmed according to sample and order plan",
    packaging: "Single-pack or multi-pack options",
    certifications: "Discuss based on target country",
    image: "/images/placeholders/product-plug.svg",
    relatedProducts: ["wi-fi-energy-monitoring-smart-plug", "wi-fi-touch-smart-switch"]
  },
  {
    productName: "Smart Motion Sensor",
    slug: "smart-motion-sensor",
    category: "smart-sensors",
    shortDescription: "A sensor product for automation, safety alerts, and energy-saving scenarios.",
    lifestyleDescription:
      "Motion sensing helps create hands-free lighting, security alerts, and more efficient space management for homes and projects.",
    keyFeatures: ["Motion detection", "Automation trigger", "Compact installation", "Low-power design"],
    specifications: { Connectivity: "Zigbee or Wi-Fi options", Power: "Battery powered", Mounting: "Wall or ceiling options", Detection: "Model dependent" },
    applications: ["Hallways", "Hotel rooms", "Apartments", "Office areas"],
    suitableFor: ["System integrators", "Contractors", "Distributors"],
    oemOptions: ["Logo", "Packaging", "Bundle with lighting and switches"],
    moq: "Confirmed by model and order quantity",
    leadTime: "Sample and bulk lead time available on request",
    packaging: "Neutral, retail, or project packaging",
    certifications: "Market-specific certification discussion available",
    image: "/images/placeholders/product-sensor.svg",
    relatedProducts: ["door-window-sensor", "zigbee-scene-switch"]
  },
  {
    productName: "Door and Window Sensor",
    slug: "door-window-sensor",
    category: "smart-sensors",
    shortDescription: "A practical security and automation sensor for doors, windows, cabinets, and rental properties.",
    lifestyleDescription:
      "Door and window sensors help users monitor opening status and trigger routines such as alerts, lighting scenes, or security modes.",
    keyFeatures: ["Open and close detection", "Automation scenes", "Compact form", "Low-power operation"],
    specifications: { Connectivity: "Zigbee or Wi-Fi options", Power: "Battery powered", Mounting: "Adhesive installation", Use: "Indoor" },
    applications: ["Apartments", "Rental units", "Homes", "Small offices"],
    suitableFor: ["Importers", "Project buyers", "Security solution providers"],
    oemOptions: ["Brand packaging", "Bundle kit planning", "Manual localization"],
    moq: "MOQ depends on selected model",
    leadTime: "To be confirmed with order details",
    packaging: "Single or kit packaging",
    certifications: "Available discussion by market",
    image: "/images/placeholders/product-sensor.svg",
    relatedProducts: ["smart-motion-sensor", "indoor-smart-security-camera"]
  },
  {
    productName: "Smart LED Bulb",
    slug: "smart-led-bulb",
    category: "smart-lighting",
    shortDescription: "A flexible lighting product for smart living scenes and retail-ready product mixes.",
    lifestyleDescription:
      "Smart bulbs allow users to adjust brightness and color for living rooms, bedrooms, hotels, and starter smart home kits.",
    keyFeatures: ["Dimming options", "Color or white ambience options", "App control", "Scene settings"],
    specifications: { Connectivity: "Wi-Fi or Zigbee options", Base: "E27/E26 or market options", Color: "White or RGB options", Power: "Model dependent" },
    applications: ["Homes", "Apartments", "Hotels", "Retail starter kits"],
    suitableFor: ["Importers", "Retail buyers", "Distributors"],
    oemOptions: ["Brand box", "Lighting bundle", "Market-specific model selection"],
    moq: "Depends on bulb model and packaging",
    leadTime: "Sample and order plan confirmed after selection",
    packaging: "Retail box or multi-pack",
    certifications: "Discuss according to target market",
    image: "/images/placeholders/product-lighting.svg",
    relatedProducts: ["rgb-smart-light-strip", "wi-fi-touch-smart-switch"]
  },
  {
    productName: "RGB Smart Light Strip",
    slug: "rgb-smart-light-strip",
    category: "smart-lighting",
    shortDescription: "A scene-focused lighting product for bedrooms, entertainment areas, and retail bundles.",
    lifestyleDescription:
      "Light strips add flexible ambience to living spaces and can be positioned for furniture, ceiling, or display lighting effects.",
    keyFeatures: ["RGB lighting scenes", "App control", "Cuttable options by model", "Flexible installation"],
    specifications: { Connectivity: "Wi-Fi or Bluetooth options", Length: "Custom length options", Control: "App and controller options", Power: "Adapter options vary" },
    applications: ["Bedrooms", "Living rooms", "Retail bundles", "Showrooms"],
    suitableFor: ["Brand owners", "Retail chain buyers", "Distributors"],
    oemOptions: ["Package design", "Bundle planning", "Instruction localization"],
    moq: "MOQ depends on length and packaging",
    leadTime: "Confirmed by sample and order plan",
    packaging: "Retail-ready packaging options",
    certifications: "To be matched with destination market",
    image: "/images/placeholders/product-lighting.svg",
    relatedProducts: ["smart-led-bulb", "zigbee-scene-switch"]
  },
  {
    productName: "Fingerprint Smart Door Lock",
    slug: "fingerprint-smart-door-lock",
    category: "smart-door-locks",
    shortDescription: "A smart access product for apartments, homes, and project-based security upgrades.",
    lifestyleDescription:
      "Fingerprint access improves daily convenience while supporting project buyers who need reliable door access solutions.",
    keyFeatures: ["Fingerprint access", "PIN and card options", "App management options", "Emergency key option"],
    specifications: { Access: "Fingerprint, PIN, card, key options", DoorType: "Model dependent", Finish: "Black, silver, or custom options", Power: "Battery powered" },
    applications: ["Apartments", "Rental properties", "Hotels", "Residential projects"],
    suitableFor: ["Contractors", "Project buyers", "Importers", "Brand owners"],
    oemOptions: ["Logo", "Panel finish", "Packaging", "Project model matching"],
    moq: "MOQ depends on model and customization",
    leadTime: "Confirmed after sample selection",
    packaging: "Project or retail packaging options",
    certifications: "Discuss according to target market",
    image: "/images/placeholders/product-lock.svg",
    relatedProducts: ["app-managed-smart-lock", "door-window-sensor"]
  },
  {
    productName: "App Managed Smart Lock",
    slug: "app-managed-smart-lock",
    category: "smart-door-locks",
    shortDescription: "A door access option for property management, rental units, and smart apartment packages.",
    lifestyleDescription:
      "App-managed access supports temporary access, daily convenience, and more practical property operation workflows.",
    keyFeatures: ["App access management", "PIN code options", "Access records by platform", "Low battery reminder"],
    specifications: { Connectivity: "Bluetooth or Wi-Fi gateway options", Access: "App, PIN, card options", DoorType: "Model dependent", Finish: "Multiple finish options" },
    applications: ["Rental properties", "Apartments", "Small hotels", "Managed residences"],
    suitableFor: ["Property project buyers", "Solution providers", "Contractors"],
    oemOptions: ["Branding", "Packaging", "Project configuration support"],
    moq: "Confirmed by selected model",
    leadTime: "Available after sample and project scope confirmation",
    packaging: "Project carton or retail box",
    certifications: "To be discussed by destination country",
    image: "/images/placeholders/product-lock.svg",
    relatedProducts: ["fingerprint-smart-door-lock", "smart-control-panel-pro"]
  },
  {
    productName: "Smart Control Panel Pro",
    slug: "smart-control-panel-pro",
    category: "smart-control-panels",
    shortDescription: "A central control interface for lighting, scenes, security, and connected living products.",
    lifestyleDescription:
      "A wall-mounted control panel gives users a simple way to manage multiple smart devices in homes, hotels, and apartments.",
    keyFeatures: ["Touchscreen interface", "Scene control", "Multi-device management", "Wall-mounted design"],
    specifications: { Screen: "Model dependent", Connectivity: "Wi-Fi, Zigbee, or gateway options", Installation: "Wall mounted", Use: "Indoor" },
    applications: ["Hotels", "Apartments", "Premium homes", "Office rooms"],
    suitableFor: ["System integrators", "Project companies", "Hotel buyers"],
    oemOptions: ["Interface language coordination", "Logo", "Project packaging", "Product bundle planning"],
    moq: "MOQ depends on model and project scope",
    leadTime: "Confirmed after sample plan",
    packaging: "Project packaging or branded box",
    certifications: "Market-specific certification discussion available",
    image: "/images/placeholders/product-panel.svg",
    relatedProducts: ["zigbee-gateway-control-panel", "zigbee-scene-switch"]
  },
  {
    productName: "Zigbee Gateway Control Panel",
    slug: "zigbee-gateway-control-panel",
    category: "smart-control-panels",
    shortDescription: "A gateway and control interface option for complete smart home product packages.",
    lifestyleDescription:
      "This panel can act as a coordination point for sensors, switches, lighting, and access products in smart living packages.",
    keyFeatures: ["Gateway function options", "Scene management", "Device control", "Compact installation"],
    specifications: { Connectivity: "Zigbee and Wi-Fi options", Mounting: "Wall mounted", Power: "Wired power", Platform: "Compatible platform options" },
    applications: ["Smart apartments", "Hotels", "Integrated home packages"],
    suitableFor: ["Solution providers", "Contractors", "Distributors"],
    oemOptions: ["Product bundle matching", "Packaging", "Interface language support"],
    moq: "Confirmed by model",
    leadTime: "Available after technical confirmation",
    packaging: "Project or retail packaging",
    certifications: "Discuss based on target market",
    image: "/images/placeholders/product-panel.svg",
    relatedProducts: ["smart-control-panel-pro", "smart-motion-sensor"]
  },
  {
    productName: "Indoor Smart Security Camera",
    slug: "indoor-smart-security-camera",
    category: "smart-security-cameras",
    shortDescription: "An indoor monitoring product for home, office, and property security product lines.",
    lifestyleDescription:
      "Indoor cameras help users check their space remotely and can be part of security-focused smart home packages.",
    keyFeatures: ["Remote viewing", "Motion alerts", "Two-way audio options", "Local or cloud storage options by platform"],
    specifications: { Resolution: "Model dependent", Connectivity: "Wi-Fi", Placement: "Desktop or wall mounted", Power: "Adapter powered" },
    applications: ["Homes", "Offices", "Rental properties", "Small shops"],
    suitableFor: ["Distributors", "Security solution providers", "Retail buyers"],
    oemOptions: ["Logo", "Packaging", "Bundle with sensors or locks"],
    moq: "MOQ depends on selected model",
    leadTime: "Sample and bulk timing confirmed after order plan",
    packaging: "Neutral or retail packaging",
    certifications: "To be matched with local requirements",
    image: "/images/placeholders/product-camera.svg",
    relatedProducts: ["outdoor-wi-fi-security-camera", "door-window-sensor"]
  },
  {
    productName: "Outdoor Wi-Fi Security Camera",
    slug: "outdoor-wi-fi-security-camera",
    category: "smart-security-cameras",
    shortDescription: "A practical outdoor monitoring option for homes, small commercial sites, and property projects.",
    lifestyleDescription:
      "Outdoor cameras extend smart security coverage to entrances, parking areas, and property perimeters.",
    keyFeatures: ["Outdoor housing options", "Motion alerts", "Night vision options", "Remote viewing"],
    specifications: { Connectivity: "Wi-Fi", Placement: "Wall mounted", Power: "Adapter or model-specific options", Use: "Outdoor model options" },
    applications: ["Home entrances", "Small offices", "Rental properties", "Commercial spaces"],
    suitableFor: ["Contractors", "Distributors", "Security solution providers"],
    oemOptions: ["Brand packaging", "Model selection support", "Bundle planning"],
    moq: "Confirmed by model and packaging",
    leadTime: "Available after sample confirmation",
    packaging: "Retail box or project packaging",
    certifications: "Discuss according to target country",
    image: "/images/placeholders/product-camera.svg",
    relatedProducts: ["indoor-smart-security-camera", "fingerprint-smart-door-lock"]
  }
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getProductsByCategory(category: string) {
  return products.filter((product) => product.category === category);
}

export function getProduct(category: string, slug: string) {
  return products.find((product) => product.category === category && product.slug === slug);
}
