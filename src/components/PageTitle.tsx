import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/** Updates the title when moving between pages. The first page's title is already in its HTML file. */
export default function PageTitle() {
  const { pathname } = useLocation();
  const firstPath = useRef(pathname);

  useEffect(() => {
    if (pathname === firstPath.current) return;
    firstPath.current = "";
    let current = true;
    // Loaded on demand: it includes the text of 500 lessons.
    import("@/data/pageMeta").then(({ pageMeta, notFoundMeta }) => {
      if (!current) return;
      const meta = pageMeta[pathname.replace(/(.)\/$/, "$1")] ?? notFoundMeta;
      document.title = meta.title;
      document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    });
    return () => {
      current = false;
    };
  }, [pathname]);

  return null;
}
