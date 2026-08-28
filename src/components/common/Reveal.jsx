import { useEffect, useRef, useState } from "react";

function Reveal({
    children,
    direction = "up",
    delay = 0,
    duration = 700,
    className = "",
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
                    observer.unobserve(element);
                }
            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px",
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, []);

    const directions = {
        up: "translate-y-10",
        down: "-translate-y-10",
        left: "-translate-x-10",
        right: "translate-x-10",
        none: "",
    };

    return (
        <div
            ref={ref}
            className={`
        ${className}
        transform
        transition-all
        ease-out
        ${isVisible
                    ? "translate-x-0 translate-y-0 opacity-100"
                    : `${directions[direction]} opacity-0`
                }
      `}
            style={{
                transitionDuration: `${duration}ms`,
                transitionDelay: `${delay}ms`,
            }}
        >
            {children}
        </div>
    );
}

export default Reveal;