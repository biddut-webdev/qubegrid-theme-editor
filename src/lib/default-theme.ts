import type { ThemeConfig } from "@/types/theme";

export const DEFAULT_THEME: ThemeConfig = {
  general: {
    storeName: "Morrow & Moss",
    primaryColor: "#29483B",
    secondaryColor: "#C9785B",
    font: "editorial",
  },
  header: {
    logoUrl: "",
    navItems: [
      { id: "nav-shop", label: "Shop", url: "/collections/all" },
      { id: "nav-story", label: "Our story", url: "/pages/our-story" },
      { id: "nav-journal", label: "Journal", url: "/blogs/journal" },
    ],
    showAnnouncement: true,
  },
  hero: {
    heading: "Bring a little nature home",
    subheading: "Thoughtful objects for slower, greener living.",
    imageUrl: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=90",
    buttonText: "Explore the collection",
    buttonUrl: "/collections/all",
    enabled: true,
  },
  products: {
    heading: "Made for everyday rituals",
    count: 4,
    selectedIds: ["moss-planter", "clay-vase", "linen-throw", "herb-kit"],
    enabled: true,
  },
  footer: {
    description: "Small-batch finds for a more considered home.",
    socialLinks: [
      { id: "social-instagram", label: "Instagram", url: "https://instagram.com" },
      { id: "social-pinterest", label: "Pinterest", url: "https://pinterest.com" },
    ],
    copyright: "© 2026 Morrow & Moss",
  },
};
