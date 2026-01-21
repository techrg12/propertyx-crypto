import { useEffect } from "react";

/**
 * Custom hook to update the page title
 * @param title - The page title to display (will be prefixed with "PropertyX Crypto | ")
 */
export function usePageTitle(title: string) {
  useEffect(() => {
    const fullTitle = `PropertyX Crypto | ${title}`;
    document.title = fullTitle;

    // Cleanup: restore default title on unmount
    return () => {
      document.title = "PropertyX Crypto";
    };
  }, [title]);
}
