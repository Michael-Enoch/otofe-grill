import type { ReactNode } from "react";
import { isSafeUrl } from "../lib/url";

interface ContactActionProps {
  href: string | null;
  className: string;
  children: ReactNode;
  label?: string;
}

export function ContactAction({ href, className, children, label }: ContactActionProps) {
  if (!isSafeUrl(href)) {
    return (
      <span
        className={`${className} cursor-not-allowed opacity-55`}
        aria-disabled="true"
        aria-label={label}
        title="Add this business contact in the environment configuration"
      >
        {children}
      </span>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
      aria-label={label}
    >
      {children}
    </a>
  );
}
