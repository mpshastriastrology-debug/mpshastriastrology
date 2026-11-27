import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function useScrollAnimations() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.classList.add("js-enabled");

    let cancelled = false;

    const initAos = () => {
      Promise.all([import("aos"), import("aos/dist/aos.css")]).then(
        ([{ default: AOS }]) => {
          if (cancelled) return;

          AOS.init({
            duration: 600,
            once: true,
            offset: 100,
            easing: "ease-out-cubic",
            mirror: false,
            disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            throttleDelay: 99,
          });
          window.AOS = AOS;
        }
      );
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(initAos, { timeout: 3000 });
    } else {
      window.setTimeout(initAos, 1500);
    }

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!window.AOS) return;

    import("aos").then(({ default: AOS }) => {
      window.requestIdleCallback
        ? window.requestIdleCallback(() => AOS.refreshHard())
        : window.setTimeout(() => AOS.refreshHard(), 100);
    });
  }, [pathname]);
}
