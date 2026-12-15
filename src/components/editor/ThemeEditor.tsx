"use client";

import { StorefrontPreview } from "@/components/preview/StorefrontPreview";
import { GeneralTab } from "@/components/editor/tabs/GeneralTab";
import { HeaderTab } from "@/components/editor/tabs/HeaderTab";
import { HeroTab } from "@/components/editor/tabs/HeroTab";
import { ProductsTab } from "@/components/editor/tabs/ProductsTab";
import { FooterTab } from "@/components/editor/tabs/FooterTab";
import { useThemeEditor } from "@/hooks/useThemeEditor";
import type { EditorTab } from "@/types/theme";

const tabs: EditorTab[] = ["General", "Header", "Hero", "Products", "Footer"];
const tabDescriptions: Record<EditorTab, string> = {
  General: "Store identity, colors, and typography will be configured here.",
  Header: "Logo, navigation links, and announcement settings will be configured here.",
  Hero: "Hero copy, imagery, call to action, and visibility will be configured here.",
  Products: "Featured product selection, heading, count, and visibility will be configured here.",
  Footer: "Store description, social links, and copyright will be configured here.",
};

export function ThemeEditor() {
  const editor = useThemeEditor();

  return (
    <main className="editor-shell">
      <aside className="editor-panel" aria-label="Theme customization">
        <div className="editor-brand"><span className="brand-mark">m</span><span>morrow<span className="brand-dot">.</span></span></div>
        <div className="editor-heading">
          <div><p className="kicker">STOREFRONT DESIGN</p><h1>Theme editor</h1></div>
          <span className={`save-state${!editor.storageAvailable ? " is-unavailable" : ""}`} role="status" aria-live="polite">
            <span />{!editor.isHydrated ? "Restoring theme" : editor.storageAvailable ? "Saved locally" : "Storage unavailable"}
          </span>
        </div>
        <div
          className="tab-list"
          role="tablist"
          aria-label="Theme settings"
          onKeyDown={(event) => {
            const currentIndex = tabs.indexOf(editor.activeTab);
            let nextIndex: number | undefined;
            if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % tabs.length;
            if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
            if (event.key === "Home") nextIndex = 0;
            if (event.key === "End") nextIndex = tabs.length - 1;
            if (nextIndex !== undefined) {
              event.preventDefault();
              editor.setActiveTab(tabs[nextIndex]);
              document.getElementById(`tab-${tabs[nextIndex].toLowerCase()}`)?.focus();
            }
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              id={`tab-${tab.toLowerCase()}`}
              aria-controls="tab-content"
              aria-selected={editor.activeTab === tab}
              tabIndex={editor.activeTab === tab ? 0 : -1}
              className={editor.activeTab === tab ? "tab-button is-active" : "tab-button"}
              onClick={() => editor.setActiveTab(tab)}
            >
              <span>{tab}</span><span className="tab-chevron" aria-hidden="true">›</span>
            </button>
          ))}
        </div>
        <section
          className="settings-section"
          id="tab-content"
          role="tabpanel"
          aria-labelledby={`tab-${editor.activeTab.toLowerCase()}`}
          tabIndex={0}
        >
          {editor.activeTab === "General" ? (
            <>
              <div className="section-title"><div><h2>General</h2><p>Your store&apos;s first impression.</p></div><span className="section-number">01</span></div>
              <GeneralTab theme={editor.theme.general} onChange={(patch) => editor.updateThemeSection("general", patch)} />
            </>
          ) : editor.activeTab === "Header" ? (
            <>
              <div className="section-title"><div><h2>Header</h2><p>{tabDescriptions.Header}</p></div><span className="section-number">02</span></div>
              <HeaderTab theme={editor.theme.header} onChange={(patch) => editor.updateThemeSection("header", patch)} />
            </>
          ) : editor.activeTab === "Hero" ? (
            <>
              <div className="section-title"><div><h2>Hero</h2><p>{tabDescriptions.Hero}</p></div><span className="section-number">03</span></div>
              <HeroTab theme={editor.theme.hero} onChange={(patch) => editor.updateThemeSection("hero", patch)} />
            </>
          ) : editor.activeTab === "Products" ? (
            <>
              <div className="section-title"><div><h2>Featured Products</h2><p>{tabDescriptions.Products}</p></div><span className="section-number">04</span></div>
              <ProductsTab theme={editor.theme.products} onChange={(patch) => editor.updateThemeSection("products", patch)} />
            </>
          ) : editor.activeTab === "Footer" ? (
            <>
              <div className="section-title"><div><h2>Footer</h2><p>{tabDescriptions.Footer}</p></div><span className="section-number">05</span></div>
              <FooterTab theme={editor.theme.footer} onChange={(patch) => editor.updateThemeSection("footer", patch)} />
            </>
          ) : (
            <><div className="section-title"><div><h2>{editor.activeTab}</h2><p>{tabDescriptions[editor.activeTab]}</p></div><span className="section-number">{String(tabs.indexOf(editor.activeTab) + 1).padStart(2, "0")}</span></div><div className="tab-placeholder"><span className="coming-icon" aria-hidden="true">✳</span><p>Section controls are planned for a later phase.</p></div></>
          )}
        </section>
        <div className="panel-footer"><span className="connection-dot" /> Changes preview instantly</div>
      </aside>

      <section className="preview-workspace" aria-label="Live storefront preview">
        <header className="workspace-toolbar">
          <div className="workspace-title"><span className="live-indicator" /> Live preview <span className="toolbar-divider">/</span> <span className="store-name-toolbar">{editor.theme.general.storeName}</span></div>
          <div className="preview-switch" aria-label="Preview size">
            <button type="button" className={editor.previewMode === "desktop" ? "mode-button selected" : "mode-button"} onClick={() => editor.setPreviewMode("desktop")} aria-pressed={editor.previewMode === "desktop"} aria-label="Desktop preview">▰ <span>Desktop</span></button>
            <button type="button" className={editor.previewMode === "mobile" ? "mode-button selected" : "mode-button"} onClick={() => editor.setPreviewMode("mobile")} aria-pressed={editor.previewMode === "mobile"} aria-label="Mobile preview">▯ <span>Mobile</span></button>
          </div>
          <button type="button" className="publish-button" disabled>Publish <span aria-hidden="true">↗</span></button>
        </header>
        <div className="canvas-wrap">
          <div className="canvas-caption"><span>HOMEPAGE</span><span className="canvas-size">{editor.previewMode === "mobile" ? "375 px" : "Full width"}</span></div>
          <StorefrontPreview theme={editor.theme} mode={editor.previewMode} />
        </div>
        <footer className="workspace-footer">
          <span>Previewing <strong>{editor.theme.general.storeName}</strong></span>
          <span>{!editor.isHydrated ? "Restoring theme" : editor.storageAvailable ? "Saved locally" : "Not saved in this browser"}</span>
        </footer>
      </section>
    </main>
  );
}
