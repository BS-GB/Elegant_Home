import { useEffect, useRef, useState } from "react";

function Reveal({
    children,
    direction = "up",
    delay = 0,
    duration = 700,
    distance = 32,
    className = "",
    once = true,
}) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);

                    if (once) {
                        observer.unobserve(element);
                    }
                } else if (!once) {
                    setIsVisible(false);
                }
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -60px 0px",
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [once]);

    const transforms = {
        up: `translate3d(0, ${distance}px, 0)`,
        down: `translate3d(0, -${distance}px, 0)`,
        left: `translate3d(-${distance}px, 0, 0)`,
        right: `translate3d(${distance}px, 0, 0)`,
        none: "translate3d(0, 0, 0)",
    };

    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible
                    ? "translate3d(0, 0, 0)"
                    : transforms[direction],

                transitionProperty:
                    "opacity, transform",

                transitionDuration: `${duration}ms`,
                transitionTimingFunction:
                    "cubic-bezier(0.22, 1, 0.36, 1)",

                transitionDelay: `${delay}ms`,

                willChange: isVisible
                    ? "auto"
                    : "opacity, transform",
            }}
        >
            {children}
        </div>
    );
}

export default Reveal;