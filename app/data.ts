export type SectionSlug =
  | "design"
  | "websites"
  | "og-images"
  | "app-store-screenshots"
  | "app-icons"
  | "tools"
  | "skills"
  | "jobs"
  | "info";

export type GalleryItem = {
  id: string;
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  image: string;
  icon?: string;
  video?: string;
  count: number;
  aspect: number;
  accent: string;
  age: number;
  description?: string;
  source?: string;
};

export const browseNav: { slug: SectionSlug; label: string; href: string }[] = [
  { slug: "design", label: "Design", href: "/" },
  { slug: "websites", label: "Websites", href: "/websites" },
  { slug: "og-images", label: "OG Images", href: "/og-images" },
  { slug: "app-store-screenshots", label: "App Screenshots", href: "/app-store-screenshots" },
  { slug: "app-icons", label: "App Icons", href: "/app-icons" },
];

export const resourceNav: { slug: SectionSlug; label: string; href: string }[] = [
  { slug: "tools", label: "Tools", href: "/tools" },
  { slug: "skills", label: "Skills", href: "/skills" },
  { slug: "jobs", label: "Jobs", href: "/jobs" },
];

export const navItems = [...browseNav, ...resourceNav, { slug: "info" as const, label: "Info", href: "/info" }];

const appCategories = [
  "Business",
  "Developer Tools",
  "Education",
  "Finance",
  "Games",
  "Graphics & Design",
  "Health & Fitness",
  "Lifestyle",
  "Music",
  "Photo & Video",
  "Productivity",
  "Social Networking",
  "Travel",
  "Utilities",
];

type AppSeed = [id: string, slug: string, title: string, categorySlug: string, category: string, count: number, video?: boolean];

const appSeeds: AppSeed[] = [
  ["tkvqqjm", "savee", "Savee", "lifestyle", "Lifestyle", 6, true],
  ["oyqgy76", "monument-valley-2", "Monument Valley 2", "games", "Games", 4, true],
  ["oqo4371", "monument-valley", "Monument Valley", "games", "Games", 6, true],
  ["d4r3nnp", "flighty", "Flighty", "travel", "Travel", 6],
  ["63ezoex", "ivory-for-mastodon", "Ivory for Mastodon", "social-networking", "Social Networking", 6],
  ["14n2knf", "md-vinyl", "MD Vinyl", "music", "Music", 6, true],
  ["pl1e6bi", "denim", "Denim", "music", "Music", 6, true],
  ["9ekcmlx", "pure", "PURE", "lifestyle", "Lifestyle", 6],
  ["3fx6gpg", "cursor", "Cursor", "developer-tools", "Developer Tools", 6],
  ["6lc4ss0", "linear-mobile", "Linear Mobile", "business", "Business", 6],
  ["5u5q9sv", "zeitgeist-journal-diary", "Zeitgeist Journal & Diary", "health-fitness", "Health & Fitness", 6],
  ["10vllc7", "picky-ai", "Picky AI", "photo-video", "Photo & Video", 6],
  ["arzhkxh", "comet", "Comet", "utilities", "Utilities", 6, true],
  ["zrqcu5t", "tolan", "Tolan", "health-fitness", "Health & Fitness", 6, true],
  ["y3rh4ml", "orb-social", "Orb Social", "social-networking", "Social Networking", 6],
  ["nmcq2sc", "eight-sleep", "Eight Sleep", "health-fitness", "Health & Fitness", 6],
  ["zcqnicz", "perplexity", "Perplexity", "productivity", "Productivity", 6],
  ["8fcukfl", "joi", "Joi", "productivity", "Productivity", 6],
  ["xc6t617", "grok", "Grok", "utilities", "Utilities", 6],
  ["c3dqkw5", "granola", "Granola", "productivity", "Productivity", 6],
];

export const appItems: GalleryItem[] = appSeeds.map(([id, name, title, categorySlug, category, count, hasVideo], age) => ({
  id,
  slug: `${id}-${name}`,
  title,
  category,
  categorySlug,
  image: `/recent/screens/${name}.webp`,
  icon: `/recent/icons/${name}.webp`,
  video: hasVideo ? `https://cdn.recent.design/items/${id}/app-store/screenshots/0/720.mp4` : undefined,
  count,
  aspect: 0.4615,
  accent: "#202020",
  age,
  description: title === "Savee"
    ? "Browse millions of curated images and videos across design, photography, and motion. Save content from Instagram, your browser, or anywhere on the web, and organize it into boards for moodboarding and team collaboration."
    : `Explore ${title}'s carefully crafted App Store screenshot system and visual storytelling.`,
  source: `https://apps.apple.com/us/search?term=${encodeURIComponent(title)}`,
}));

