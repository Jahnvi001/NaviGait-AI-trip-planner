    "use client";

    import { useState } from "react";
    import { useRouter } from "next/navigation";
    import { MapPin, Sparkles } from "lucide-react";
    import ThreeDMarquee from "./ui/3d-marquee";

    const POPULAR_DESTINATIONS = [
    "Tokyo, Japan",
    "Paris, France",
    "Bali, Indonesia",
    "Rome, Italy",
    "Dubai, UAE",
    ];

    const TRAVEL_IMAGES = [
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80",
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80",
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80",
    "https://images.unsplash.com/photo-1526495124232-a04e1849168c?w=400&q=80",
    "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&q=80",
    "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=400&q=80",
    "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&q=80",
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=80",
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&q=80",
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80",
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&q=80",
    "https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=400&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80",
    "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=400&q=80",
    "https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=400&q=80",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&q=80",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&q=80",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&q=80",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&q=80",
    "https://images.unsplash.com/photo-1433838552652-f9a46b332c40?w=400&q=80",
    "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=400&q=80",
    "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=400&q=80",
    "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=400&q=80",
    "https://images.unsplash.com/photo-1528164344705-47542687000d?w=400&q=80",
    ];

    export default function Hero() {
    const [destination, setDestination] = useState("");
    const router = useRouter();

    const handlePlanTrip = () => {
        if (destination) {
        router.push(`/create-trip?destination=${encodeURIComponent(destination)}`);
        } else {
        router.push("/create-trip");
        }
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* 3D Marquee Background */}
        <div className="absolute inset-0 z-0 opacity-80">
            <ThreeDMarquee images={TRAVEL_IMAGES} className="h-full" />
        </div>

        {/* Dark overlay for readability */}
        <div
            className="absolute inset-0 z-[1]"
            style={{
            background:
                "radial-gradient(ellipse at center, var(--bg-primary) 0%, transparent 70%), linear-gradient(to bottom, var(--bg-primary) 0%, transparent 30%, transparent 70%, var(--bg-primary) 100%)",
            }}
        />
        <div
            className="absolute inset-0 z-[1]"
            style={{ background: "var(--bg-primary)", opacity: 0.2 }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl w-full px-6 pt-32 pb-20 flex flex-col items-center text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-500/25 mb-7 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
            <span className="text-xs font-medium text-sub">
                Powered by AI
            </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight mb-5 max-w-4xl text-main">
            Your Personal{" "}
            <span className="text-gradient">AI Trip Planner</span>
            </h1>

            <p className="text-lg text-dim max-w-xl mb-12 leading-relaxed">
            Tell us where you want to go, and AI will handle the rest — flights,
            hotels, itinerary, local events, and hidden gems.
            </p>

            {/* Simple Search Bar */}
            <div className="glass rounded-2xl p-3 w-full max-w-xl shadow-2xl flex items-center gap-3 backdrop-blur-md">
            <div className="flex items-center gap-3 flex-1 px-3">
                <MapPin className="w-5 h-5 text-indigo-400 shrink-0" />
                <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handlePlanTrip()}
                placeholder="Where do you want to go?"
                className="flex-1 bg-transparent text-main text-base outline-none placeholder:text-dim"
                />
            </div>
            <button
                onClick={handlePlanTrip}
                className="bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-semibold px-6 py-3.5 rounded-xl flex items-center gap-2 hover:shadow-lg hover:shadow-indigo-500/30 transition-all shrink-0"
            >
                <Sparkles className="w-4 h-4" />
                Plan My Trip
            </button>
            </div>

            {/* Popular Destinations */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm text-dim mr-1">Popular:</span>
            {POPULAR_DESTINATIONS.map((dest) => (
                <button
                key={dest}
                onClick={() => {
                    setDestination(dest);
                    router.push(
                    `/create-trip?destination=${encodeURIComponent(dest)}`
                    );
                }}
                className="px-3 py-1.5 rounded-full text-xs text-sub border transition-all hover:text-main backdrop-blur-sm"
                style={{
                    background: "var(--input-bg)",
                    borderColor: "var(--input-border)",
                }}
                >
                {dest}
                </button>
            ))}
            </div>

            {/* Stats */}
            <div className="flex gap-12 mt-16 flex-wrap justify-center">
            {[
                { num: "10,000+", label: "Trips Planned" },
                { num: "150+", label: "Countries" },
                { num: "98%", label: "Satisfaction" },
            ].map((stat) => (
                <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-main">{stat.num}</div>
                <div className="text-sm text-dim mt-1">{stat.label}</div>
                </div>
            ))}
            </div>
        </div>
        </section>
    );
    }