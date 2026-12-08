import { useEffect, useRef, useState } from "react";
import "./Description.css";

export default function Description({ text }) {
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const check = () => {
      const el = ref.current;
      if (el && !expanded) setOverflows(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [text, expanded]);

  return (
    <div className={`desc ${expanded ? "is-expanded" : ""}`}>
      <p ref={ref} className="desc__text">{text}</p>
      {(overflows || expanded) && (
        <button className="desc__toggle" onClick={() => setExpanded((e) => !e)} aria-expanded={expanded}>
          {expanded ? "see less" : "...see more"}
        </button>
      )}
    </div>
  );
}
