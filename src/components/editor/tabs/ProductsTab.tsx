import { MOCK_PRODUCTS } from "@/lib/mock-products";
import type { ThemeConfig } from "@/types/theme";

type ProductsTabProps = {
  theme: ThemeConfig["products"];
  onChange: (patch: Partial<ThemeConfig["products"]>) => void;
};

export function ProductsTab({ theme, onChange }: ProductsTabProps) {
  const headingError = theme.heading.trim() ? "" : "Enter a section heading.";
  const countValid = Number.isInteger(theme.count) && theme.count >= 0 && theme.count <= MOCK_PRODUCTS.length;
  const countError = countValid ? "" : `Choose a whole number from 0 to ${MOCK_PRODUCTS.length}.`;

  function toggleProduct(productId: string) {
    const selected = new Set(theme.selectedIds);
    if (selected.has(productId)) selected.delete(productId);
    else selected.add(productId);
    onChange({ selectedIds: MOCK_PRODUCTS.filter((product) => selected.has(product.id)).map((product) => product.id) });
  }

  return (
    <div className="tab-fields">
      <div className="field-group-heading"><h3>Featured products</h3><p>Choose the pieces to highlight in your storefront.</p></div>

      <label className="field-label" htmlFor="products-heading">Section heading <span className="required-mark" aria-hidden="true">*</span></label>
      <input
        className="text-field"
        id="products-heading"
        name="heading"
        type="text"
        value={theme.heading}
        onChange={(event) => onChange({ heading: event.target.value })}
        maxLength={80}
        required
        aria-invalid={Boolean(headingError)}
        aria-describedby="products-heading-error"
      />
      <p className="field-error" id="products-heading-error">{headingError}</p>

      <label className="field-label spaced-field-label" htmlFor="products-count">Number of products</label>
      <input
        className="text-field"
        id="products-count"
        name="count"
        type="number"
        inputMode="numeric"
        min={0}
        max={MOCK_PRODUCTS.length}
        step={1}
        value={Number.isFinite(theme.count) ? theme.count : 0}
        onChange={(event) => onChange({ count: event.target.value === "" ? 0 : Number(event.target.value) })}
        required
        aria-invalid={Boolean(countError)}
        aria-describedby="products-count-hint products-count-error"
      />
      <p className="field-hint" id="products-count-hint">Set how many selected products are shown (maximum {MOCK_PRODUCTS.length}).</p>
      <p className="field-error" id="products-count-error">{countError}</p>

      <fieldset className="product-selection-fieldset">
        <legend>Choose products</legend>
        <p className="field-hint">Choose from the local mock catalog. The preview displays up to your count.</p>
        <div className="product-selection-list">
          {MOCK_PRODUCTS.map((product) => {
            const inputId = `select-product-${product.id}`;
            return (
              <label className="product-selection-option" htmlFor={inputId} key={product.id}>
                <input
                  id={inputId}
                  type="checkbox"
                  checked={theme.selectedIds.includes(product.id)}
                  onChange={() => toggleProduct(product.id)}
                />
                <span className="product-selection-copy"><span>{product.title}</span><small>${product.price.toFixed(2)}</small></span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="field-divider" />
      <div className="section-toggle-control">
        <div><span className="field-label">Show featured products</span><p className="field-hint">Hide this section without clearing your selection.</p></div>
        <button
          className={`toggle-switch${theme.enabled ? " is-on" : ""}`}
          type="button"
          role="switch"
          aria-checked={theme.enabled}
          aria-label="Show featured products section"
          onClick={() => onChange({ enabled: !theme.enabled })}
        ><span /></button>
      </div>
    </div>
  );
}
