export type StoreFont = "editorial" | "modern" | "classic";

export type NavigationItem = {
  id: string;
  label: string;
  url: string;
};

export type SocialLink = {
  id: string;
  label: string;
  url: string;
};

export type ThemeConfig = {
  general: {
    storeName: string;
    primaryColor: string;
    secondaryColor: string;
    font: StoreFont;
  };
  header: {
    logoUrl: string;
    navItems: NavigationItem[];
    showAnnouncement: boolean;
  };
  hero: {
    heading: string;
    subheading: string;
    imageUrl: string;
    buttonText: string;
    buttonUrl: string;
    enabled: boolean;
  };
  products: {
    heading: string;
    count: number;
    selectedIds: string[];
    enabled: boolean;
  };
  footer: {
    description: string;
    socialLinks: SocialLink[];
    copyright: string;
  };
};

export type Product = {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
};

export type EditorTab = "General" | "Header" | "Hero" | "Products" | "Footer";
export type PreviewMode = "desktop" | "mobile";
