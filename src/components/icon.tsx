"use client";

import * as React from "react";

export type IconCode =
  | "bin"
  | "check"
  | "chevron-up"
  | "github"
  | "plus"
  | "question"
  | "settings"
  | "square"
  | "tune";

type Props = React.SVGProps<SVGSVGElement> & {
  code: IconCode;
};

export default function Icon({ code, ...props }: Props) {
  const ref = React.useRef<SVGSVGElement>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const isCompatible = "IntersectionObserver" in window;
    if (isCompatible) {
      const svg = ref.current;
      if (svg && !inView) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setInView(true);
            }
          },
          {
            rootMargin: "24px",
          },
        );
        observer.observe(svg);
        return () => {
          observer.unobserve(svg);
        };
      }
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Show icons when IntersectionObserver is unavailable.
      setInView(true);
    }
  }, [inView]);

  const href = inView ? `/images/icons/${code}.svg#icon` : undefined;

  return (
    <svg ref={ref} width={24} height={24} {...props}>
      {href && <use href={href} />}
    </svg>
  );
}
