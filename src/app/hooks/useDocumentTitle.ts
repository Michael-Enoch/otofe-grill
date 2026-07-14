import { useEffect } from "react";
import { BUSINESS } from "../config";

/**
 * Sets `document.title` for the current page. In a single-page app the
 * browser tab would otherwise show the same title on every route, which
 * hurts bookmarking/SEO and — more importantly — means screen reader users
 * get no announcement that a route change actually navigated anywhere.
 */
export function useDocumentTitle(pageTitle?: string) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = pageTitle ? `${pageTitle} | ${BUSINESS.name}` : BUSINESS.fullName;
    return () => {
      document.title = previousTitle;
    };
  }, [pageTitle]);
}
