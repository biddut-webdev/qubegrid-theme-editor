import type { MouseEvent, ReactNode } from "react";
import { safePreviewHref } from "@/lib/preview-safety";

type PreviewLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

export function PreviewLink({ href, className, children }: PreviewLinkProps) {
  const safeHref = safePreviewHref(href);
  if (!safeHref) return <span className={className}>{children}</span>;

  function keepPreviewInPlace(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
  }

  return (
    <a className={className} href={safeHref} title={`Preview link: ${safeHref}`} onClick={keepPreviewInPlace}>
      {children}
    </a>
  );
}
