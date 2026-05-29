export interface FeaturedListing {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  image: string;
  imageAlt: string;
  href: string;
}

export const featuredListings: FeaturedListing[] = [
  {
    id: "holistic-healing-centre",
    name: "Holistic Healing Centre",
    tagline: "Natural & Complementary Therapies",
    description: "A sanctuary for mind, body and spirit. Offering reiki, crystal healing, sound therapy and holistic wellness consultations.",
    category: "Health & Wellbeing",
    image: "/images/listing-healing.png",
    imageAlt: "Pink lotus flower with healing crystals and candles",
    href: "/listings/holistic-healing-centre",
  },
  {
    id: "organic-farm-market",
    name: "Organic Farm Market",
    tagline: "Fresh & Local Produce",
    description: "100% organic, locally grown fruit, vegetables and artisan produce. Supporting sustainable farming and conscious eating.",
    category: "Food & Drink",
    image: "/images/listing-farm.png",
    imageAlt: "Rustic basket overflowing with fresh organic vegetables and fruit",
    href: "/listings/organic-farm-market",
  },
  {
    id: "freedom-tech-solutions",
    name: "Freedom Tech Solutions",
    tagline: "Privacy-Focused IT Services",
    description: "Ethical technology consultancy specialising in privacy, digital security and open-source solutions for individuals and businesses.",
    category: "Technology",
    image: "/images/listing-tech.png",
    imageAlt: "Glowing WiFi and shield icon representing privacy-focused technology",
    href: "/listings/freedom-tech-solutions",
  },
  {
    id: "conscious-living-crafts",
    name: "Conscious Living Crafts",
    tagline: "Handmade & Eco-Friendly Goods",
    description: "Beautifully crafted, eco-conscious candles, crystals, herbal products and artisan gifts made with love and intention.",
    category: "Crafts & Lifestyle",
    image: "/images/listing-crafts.png",
    imageAlt: "Artisan candles, crystals and handmade eco-friendly crafts",
    href: "/listings/conscious-living-crafts",
  },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Listings", href: "/listings" },
  { label: "About Us", href: "/about" },
  { label: "Community Forum", href: "/forum" },
] as const;

export const categoryOptions = [
  "All Categories",
  "Health & Wellbeing",
  "Food & Drink",
  "Technology",
  "Crafts & Lifestyle",
  "Education & Coaching",
  "Eco & Sustainability",
  "Arts & Creative",
  "Finance & Legal",
  "Other",
] as const;

export const locationOptions = [
  "All Locations",
  "London",
  "South East",
  "South West",
  "East of England",
  "Midlands",
  "North West",
  "North East",
  "Yorkshire",
  "Scotland",
  "Wales",
  "Northern Ireland",
] as const;