const legacyImages = [
  "/gallery/verdant-finance.png",
  "/gallery/pastel-towers.png",
  "/gallery/explore-farther.png",
  "/gallery/productivity-dark.png",
];

const generalItems: GalleryItem[] = [
  "Translucent Hand",
  "Petal Album Packaging",
  "Freedrw Waitlist Page",
  "Palette App Icon",
  "Cloudflare Workers Animation",
  "Cards Carousel",
  "Mist Effect",
  "3D Fashion Models",
  "SVG Icon Animation",
  "Chess App Icon",
  "Age Progression Slider",
  "Softie Interactive Toy",
].map((title, index) => ({
  id: `design-${index + 1}`,
  slug: `design-${index + 1}`,
  title,
  category: ["Interface", "Branding", "Product", "Typography", "Motion", "Illustration", "3D"][index % 7],
  categorySlug: ["interface", "branding", "product", "typography", "motion", "illustration", "3d"][index % 7],
  image: legacyImages[index % legacyImages.length],
  count: (index % 6) + 1,
  aspect: [0.56, 1, 1.33, 0.75][index % 4],
  accent: "#202020",
  age: index,
}));

export const sectionConfig: Record<SectionSlug, { title: string; description: string; updated: string; categories: string[] }> = {
  design: { title: "Design", description: "The best design inspiration on the Internet.", updated: "4h ago", categories: ["Web", "Interface", "Branding", "Product", "Typography", "Motion", "Illustration", "3D", "Editorial", "Print", "Packaging"] },
  websites: { title: "Websites", description: "The best website inspiration on the Internet.", updated: "1d ago", categories: ["Agency", "Portfolio", "SaaS", "E-commerce", "Editorial", "Experimental"] },
  "og-images": { title: "OG Images", description: "The best social preview design inspiration on the Internet.", updated: "3d ago", categories: ["Product", "Editorial", "Launch", "Event", "Community"] },
  "app-store-screenshots": { title: "App Screenshots", description: "The best app screenshot inspiration on the Internet.", updated: "4w ago", categories: appCategories },
  "app-icons": { title: "App Icons", description: "The best app icon inspiration on the Internet.", updated: "6d ago", categories: ["3D", "Minimal", "Illustrated", "Utility", "Games"] },
  tools: { title: "Tools", description: "Useful tools for designers and creative teams.", updated: "1w ago", categories: ["Design", "Motion", "AI", "Typography", "Color", "Development"] },
  skills: { title: "Skills", description: "Curated creative skills worth learning.", updated: "1w ago", categories: ["Interface", "Brand", "Motion", "Code", "Strategy"] },
  jobs: { title: "Jobs", description: "Active design roles at ambitious teams.", updated: "Today", categories: ["Product Design", "Brand Design", "Design Engineering", "Research", "Leadership"] },
  info: { title: "Info", description: "Recent is a living archive of noteworthy digital design.", updated: "Today", categories: ["About", "Submissions", "Advertising", "Contact"] },
};

export const validSection = (value: string): value is SectionSlug => value in sectionConfig;

export const itemsForSection = (section: SectionSlug) => {
  if (section === "app-store-screenshots") return appItems;
  return generalItems.map((item, index) => ({
    ...item,
    id: `${section}-${index + 1}`,
    slug: `${section}-${index + 1}`,
    category: sectionConfig[section].categories[index % sectionConfig[section].categories.length],
  }));
};

export const detailMediaForItem = (item: GalleryItem) => {
  if (!appItems.some((candidate) => candidate.id === item.id)) return Array.from({ length: item.count }, () => item.image);
  return Array.from({ length: item.count }, (_, index) => {
    if (index === 0) return item.image;
    return `https://cdn.recent.design/items/${item.id}/app-store/screenshots/${index}/576.webp`;
  });
};

export const findItem = (slug: string) => {
  const appItem = appItems.find((item) => item.slug === slug || item.slug.endsWith(`-${slug}`));
  if (appItem) return { item: appItem, section: "app-store-screenshots" as SectionSlug };
  for (const section of Object.keys(sectionConfig) as SectionSlug[]) {
    const item = itemsForSection(section).find((candidate) => candidate.slug === slug);
    if (item) return { item, section };
  }
  return undefined;
};
