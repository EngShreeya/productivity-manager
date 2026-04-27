import React, { useEffect, useState } from "react";

const SCROLL_THRESHOLD = 280;

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > SCROLL_THRESHOLD);

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`btn btn-primary shadow back-to-top ${isVisible ? "show" : ""}`}
      aria-label="Back to top"
    >
      <span aria-hidden="true" className="fs-5 lh-1">
        ↑
      </span>
    </button>
  );
}

export default BackToTop;
