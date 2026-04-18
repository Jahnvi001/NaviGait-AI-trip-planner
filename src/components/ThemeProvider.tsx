    "use client";

    import { createContext, useContext, useEffect, useState } from "react";

    type Theme = "dark" | "light";

    const ThemeContext = createContext<{
    theme: Theme;
    toggleTheme: () => void;
    }>({
    theme: "dark",
    toggleTheme: () => {},
    });

    export function useTheme() {
    return useContext(ThemeContext);
    }

    export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>("dark");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = window.localStorage.getItem("theme") as Theme;
        const initial = saved || "dark";
        setTheme(initial);
        document.documentElement.setAttribute("data-theme", initial);
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted) {
        document.documentElement.setAttribute("data-theme", theme);
        window.localStorage.setItem("theme", theme);
        }
    }, [theme, mounted]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    };

    if (!mounted) {
        return <div style={{ visibility: "hidden" }}>{children}</div>;
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
        {children}
        </ThemeContext.Provider>
    );
    }
