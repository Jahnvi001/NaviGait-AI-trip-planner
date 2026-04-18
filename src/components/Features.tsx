    "use client";

    import {
    Sparkles,
    CalendarHeart,
    Wallet,
    Camera,
    Accessibility,
    WifiOff,
    } from "lucide-react";
    import ScrollReveal from "./ScrollReveal";

    const FEATURES = [
    {
        icon: Sparkles,
        title: "AI-Powered Itineraries",
        desc: "Get personalized day-by-day plans crafted by AI that understands your travel style, budget, and preferences.",
        color: "from-indigo-500 to-violet-500",
    },
    {
        icon: CalendarHeart,
        title: "Local Events & Festivals",
        desc: "Never miss a local concert, exhibition, or cultural festival happening during your travel dates.",
        color: "from-pink-500 to-rose-500",
    },
    {
        icon: Wallet,
        title: "Smart Budget Tiers",
        desc: "Compare cheap, moderate, and luxury options side-by-side for every part of your trip.",
        color: "from-emerald-500 to-teal-500",
    },
    {
        icon: Camera,
        title: "Photo Spot Guide",
        desc: "Discover the best photography locations with golden hour timing and crowd-free windows.",
        color: "from-amber-500 to-orange-500",
    },
    {
        icon: Accessibility,
        title: "Inclusive Planning",
        desc: "Dietary restrictions, accessibility needs, and mobility considerations built into every recommendation.",
        color: "from-cyan-500 to-blue-500",
    },
    {
        icon: WifiOff,
        title: "Offline Ready",
        desc: "Download your full itinerary and maps for areas with limited connectivity.",
        color: "from-violet-500 to-purple-500",
    },
    ];

    export default function Features() {
    return (
        <section id="features" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
            <ScrollReveal>
            <div className="text-center mb-16">
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-[0.15em]">
                Why Choose Us
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mt-3 text-main">
                Everything You Need to Travel Smart
                </h2>
                <p className="text-dim mt-4 max-w-xl mx-auto text-lg">
                AI-powered features that make trip planning effortless, inclusive,
                and personalized.
                </p>
            </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
                <ScrollReveal key={f.title} delay={i * 100}>
                <div className="group p-8 rounded-2xl card-base hover:-translate-y-1 cursor-default h-full">
                    <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 shadow-lg opacity-80 group-hover:opacity-100 transition-opacity`}
                    >
                    <f.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-main">{f.title}</h3>
                    <p className="text-sm text-dim leading-relaxed">{f.desc}</p>
                </div>
                </ScrollReveal>
            ))}
            </div>
        </div>
        </section>
    );
    }