import type { ReactNode } from "react";

interface ProductGridProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly maxColumns?: 3 | 4;
}

export function ProductGrid({ children, className = "", maxColumns = 4 }: ProductGridProps) {
  return (
    <div
      className={`product-grid-shell product-grid-shell--max-${maxColumns} ${className}`.trim()}
    >
      <div className="product-grid">{children}</div>
    </div>
  );
}
