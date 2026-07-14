import { useEffect, useRef } from "react";
import type { RefObject } from "react";

/**
 * Shared accessibility behaviour for modal-style overlays: the mobile nav
 * panel, the cart/wishlist drawer, and the search overlay all need the same
 * three things once they open — close on Escape, move focus into the
 * overlay, and give focus back to whatever triggered it once it closes.
 *
 * `onClose` is read through a ref instead of the effect's dependency array on
 * purpose: parent components typically pass an inline `() => setOpen(false)`
 * that gets a new identity on every render. Depending on it directly would
 * re-run the effect (and re-steal focus into the overlay) on any unrelated
 * re-render while the overlay is open.
 */
export function useOverlayA11y(
  open: boolean,
  onClose: () => void,
  focusRef?: RefObject<HTMLElement | null>
) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => focusRef?.current?.focus(), 80);

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", closeOnEscape);
      previouslyFocused?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
}
