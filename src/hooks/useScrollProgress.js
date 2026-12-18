import { useEffect, useState } from "react";

// Returns how far the page is scrolled: 0 at the top, 1 at the bottom
export default function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const page = document.documentElement;
      const max = page.scrollHeight - page.clientHeight;
      setProgress(max > 0 ? page.scrollTop / max : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return progress;
}
