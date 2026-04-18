    import { Plane } from "lucide-react";
    import Link from "next/link";

    export default function Footer() {
    return (
        <footer className="py-12 px-6" style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)" }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                <Plane className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-main">
                NaviGait: Trip Planner
            </span>
            </div>

            <div className="flex gap-8 text-sm text-dim">
            <Link href="#features" className="hover:text-main transition-colors no-underline text-dim">Features</Link>
            <Link href="#pricing" className="hover:text-main transition-colors no-underline text-dim">Pricing</Link>
            <Link href="#" className="hover:text-main transition-colors no-underline text-dim">Privacy</Link>
            <Link href="#" className="hover:text-main transition-colors no-underline text-dim">Terms</Link>
            </div>

            <p className="text-sm text-dim">
                2026 AI Trip Planner. Built by Abhigyan, Jahnvi & Pratham.
            </p>
        </div>
        </footer>
    );
}