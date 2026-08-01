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
  slug: string;
  title: string;
  category: string;
  image: string;
  count: number;
  accent: string;
  age: number;
};

export const navItems: { slug: SectionSlug; label: string; href: string; new?: boolean }[] = [
  { slug: "design", label: "Design", href: "/" },
  { slug: "websites", label: "Websites", href: "/websites" },
  { slug: "og-images", label: "OG Images", href: "/og-images" },
  { slug: "app-store-screenshots", label: "App Screenshots", href: "/app-store-screenshots" },
  { slug: "app-icons", label: "App Icons", href: "/app-icons" },
  { slug: "tools", label: "Tools", href: "/tools" },
  { slug: "skills", label: "Skills", href: "/skills" },
  { slug: "jobs", label: "Jobs", href: "/jobs", new: true },
  { slug: "info", label: "Info", href: "/info" },
];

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

const images = [
  "/gallery/verdant-finance.png",
  "/gallery/pastel-towers.png",
  "/gallery/explore-farther.png",
  "/gallery/productivity-dark.png",
];

const appNames = [
  "Savee",
  "MD Vinyl",
  "Zeitgeist Journal & Diary",
  "Eight Sleep",
  "Monument Valley 2",
  "Denim",
  "Picky AI",
  "Perplexity",
  "Monument Valley",
  "PURE",
  "Comet",
  "Joi",
  "Flighty",
  "Cursor",
  "Tolan",
  "Grok",
  "Ivory for Mastodon",
  "Linear Mobile",
  "Orb Social",
  "Granola",
];

const appCategoryOrder = [...appCategories, ...appCategories.slice(0, 6)];

export const appItems: GalleryItem[] = appNames.map((title, index) => ({
  slug: title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  title,
  category: appCategoryOrder[index],
  image: images[index % images.length],
  count: index === 4 ? 4 : 6,
  accent: ["#163b2b", "#f0a58b", "#4338ca", "#101114"][index % 4],
  age: index,
}));

const generalItems: GalleryItem[] = [
  "3D Knot",
  "Alpha Trading App",
  "iTunes Icon 3D Redesign",
  "X Money Transaction Cards",
  "Time",
  "Pixel Art VFX Sprites",
  "Recursive Surface Erosion",
  "Uploading Button",
  "Cash App Transfer",
  "GameCube macOS",
  "Liquid Glass Waves",
  "Dark Mode Auth Screens",
  "CO'WATCH Concept",
  "AI Image Generation Reveal",
  "Ghost App Icon Concepts",
  "Glitch Fashion",
  "Gradient Motion Study",
  "AI Task Progress Pills",
  "Logo Explorations",
  "QED Website Footer",
].map((title, index) => ({
  slug: `design-${index + 1}`,
  title,
  category: ["Interface", "Branding", "Product", "Typography", "Motion", "Illustration", "3D"][index % 7],
  image: images[(index + 1) % images.length],
  count: (index % 6) + 1,
  accent: ["#111", "#e9aa94", "#312e81", "#052e25"][index % 4],
  age: index,
}));

export const sectionConfig: Record<SectionSlug, { title: string; description: string; updated: string; categories: string[] }> = {
  design: { title: "Design", description: "The best design inspiration on the Internet.", updated: "4h ago", categories: ["Web", "Interface", "Branding", "Product", "Typography", "Motion", "Illustration", "3D", "Editorial", "Print", "Packaging"] },
  websites: { title: "Websites", description: "The best website inspiration on the Internet.", updated: "1d ago", categories: ["Agency", "Portfolio", "SaaS", "E-commerce", "Editorial", "Experimental"] },
  "og-images": { title: "OG Images", description: "The best social preview design inspiration on the Internet.", updated: "3d ago", categories: ["Product", "Editorial", "Launch", "Event", "Community"] },
  "app-store-screenshots": { title: "App Screenshots", description: "The best app screenshot inspiration on the Internet.", updated: "2w ago", categories: appCategories },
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
    slug: `${section}-${index + 1}`,
    category: sectionConfig[section].categories[index % sectionConfig[section].categories.length],
  }));
};

export const findItem = (slug: string) => {
  const appItem = appItems.find((item) => item.slug === slug);
  if (appItem) return { item: appItem, section: "app-store-screenshots" as SectionSlug };
  for (const section of Object.keys(sectionConfig) as SectionSlug[]) {
    const item = itemsForSection(section).find((candidate) => candidate.slug === slug);
    if (item) return { item, section };
  }
  return undefined;
};
