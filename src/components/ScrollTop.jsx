import { LuArrowUp } from "react-icons/lu";
import useScrollProgress from "../hooks/useScrollProgress";

// Round "back to top" button whose ring fills up as you scroll
export default function ScrollTop() {
  const progress = useScrollProgress();
  const circumference = 2 * Math.PI * 22;

  return (
    <button
      className={progress > 0.08 ? "scroll-top show" : "scroll-top"}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      <svg viewBox="0 0 50 50">
        <circle cx="25" cy="25" r="22" className="track" />
        <circle
          cx="25"
          cy="25"
          r="22"
          className="bar"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
        />
      </svg>
      <LuArrowUp />
    </button>
  );
}
