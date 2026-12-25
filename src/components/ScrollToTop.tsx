import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const USER_SCROLL_EVENTS = ["wheel", "touchstart", "pointerdown", "keydown"];

const ScrollToTop = () => {
  // The key changes on every click, so a link to the current section scrolls again.
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));
    if (!section) {
      window.scrollTo({ top: 0, left: 0 });
      return;
    }

    // Content above the section may still be loading and push it down. Follow it
    // for a few seconds, or until the visitor takes over.
    const observer = new ResizeObserver(() => section.scrollIntoView({ behavior: "smooth", block: "start" }));
    const stop = () => observer.disconnect();
    observer.observe(document.body);
    const timer = setTimeout(stop, 5000);
    USER_SCROLL_EVENTS.forEach((event) => window.addEventListener(event, stop, { passive: true }));

    return () => {
      stop();
      clearTimeout(timer);
      USER_SCROLL_EVENTS.forEach((event) => window.removeEventListener(event, stop));
    };
  }, [pathname, hash, key]);

  return null;
};

export default ScrollToTop;
