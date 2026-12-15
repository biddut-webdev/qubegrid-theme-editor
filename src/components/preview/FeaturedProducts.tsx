import { MOCK_PRODUCTS } from "@/lib/mock-products";
import type { ThemeConfig } from "@/types/theme";
import { PreviewLink } from "@/components/preview/PreviewLink";
import { StoreImage } from "@/components/preview/StoreImage";

type FeaturedProductsProps = { theme: ThemeConfig };

export function FeaturedProducts({ theme }: FeaturedProductsProps) {
  if (!theme.products.enabled) return null;

  const selected = new Set(theme.products.selectedIds);
  const count = Number.isFinite(theme.products.count) ? Math.max(0, Math.floor(theme.products.count)) : 0;
  const products = MOCK_PRODUCTS.filter((product) => selected.has(product.id)).slice(0, count);

  return (
    <section className="featured-products" id="collection" aria-labelledby="products-heading">
      <div className="products-heading-row">
        <div>
          <span className="store-eyebrow"><span aria-hidden="true">—</span> The considered collection</span>
          <h2 id="products-heading">{theme.products.heading}</h2>
        </div>
        <PreviewLink className="view-all-link" href="/collections/all">View all pieces <span aria-hidden="true">↗</span></PreviewLink>
      </div>
      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.id}>
              <PreviewLink className="product-image-link" href={`/products/${product.id}`}>
                <StoreImage className="product-image" src={product.imageUrl} alt={product.title} fallbackLabel={`${product.title} product image`} />
                <span className="product-number">0{index + 1}</span>
                <span className="product-quick-view">Discover <span aria-hidden="true">↗</span></span>
              </PreviewLink>
              <div className="product-details">
                <h3><PreviewLink href={`/products/${product.id}`}>{product.title}</PreviewLink></h3>
                <span className="product-price">${product.price.toFixed(2)}</span>
              </div>
              <span className="product-material">Made for everyday rituals</span>
            </article>
          ))}
        </div>
      ) : (
        <div className="products-empty"><span aria-hidden="true">✳</span><p>A new collection is taking root. Check back soon.</p></div>
      )}
    </section>
  );
}
