import type { ReactNode } from "react";
import { cn } from "./ui/utils";

interface BrandedEmptyStateProps {
  readonly icon: ReactNode;
  readonly title: string;
  readonly body: string;
  readonly action?: ReactNode;
  readonly className?: string;
}

export function BrandedEmptyState({
  icon,
  title,
  body,
  action,
  className,
}: BrandedEmptyStateProps) {
  return (
    <div className={cn("px-5 py-12 text-center", className)}>
      <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center text-[#C58B42]">
        <span
          className="absolute inset-0 border border-[#C58B42]/30 bg-[#12100E]"
          aria-hidden="true"
        />
        <span
          className="absolute -left-2 top-1/2 h-px w-8 bg-[#C58B42]/70"
          aria-hidden="true"
        />
        <span
          className="absolute -right-2 top-1/2 h-px w-8 bg-[#C58B42]/70"
          aria-hidden="true"
        />
        <span
          className="relative flex h-14 w-14 items-center justify-center border border-[#C58B42]/45 bg-[#1B1814]"
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>
      <h2 className="text-2xl leading-tight text-foreground">{title}</h2>
      <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-muted-foreground">{body}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
