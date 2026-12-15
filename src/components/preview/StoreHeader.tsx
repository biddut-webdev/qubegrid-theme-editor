import type { ThemeConfig } from "@/types/theme";
import { PreviewLink } from "@/components/preview/PreviewLink";
import { StoreImage } from "@/components/preview/StoreImage";

type StoreHeaderProps = { theme: ThemeConfig };

export function StoreHeader({ theme }: StoreHeaderProps) {
  return (
    <>
      {theme.header.showAnnouncement && (
        <div className="store-announcement">
          <span className="announcement-sparkle" aria-hidden="true">✳</span>
          Considered goods for a more grounded home <span aria-hidden="true">·</span> Complimentary shipping over $75
        </div>
      )}
      <header className="store-header">
        <PreviewLink className="store-brand-link" href="/">
          {theme.header.logoUrl.trim() ? (
            <StoreImage className="store-logo-image" src={theme.header.logoUrl} alt={`${theme.general.storeName} logo`} fallbackLabel={theme.general.storeName} />
          ) : (
            <span className="store-logo-mark" aria-hidden="true">m</span>
          )}
          <span className="store-wordmark">{theme.general.storeName}</span>
        </PreviewLink>
        <nav className="store-navigation" aria-label={`${theme.general.storeName} navigation`}>
          {theme.header.navItems.map((item) => (
            <PreviewLink key={item.id} href={item.url}>{item.label}</PreviewLink>
          ))}
        </nav>
        <PreviewLink className="store-bag" href="/cart">
          Bag <span className="bag-count">(0)</span>
        </PreviewLink>
      </header>
    </>
  );
}
