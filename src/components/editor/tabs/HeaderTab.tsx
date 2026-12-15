import type { ThemeConfig } from "@/types/theme";
import { safeImageSrc, safePreviewHref } from "@/lib/preview-safety";

type HeaderTabProps = {
  theme: ThemeConfig["header"];
  onChange: (patch: Partial<ThemeConfig["header"]>) => void;
};

function createNavigationItemId() {
  return globalThis.crypto?.randomUUID?.() ?? `nav-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function HeaderTab({ theme, onChange }: HeaderTabProps) {
  const logoError = theme.logoUrl.trim() && !safeImageSrc(theme.logoUrl) ? "Use an http(s) URL or a safe local path beginning with /." : "";

  function updateNavigationItem(id: string, field: "label" | "url", value: string) {
    onChange({ navItems: theme.navItems.map((item) => item.id === id ? { ...item, [field]: value } : item) });
  }

  function addNavigationItem() {
    onChange({ navItems: [...theme.navItems, { id: createNavigationItemId(), label: "New link", url: "/" }] });
  }

  function removeNavigationItem(id: string) {
    onChange({ navItems: theme.navItems.filter((item) => item.id !== id) });
  }

  return (
    <div className="tab-fields">
      <div className="field-group-heading"><h3>Store logo</h3><p>Add a wordmark image, or keep the text branding.</p></div>
      <label className="field-label" htmlFor="header-logo-url">Logo image URL</label>
      <input
        className="text-field"
        id="header-logo-url"
        name="logoUrl"
        type="text"
        inputMode="url"
        autoComplete="url"
        value={theme.logoUrl}
        onChange={(event) => onChange({ logoUrl: event.target.value })}
        placeholder="https://example.com/logo.png"
        aria-invalid={Boolean(logoError)}
        aria-describedby="logo-url-hint logo-url-error"
      />
      <p className="field-hint" id="logo-url-hint">Use an http(s) image address. Broken or unsafe images fall back to the store wordmark.</p>
      <p className="field-error" id="logo-url-error">{logoError}</p>

      <div className="field-divider" />
      <div className="field-group-heading"><h3>Navigation</h3><p>Arrange the links shown in your store header.</p></div>
      <div className="navigation-editor-list">
        {theme.navItems.map((item, index) => {
          const labelError = item.label.trim().length === 0 ? "Enter a link label." : "";
          const urlError = !safePreviewHref(item.url) ? "Enter a safe http(s) URL or internal path (for example, /collections/all)." : "";
          const labelId = `nav-label-${item.id}`;
          const urlId = `nav-url-${item.id}`;

          return (
            <fieldset className="navigation-item" key={item.id}>
              <legend>Menu item {index + 1}</legend>
              <button
                className="remove-navigation-button"
                type="button"
                onClick={() => removeNavigationItem(item.id)}
                aria-label={`Remove menu item ${item.label || index + 1}`}
                title="Remove menu item"
              >
                <span aria-hidden="true">×</span>
              </button>
              <label className="field-label" htmlFor={labelId}>Link label <span className="required-mark" aria-hidden="true">*</span></label>
              <input
                className="text-field"
                id={labelId}
                type="text"
                value={item.label}
                onChange={(event) => updateNavigationItem(item.id, "label", event.target.value)}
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
                type="text"
                inputMode="url"
                value={item.url}
                onChange={(event) => updateNavigationItem(item.id, "url", event.target.value)}
                placeholder="/collections/all"
                required
                aria-invalid={Boolean(urlError)}
                aria-describedby={`${urlId}-hint ${urlId}-error`}
              />
              <p className="field-hint" id={`${urlId}-hint`}>Internal path or http(s) URL. Preview links do not navigate away.</p>
              <p className="field-error" id={`${urlId}-error`}>{urlError}</p>
            </fieldset>
          );
        })}
      </div>
      <button className="add-navigation-button" type="button" onClick={addNavigationItem}>
        <span aria-hidden="true">＋</span> Add menu item
      </button>

      <div className="field-divider" />
      <div className="announcement-control">
        <div><span className="field-label">Announcement bar</span><p className="field-hint">Show a short message above your store header.</p></div>
        <button
          className={`toggle-switch${theme.showAnnouncement ? " is-on" : ""}`}
          type="button"
          role="switch"
          aria-checked={theme.showAnnouncement}
          aria-label="Show announcement bar"
          onClick={() => onChange({ showAnnouncement: !theme.showAnnouncement })}
        >
          <span />
        </button>
      </div>
    </div>
  );
}
