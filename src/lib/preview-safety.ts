export function safePreviewHref(value: string): string | null {
  const trimmed = value.trim();
  if (/^\/(?!\/|\\)/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

export function safeImageSrc(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.startsWith("/")) return trimmed.startsWith("//") ? null : trimmed;

  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}
