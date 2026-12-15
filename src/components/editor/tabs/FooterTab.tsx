import type { ThemeConfig } from "@/types/theme";
import { safePreviewHref } from "@/lib/preview-safety";

type FooterTabProps = {
  theme: ThemeConfig["footer"];
  onChange: (patch: Partial<ThemeConfig["footer"]>) => void;
};

function createSocialLinkId() {
  return globalThis.crypto?.randomUUID?.() ?? `social-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function FooterTab({ theme, onChange }: FooterTabProps) {
  function updateSocialLink(id: string, field: "label" | "url", value: string) {
    onChange({ socialLinks: theme.socialLinks.map((link) => link.id === id ? { ...link, [field]: value } : link) });
  }

  function addSocialLink() {
    onChange({ socialLinks: [...theme.socialLinks, { id: createSocialLinkId(), label: "New social link", url: "https://example.com" }] });
  }

  function removeSocialLink(id: string) {
    onChange({ socialLinks: theme.socialLinks.filter((link) => link.id !== id) });
  }

  const descriptionError = theme.description.length > 300 ? "Keep the description to 300 characters or fewer." : "";
  const copyrightError = theme.copyright.length > 120 ? "Keep the copyright text to 120 characters or fewer." : "";

  return (
    <div className="tab-fields">
      <div className="field-group-heading"><h3>Store description</h3><p>A short note about your shop, shown in the footer.</p></div>
      <label className="field-label" htmlFor="footer-description">Description</label>
      <textarea
        className="text-field text-area-field"
        id="footer-description"
        name="description"
        value={theme.description}
        onChange={(event) => onChange({ description: event.target.value })}
        maxLength={300}
        rows={4}
        aria-invalid={Boolean(descriptionError)}
        aria-describedby="footer-description-hint footer-description-error"
      />
      <p className="field-hint" id="footer-description-hint">Up to 300 characters.</p>
      <p className="field-error" id="footer-description-error">{descriptionError}</p>

      <div className="field-divider" />
      <div className="field-group-heading"><h3>Social links</h3><p>Add the social destinations you want customers to find.</p></div>
      <div className="navigation-editor-list">
        {theme.socialLinks.map((link, index) => {
          const labelError = link.label.trim() ? "" : "Enter a social link label.";
          const urlError = safePreviewHref(link.url) ? "" : "Enter a safe http(s) URL or internal path.";
          const labelId = `social-label-${link.id}`;
          const urlId = `social-url-${link.id}`;

          return (
            <fieldset className="navigation-item" key={link.id}>
              <legend>Social link {index + 1}</legend>
              <button
                className="remove-navigation-button"
                type="button"
                onClick={() => removeSocialLink(link.id)}
                aria-label={`Remove social link ${link.label || index + 1}`}
                title="Remove social link"
              ><span aria-hidden="true">×</span></button>
              <label className="field-label" htmlFor={labelId}>Link label <span className="required-mark" aria-hidden="true">*</span></label>
              <input
                className="text-field"
                id={labelId}
                name={`socialLabel-${link.id}`}
                type="text"
                value={link.label}
                onChange={(event) => updateSocialLink(link.id, "label", event.target.value)}
                maxLength={32}
                required
                aria-invalid={Boolean(labelError)}
                aria-describedby={`${labelId}-error`}
              />
              <p className="field-error" id={`${labelId}-error`}>{labelError}</p>
              <label className="field-label nav-url-label" htmlFor={urlId}>Destination <span className="required-mark" aria-hidden="true">*</span></label>
              <input
                className="text-field"
                id={urlId}
                name={`socialUrl-${link.id}`}
                type="text"
                inputMode="url"
                value={link.url}
                onChange={(event) => updateSocialLink(link.id, "url", event.target.value)}
                placeholder="https://instagram.com/your-store"
                required
                aria-invalid={Boolean(urlError)}
                aria-describedby={`${urlId}-hint ${urlId}-error`}
              />
              <p className="field-hint" id={`${urlId}-hint`}>Use an http(s) URL or safe internal path. Preview links do not navigate away.</p>
              <p className="field-error" id={`${urlId}-error`}>{urlError}</p>
            </fieldset>
          );
        })}
      </div>
      <button className="add-navigation-button" type="button" onClick={addSocialLink}>
        <span aria-hidden="true">＋</span> Add social link
      </button>

      <div className="field-divider" />
      <label className="field-label" htmlFor="footer-copyright">Copyright text</label>
      <input
        className="text-field"
        id="footer-copyright"
        name="copyright"
        type="text"
        value={theme.copyright}
        onChange={(event) => onChange({ copyright: event.target.value })}
        maxLength={120}
        aria-invalid={Boolean(copyrightError)}
        aria-describedby="footer-copyright-hint footer-copyright-error"
      />
      <p className="field-hint" id="footer-copyright-hint">Shown at the bottom of the storefront footer.</p>
      <p className="field-error" id="footer-copyright-error">{copyrightError}</p>
    </div>
  );
}
