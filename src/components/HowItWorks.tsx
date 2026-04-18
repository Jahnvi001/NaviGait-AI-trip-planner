    "use client";

    import { MapPin, Sliders, Sparkles, Download } from "lucide-react";
    import ScrollReveal from "./ScrollReveal";

    const STEPS = [
    {
        step: "01",
        icon: MapPin,
        title: "Choose Destination",
        desc: "Enter where you want to go and your travel dates.",
        color: "from-indigo-500 to-blue-500",
    },
    {
        step: "02",
        icon: Sliders,
        title: "Set Preferences",
        desc: "Pick your budget, interests, dietary and accessibility needs.",
        color: "from-violet-500 to-purple-500",
    },
    {
        step: "03",
        icon: Sparkles,
        title: "AI Generates Itinerary",
        desc: "Gemini AI creates a personalized day-by-day plan with hidden gems and local events.",
        color: "from-cyan-500 to-teal-500",
    },
    {
        step: "04",
        icon: Download,
        title: "Save & Explore",
        desc: "View your trip, save it to your dashboard, and access it offline.",
        color: "from-amber-500 to-orange-500",
    },
    ];

    export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-28 px-6 relative">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom, transparent, rgba(99,102,241,0.03), transparent)" }} />

        <div className="max-w-7xl mx-auto relative">
            <ScrollReveal>
            <div className="text-center mb-16">
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-[0.15em]">
                Simple Process
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mt-3 text-main">
                How It Works
                </h2>
                <p className="text-dim mt-4 max-w-xl mx-auto text-lg">
                From destination to itinerary in under a minute
                </p>
            </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
                <ScrollReveal key={s.step} delay={i * 150}>
                <div className="relative group text-center">
                    {i < STEPS.length - 1 && (
                    <div className="hidden md:block absolute top-10 left-[60%] w-[calc(100%-20%)] h-[2px]" style={{ background: "linear-gradient(to right, var(--border-color), transparent)" }} />
                    )}
                    <div className="text-xs font-bold text-dim tracking-widest mb-4">
                    STEP {s.step}
                    </div>
                    <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                    <s.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-main">{s.title}</h3>
                    <p className="text-sm text-dim leading-relaxed max-w-[220px] mx-auto">
                    {s.desc}
                    </p>
                </div>
                </ScrollReveal>
            ))}
            </div>
        </div>
        </section>
    );
    }