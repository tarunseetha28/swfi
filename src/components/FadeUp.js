import { useEffect, useRef } from "react";
import React from "react";

const FadeUp = ({ children, threshold = 0.2 }) => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [threshold]);

  const isDOMElement = typeof children.type === "string";

  if (isDOMElement) {
    return React.cloneElement(children, {
      ref,
      className: `${children.props.className || ""} fade-up`,
    });
  }

  return (
    <div ref={ref} className="fade-up">
      {children}
    </div>
  );
};

export default FadeUp;
