import { DEFAULT_THEME } from "@/lib/default-theme";
import { MOCK_PRODUCTS } from "@/lib/mock-products";
import { safeImageSrc, safePreviewHref } from "@/lib/preview-safety";
import type { NavigationItem, SocialLink, ThemeConfig } from "@/types/theme";

export const THEME_STORAGE_KEY = "qubegrid-theme-v1";
const STORAGE_VERSION = 1;
const VALID_FONTS = new Set(["editorial", "modern", "classic"]);
const VALID_PRODUCT_IDS = new Set(MOCK_PRODUCTS.map((product) => product.id));
const HEX_COLOR_PATTERN = /^#[\da-f]{6}$/i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validString(value: unknown, maxLength: number): value is string {
  return typeof value === "string" && value.length <= maxLength;
}

function validateNavigationItems(value: unknown): NavigationItem[] | null {
  if (!Array.isArray(value)) return null;

  const usedIds = new Set<string>();
  return value.flatMap((entry): NavigationItem[] => {
    if (!isRecord(entry)) return [];
    const { id, label, url } = entry;
    if (
      typeof id !== "string" || !id.trim() || usedIds.has(id) ||
      !validString(label, 32) || !label.trim() ||
      typeof url !== "string" || !safePreviewHref(url)
    ) return [];

    usedIds.add(id);
    return [{ id, label, url }];
  });
}

function validateSocialLinks(value: unknown): SocialLink[] | null {
  if (!Array.isArray(value)) return null;

  const usedIds = new Set<string>();
  return value.flatMap((entry): SocialLink[] => {
    if (!isRecord(entry)) return [];
    const { id, label, url } = entry;
    if (
      typeof id !== "string" || !id.trim() || usedIds.has(id) ||
      !validString(label, 32) || !label.trim() ||
      typeof url !== "string" || !safePreviewHref(url)
    ) return [];

    usedIds.add(id);
    return [{ id, label, url }];
  });
}

function mergeTheme(value: unknown): ThemeConfig {
  if (!isRecord(value)) return DEFAULT_THEME;

  const general = isRecord(value.general) ? value.general : {};
  const header = isRecord(value.header) ? value.header : {};
  const hero = isRecord(value.hero) ? value.hero : {};
  const products = isRecord(value.products) ? value.products : {};
  const footer = isRecord(value.footer) ? value.footer : {};

  const navItems = validateNavigationItems(header.navItems);
  const socialLinks = validateSocialLinks(footer.socialLinks);
  const selectedIds = Array.isArray(products.selectedIds)
    ? [...new Set(products.selectedIds.filter((id): id is string => typeof id === "string" && VALID_PRODUCT_IDS.has(id)))]
    : [...DEFAULT_THEME.products.selectedIds];

  const primaryColor = general.primaryColor;
  const secondaryColor = general.secondaryColor;
  const font = general.font;
  const count = products.count;
  const logoUrl = header.logoUrl;
  const imageUrl = hero.imageUrl;
  const buttonUrl = hero.buttonUrl;

  return {
    general: {
      storeName: validString(general.storeName, 48) && general.storeName.trim()
        ? general.storeName
        : DEFAULT_THEME.general.storeName,
      primaryColor: typeof primaryColor === "string" && HEX_COLOR_PATTERN.test(primaryColor)
        ? primaryColor
        : DEFAULT_THEME.general.primaryColor,
      secondaryColor: typeof secondaryColor === "string" && HEX_COLOR_PATTERN.test(secondaryColor)
        ? secondaryColor
        : DEFAULT_THEME.general.secondaryColor,
      font: typeof font === "string" && VALID_FONTS.has(font)
        ? font as ThemeConfig["general"]["font"]
        : DEFAULT_THEME.general.font,
    },
    header: {
      logoUrl: typeof logoUrl === "string" && (!logoUrl.trim() || safeImageSrc(logoUrl))
        ? logoUrl
        : DEFAULT_THEME.header.logoUrl,
      navItems: navItems ?? [...DEFAULT_THEME.header.navItems],
      showAnnouncement: typeof header.showAnnouncement === "boolean"
        ? header.showAnnouncement
        : DEFAULT_THEME.header.showAnnouncement,
    },
    hero: {
      heading: validString(hero.heading, 100) && hero.heading.trim() ? hero.heading : DEFAULT_THEME.hero.heading,
      subheading: validString(hero.subheading, 240) ? hero.subheading : DEFAULT_THEME.hero.subheading,
      imageUrl: typeof imageUrl === "string" && (!imageUrl.trim() || safeImageSrc(imageUrl))
        ? imageUrl
        : DEFAULT_THEME.hero.imageUrl,
      buttonText: validString(hero.buttonText, 40) && hero.buttonText.trim()
        ? hero.buttonText
        : DEFAULT_THEME.hero.buttonText,
      buttonUrl: typeof buttonUrl === "string" && safePreviewHref(buttonUrl)
        ? buttonUrl
        : DEFAULT_THEME.hero.buttonUrl,
      enabled: typeof hero.enabled === "boolean" ? hero.enabled : DEFAULT_THEME.hero.enabled,
    },
    products: {
      heading: validString(products.heading, 80) && products.heading.trim()
        ? products.heading
        : DEFAULT_THEME.products.heading,
      count: typeof count === "number" && Number.isInteger(count) && count >= 0 && count <= MOCK_PRODUCTS.length
        ? count
        : DEFAULT_THEME.products.count,
      selectedIds,
      enabled: typeof products.enabled === "boolean" ? products.enabled : DEFAULT_THEME.products.enabled,
    },
    footer: {
      description: validString(footer.description, 300) ? footer.description : DEFAULT_THEME.footer.description,
      socialLinks: socialLinks ?? [...DEFAULT_THEME.footer.socialLinks],
      copyright: validString(footer.copyright, 120) ? footer.copyright : DEFAULT_THEME.footer.copyright,
    },
  };
}

export function readThemeFromStorage(storage: Storage): ThemeConfig {
  const stored = storage.getItem(THEME_STORAGE_KEY);
  if (!stored) return DEFAULT_THEME;

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    return DEFAULT_THEME;
  }

  if (!isRecord(parsed) || parsed.version !== STORAGE_VERSION || !isRecord(parsed.theme)) {
    return DEFAULT_THEME;
  }

  return mergeTheme(parsed.theme);
}

export function writeThemeToStorage(storage: Storage, theme: ThemeConfig): void {
  storage.setItem(THEME_STORAGE_KEY, JSON.stringify({ version: STORAGE_VERSION, theme }));
}
