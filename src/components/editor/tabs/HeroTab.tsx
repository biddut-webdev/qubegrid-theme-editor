import type { ThemeConfig } from "@/types/theme";
import { safeImageSrc, safePreviewHref } from "@/lib/preview-safety";

type HeroTabProps = {
  theme: ThemeConfig["hero"];
  onChange: (patch: Partial<ThemeConfig["hero"]>) => void;
};

export function HeroTab({ theme, onChange }: HeroTabProps) {
  const headingError = theme.heading.trim() ? "" : "Enter a hero heading.";
  const subheadingError = theme.subheading.trim() ? "" : "Enter a hero description.";
  const imageError = theme.imageUrl.trim() && !safeImageSrc(theme.imageUrl) ? "Use a safe http(s) image URL or a local path beginning with /." : "";
  const buttonTextError = theme.buttonText.trim() ? "" : "Enter call-to-action text.";
  const buttonUrlError = safePreviewHref(theme.buttonUrl) ? "" : "Enter a safe http(s) URL or internal path.";

  return (
    <div className="tab-fields">
      <div className="field-group-heading"><h3>Hero content</h3><p>Set the opening message visitors see in your store.</p></div>

      <label className="field-label" htmlFor="hero-heading">Heading <span className="required-mark" aria-hidden="true">*</span></label>
      <input
        className="text-field"
        id="hero-heading"
        name="heading"
        type="text"
        value={theme.heading}
        onChange={(event) => onChange({ heading: event.target.value })}
        maxLength={100}
        required
        aria-invalid={Boolean(headingError)}
        aria-describedby="hero-heading-error"
      />
      <p className="field-error" id="hero-heading-error">{headingError}</p>

      <label className="field-label spaced-field-label" htmlFor="hero-subheading">Description <span className="required-mark" aria-hidden="true">*</span></label>
      <textarea
        className="text-field text-area-field"
        id="hero-subheading"
        name="subheading"
        value={theme.subheading}
        onChange={(event) => onChange({ subheading: event.target.value })}
        maxLength={240}
        rows={3}
        required
        aria-invalid={!theme.subheading.trim()}
        aria-describedby="hero-subheading-hint hero-subheading-error"
      />
      <p className="field-hint" id="hero-subheading-hint">Keep it concise and inviting, up to 240 characters.</p>
      <p className="field-error" id="hero-subheading-error">{subheadingError}</p>

      <div className="field-divider" />
      <label className="field-label" htmlFor="hero-image-url">Background image URL</label>
      <input
        className="text-field"
        id="hero-image-url"
        name="imageUrl"
        type="text"
        inputMode="url"
        autoComplete="url"
        value={theme.imageUrl}
        onChange={(event) => onChange({ imageUrl: event.target.value })}
        placeholder="https://example.com/hero.jpg"
        aria-invalid={Boolean(imageError)}
        aria-describedby="hero-image-hint hero-image-error"
      />
      <p className="field-hint" id="hero-image-hint">Optional. Use an http(s) image URL or safe local path.</p>
      <p className="field-error" id="hero-image-error">{imageError}</p>

      <div className="field-divider" />
      <label className="field-label" htmlFor="hero-button-text">Button text <span className="required-mark" aria-hidden="true">*</span></label>
      <input
        className="text-field"
        id="hero-button-text"
        name="buttonText"
        type="text"
        value={theme.buttonText}
        onChange={(event) => onChange({ buttonText: event.target.value })}
        maxLength={40}
        required
        aria-invalid={Boolean(buttonTextError)}
        aria-describedby="hero-button-text-error"
      />
      <p className="field-error" id="hero-button-text-error">{buttonTextError}</p>

      <label className="field-label spaced-field-label" htmlFor="hero-button-url">Button destination <span className="required-mark" aria-hidden="true">*</span></label>
      <input
        className="text-field"
        id="hero-button-url"
        name="buttonUrl"
        type="text"
        inputMode="url"
        value={theme.buttonUrl}
        onChange={(event) => onChange({ buttonUrl: event.target.value })}
        placeholder="/collections/all"
        required
        aria-invalid={Boolean(buttonUrlError)}
        aria-describedby="hero-button-url-hint hero-button-url-error"
      />
      <p className="field-hint" id="hero-button-url-hint">Use an internal path or http(s) URL. The preview will not navigate away.</p>
      <p className="field-error" id="hero-button-url-error">{buttonUrlError}</p>

      <div className="field-divider" />
      <div className="section-toggle-control">
        <div><span className="field-label">Show hero section</span><p className="field-hint">Hide the hero without losing its content.</p></div>
        <button
          className={`toggle-switch${theme.enabled ? " is-on" : ""}`}
          type="button"
          role="switch"
          aria-checked={theme.enabled}
          aria-label="Show hero section"
          onClick={() => onChange({ enabled: !theme.enabled })}
        ><span /></button>
      </div>
    </div>
  );
}
