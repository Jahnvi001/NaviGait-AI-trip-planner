    "use client";

    import { useState, useEffect } from "react";
    import Link from "next/link";
    import { usePathname } from "next/navigation";
    import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
    import { Plane, Menu, X, Sun, Moon } from "lucide-react";
    import { useTheme } from "@/src/components/ThemeProvider";

    export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();
    const isLandingPage = pathname === "/";
    const { theme, toggleTheme } = useTheme();

    const navLinks = ["Features", "Destinations", "How It Works", "Pricing"];

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
            scrolled || !isLandingPage
            ? "nav-bg backdrop-blur-xl border-b"
            : "bg-transparent"
        }`}
        style={{ borderColor: scrolled || !isLandingPage ? "var(--border-color)" : "transparent" }}
        >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 no-underline">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                <Plane className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-main">
                NaviGait
            </span>
            </Link>

            {/* Desktop Nav Links - Only on landing page */}
            {isLandingPage ? (
            <div className="hidden md:flex items-center gap-8">
                {navLinks.map((name) => (
                
                    <a key={name}
                    href={`#${name.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm font-medium text-sub hover:text-main transition-colors no-underline"
                >
                    {name}
                </a>
                ))}
            </div>
            ) : null}

            {/* Right Side */}
            <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                style={{ background: "var(--input-bg)", border: "1px solid var(--input-border)" }}
            >
                {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                <Moon className="w-4 h-4 text-indigo-500" />
                )}
            </button>

            <SignedOut>
                <Link
                href="/sign-in"
                className="text-sm font-medium text-sub hover:text-main transition-colors no-underline"
                >
                Log In
                </Link>
                <Link
                href="/sign-up"
                className="text-sm font-semibold text-white px-6 py-2.5 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 no-underline"
                >
                Sign Up Free
                </Link>
            </SignedOut>
            <SignedIn>
                <Link
                href="/dashboard"
                className="text-sm font-medium text-sub hover:text-main transition-colors no-underline"
                >
                Dashboard
                </Link>
                <UserButton />
            </SignedIn>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden flex items-center gap-2">
            <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "var(--input-bg)", border: "1px solid var(--input-border)" }}
            >
                {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                <Moon className="w-4 h-4 text-indigo-500" />
                )}
            </button>
            <button
                className="text-main bg-transparent border-none cursor-pointer"
                onClick={() => setMobileOpen(!mobileOpen)}
            >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen ? (
            <div className="md:hidden nav-bg backdrop-blur-xl px-6 py-6" style={{ borderTop: "1px solid var(--border-color)" }}>
            {isLandingPage
                ? navLinks.map((name) => (
                    
                <a    key={name}
                    href={`#${name.toLowerCase().replace(/\s+/g, "-")}`}
                    className="block text-sub hover:text-main text-base py-2 no-underline"
                    onClick={() => setMobileOpen(false)}
                    >
                    {name}
                    </a>
                ))
                : null}
            <div className={`${isLandingPage ? "pt-4 mt-4" : ""}`} style={{ borderTop: isLandingPage ? "1px solid var(--border-color)" : "none" }}>
                <SignedOut>
                <Link href="/sign-in" className="block text-sub text-base py-2 no-underline">
                    Log In
                </Link>
                <Link
                    href="/sign-up"
                    className="block text-center text-white font-semibold py-3 mt-2 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 no-underline"
                >
                    Sign Up Free
                </Link>
                </SignedOut>
                <SignedIn>
                <Link href="/dashboard" className="block text-main text-base py-2 no-underline">
                    Dashboard
                </Link>
                </SignedIn>
            </div>
            </div>
        ) : null}
        </nav>
    );
    }