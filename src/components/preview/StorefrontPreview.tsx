import type { CSSProperties } from "react";
import { FeaturedProducts } from "@/components/preview/FeaturedProducts";
import { HeroSection } from "@/components/preview/HeroSection";
import { StoreFooter } from "@/components/preview/StoreFooter";
import { StoreHeader } from "@/components/preview/StoreHeader";
import type { ThemeConfig } from "@/types/theme";

type StorefrontPreviewProps = {
  theme: ThemeConfig;
  mode: "desktop" | "mobile";
};

export function StorefrontPreview({ theme, mode }: StorefrontPreviewProps) {
  const storeFonts = {
    editorial: 'Georgia, "Times New Roman", serif',
    modern: 'Arial, Helvetica, sans-serif',
    classic: '"Palatino Linotype", "Book Antiqua", Palatino, serif',
  } as const;
  const storefrontStyle = {
    "--theme-primary": theme.general.primaryColor,
    "--theme-secondary": theme.general.secondaryColor,
    "--store-font-family": storeFonts[theme.general.font],
  } as CSSProperties;

  return (
    <div className={`preview-frame preview-frame--${mode}`}>
      <div className={`storefront storefront--${mode}`} style={storefrontStyle}>
        <StoreHeader theme={theme} />
        <div className="store-main">
          <HeroSection theme={theme} />
          <FeaturedProducts theme={theme} />
        </div>
        <StoreFooter theme={theme} />
      </div>
    </div>
  );
}
