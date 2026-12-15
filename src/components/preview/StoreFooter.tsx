import type { ThemeConfig } from "@/types/theme";
import { PreviewLink } from "@/components/preview/PreviewLink";

type StoreFooterProps = { theme: ThemeConfig };

export function StoreFooter({ theme }: StoreFooterProps) {
  return (
    <footer className="store-footer" id="story">
      <div className="footer-topline"><span>Live gently. Choose well.</span><span className="footer-flower" aria-hidden="true">✳</span></div>
      <div className="footer-main">
        <div className="footer-brand-column">
          <PreviewLink className="footer-wordmark" href="/">{theme.general.storeName}<span>.</span></PreviewLink>
          <p>{theme.footer.description}</p>
        </div>
        <div className="footer-links-column">
          <span className="footer-label">Find us elsewhere</span>
          <div className="footer-social-links">
            {theme.footer.socialLinks.map((link) => (
              <PreviewLink key={link.id} href={link.url}>{link.label}<span aria-hidden="true">↗</span></PreviewLink>
            ))}
          </div>
        </div>
        <div className="footer-note"><span className="footer-label">A note from us</span><p>Rooted in care. Made for the long way home.</p></div>
      </div>
      <div className="footer-bottom"><span>{theme.footer.copyright}</span><span>Small choices, softer footprint.</span></div>
    </footer>
  );
}
