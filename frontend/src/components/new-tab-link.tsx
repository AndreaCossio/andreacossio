import type { ReactNode } from "react";

type NewTabLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

/** Every link on the page leaves the site or opens a file, so they all open in a new tab. */
export function NewTabLink({ href, className, children }: NewTabLinkProps) {
  return (
    <a className={className} href={href} rel="noreferrer" target="_blank">
      {children}
    </a>
  );
}
