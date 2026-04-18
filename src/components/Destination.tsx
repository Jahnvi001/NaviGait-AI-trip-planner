    "use client";

    import { useState } from "react";
    import { useRouter } from "next/navigation";
    import { ArrowRight } from "lucide-react";
    import ScrollReveal from "./ScrollReveal";

    const DESTINATIONS = [
    {
        name: "Tokyo, Japan",
        tagline: "Ancient temples & neon lights",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
    },
    {
        name: "Paris, France",
        tagline: "Art, cuisine & romance",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
    },
    {
        name: "Bali, Indonesia",
        tagline: "Rice terraces & sacred temples",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
    },
    {
        name: "Dubai, UAE",
        tagline: "Luxury, innovation & desert",
        image: "https://images.unsplash.com/photo-1526495124232-a04e1849168c?w=600&q=80",
    },
    {
        name: "Rome, Italy",
        tagline: "History, art & gelato",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&q=80",
    },
    {
        name: "Santorini, Greece",
        tagline: "White domes & azure seas",
        image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&q=80",
    },
    ];

    export default function Destinations() {
    const router = useRouter();
    const [hovered, setHovered] = useState<number | null>(null);

    return (
        <section id="destinations" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
            <ScrollReveal>
            <div className="text-center mb-16">
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-[0.15em]">
                Popular Destinations
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mt-3 text-main">
                Where Will You Go Next?
                </h2>
                <p className="text-dim mt-4 max-w-xl mx-auto text-lg">
                Pick a destination and let AI plan the perfect trip for you
                </p>
            </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DESTINATIONS.map((dest, i) => (
                <ScrollReveal key={dest.name} delay={i * 100}>
                <div
                    className="relative rounded-2xl overflow-hidden cursor-pointer group"
                    style={{ height: 280 }}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() =>
                    router.push(
                        `/create-trip?destination=${encodeURIComponent(dest.name)}`
                    )
                    }
                >
                    <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${dest.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-1">
                        {dest.name}
                    </h3>
                    <p className="text-sm text-white/60">{dest.tagline}</p>
                    <div
                        className={`flex items-center gap-2 mt-3 text-sm font-semibold text-white transition-all duration-300 ${
                        hovered === i
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-2"
                        }`}
                    >
                        Plan this trip <ArrowRight className="w-4 h-4" />
                    </div>
                    </div>
                </div>
                </ScrollReveal>
            ))}
            </div>
        </div>
        </section>
    );
    }