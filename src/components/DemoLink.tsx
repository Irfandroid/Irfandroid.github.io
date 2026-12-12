import type { ReactNode } from "react";
import { Link } from "react-router-dom";

/**
 * Static apps live in /public and need a real anchor and a new tab.
 * React routes go through the client router.
 */
export function DemoLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (href.includes(".html")) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
}
