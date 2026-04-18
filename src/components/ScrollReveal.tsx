    "use client";

    import { useEffect, useRef, useState } from "react";

    export default function ScrollReveal({
    children,
    delay = 0,
    direction = "up",
    }: {
    children: React.ReactNode;
    delay?: number;
    direction?: "up" | "left" | "right";
    }) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
            setVisible(true);
            }
        },
        { threshold: 0.15 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const transforms: Record<string, string> = {
        up: "translateY(40px)",
        left: "translateX(-40px)",
        right: "translateX(40px)",
    };

    return (
        <div
        ref={ref}
        style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0) translateX(0)" : transforms[direction],
            transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
        }}
        >
        {children}
        </div>
    );
    }