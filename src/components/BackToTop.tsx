    "use client";

    import { useState, useEffect } from "react";
    import { ArrowUp } from "lucide-react";

    export default function BackToTop() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => setShow(window.scrollY > 400);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return show ? (
        <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 bg-indigo-500 text-white dark:bg-indigo-500 dark:text-white"
        >
        <ArrowUp className="w-5 h-5" />
        </button>
    ) : null;
    }