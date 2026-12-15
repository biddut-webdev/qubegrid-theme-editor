import type { ThemeConfig } from "@/types/theme";

type GeneralTabProps = {
  theme: ThemeConfig["general"];
  onChange: (patch: Partial<ThemeConfig["general"]>) => void;
};

const colorFields = [
  { key: "primaryColor", id: "primary-color", label: "Primary color", hint: "Used for the wordmark, buttons, and key accents." },
  { key: "secondaryColor", id: "secondary-color", label: "Secondary color", hint: "Used for small highlights and decorative details." },
] as const;

export function GeneralTab({ theme, onChange }: GeneralTabProps) {
  const storeNameError = theme.storeName.trim().length === 0 ? "Enter a store name." : "";

  return (
    <div className="tab-fields">
      <label className="field-label" htmlFor="store-name">Store name <span className="required-mark" aria-hidden="true">*</span></label>
      <input
        className="text-field"
        id="store-name"
        name="storeName"
        type="text"
        autoComplete="organization"
        value={theme.storeName}
        onChange={(event) => onChange({ storeName: event.target.value })}
        placeholder="Your store name"
        maxLength={48}
        required
        aria-invalid={Boolean(storeNameError)}
        aria-describedby="store-name-hint store-name-error"
      />
      <p className="field-hint" id="store-name-hint">Shown in your storefront header and browser preview.</p>
      <p className="field-error" id="store-name-error">{storeNameError}</p>

      <div className="field-divider" />
      <div className="field-group-heading"><h3>Brand colors</h3><p>Choose the colors that define your storefront.</p></div>
      <div className="color-field-list">
        {colorFields.map(({ key, id, label, hint }) => (
          <div className="color-field" key={key}>
            <div className="color-field-copy">
              <label className="field-label" htmlFor={id}>{label}</label>
              <p className="field-hint">{hint}</p>
            </div>
            <div className="color-picker-wrap">
              <input
                className="color-picker"
                id={id}
                name={key}
                type="color"
                value={theme[key]}
                onChange={(event) => onChange({ [key]: event.target.value })}
                aria-label={`${label} picker`}
              />
              <code>{theme[key].toUpperCase()}</code>
            </div>
          </div>
        ))}
      </div>

      <div className="field-divider" />
      <label className="field-label" htmlFor="store-font">Store typography</label>
      <select
        className="text-field select-field"
        id="store-font"
        name="font"
        value={theme.font}
        onChange={(event) => onChange({ font: event.target.value as ThemeConfig["general"]["font"] })}
        aria-describedby="store-font-hint"
      >
        <option value="editorial">Editorial serif</option>
        <option value="modern">Modern sans serif</option>
        <option value="classic">Classic book serif</option>
      </select>
      <p className="field-hint" id="store-font-hint">A safe system font pairing is used in the preview.</p>
    </div>
  );
}
