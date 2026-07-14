let lockCount = 0;
let previousOverflow = "";
let previousScrollbarGutter = "";

export function lockBodyScroll() {
  if (typeof document === "undefined") return () => {};

  if (lockCount === 0) {
    previousOverflow = document.body.style.overflow;
    previousScrollbarGutter =
      document.documentElement.style.getPropertyValue("--otofe-scrollbar-gutter");
    const scrollbarGutter = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    document.documentElement.style.setProperty(
      "--otofe-scrollbar-gutter",
      `${scrollbarGutter}px`
    );
    document.body.style.overflow = "hidden";
  }

  lockCount += 1;
  let released = false;

  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);

    if (lockCount === 0) {
      document.body.style.overflow = previousOverflow;
      if (previousScrollbarGutter) {
        document.documentElement.style.setProperty(
          "--otofe-scrollbar-gutter",
          previousScrollbarGutter
        );
      } else {
        document.documentElement.style.removeProperty("--otofe-scrollbar-gutter");
      }
      previousOverflow = "";
      previousScrollbarGutter = "";
    }
  };
}
