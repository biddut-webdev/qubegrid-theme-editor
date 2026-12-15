import type { ThemeConfig } from "@/types/theme";
import { PreviewLink } from "@/components/preview/PreviewLink";
import { StoreImage } from "@/components/preview/StoreImage";

type HeroSectionProps = { theme: ThemeConfig };

export function HeroSection({ theme }: HeroSectionProps) {
  if (!theme.hero.enabled) return null;

  return (
    <section className="store-hero" aria-labelledby="store-hero-heading">
      <div className="hero-copy">
        <span className="store-eyebrow"><span aria-hidden="true">✳</span> A slower kind of living</span>
        <h1 id="store-hero-heading">{theme.hero.heading}</h1>
        <p>{theme.hero.subheading}</p>
        <PreviewLink className="hero-cta" href={theme.hero.buttonUrl}>
          {theme.hero.buttonText}<span aria-hidden="true">↗</span>
        </PreviewLink>
        <div className="hero-assurance"><span aria-hidden="true">✦</span> Made thoughtfully, chosen to last</div>
      </div>
      <div className="hero-image-wrap">
        <StoreImage className="hero-image" src={theme.hero.imageUrl} alt="Sculptural greenery and natural textures in a warm, considered home" fallbackLabel="Botanical still life" />
        <span className="hero-image-caption"><span>01 / 04</span><span>Nature, brought closer</span></span>
        <span className="hero-image-stamp" aria-hidden="true">GROW<br />SLOW</span>
      </div>
    </section>
  );
}
