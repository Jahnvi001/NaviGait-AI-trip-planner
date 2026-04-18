    "use client";

    import ThreeDMarquee from "./ui/3d-marquee";
    import ScrollReveal from "./ScrollReveal";

    const TRAVEL_IMAGES = [
    // Row 1: Asia
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80", // Kyoto
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&q=80", // Taj Mahal
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80", // Bali
    "https://images.unsplash.com/photo-1528164344705-47542687000d?w=400&q=80", // Great Wall
    // Row 2: Europe
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80", // Paris
    "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&q=80", // Rome
    "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=400&q=80", // Santorini
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&q=80", // Paris Night
    // Row 3: Mixed
    "https://images.unsplash.com/photo-1526495124232-a04e1849168c?w=400&q=80", // Dubai
    "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&q=80", // Beach
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=80", // Dubai Skyline
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80", // Lake
    // Extra
    "https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=400&q=80", // Japan
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80", // Tropical Beach
    "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=400&q=80", // Mountains
    "https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=400&q=80", // Waterfall
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&q=80", // Forest
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&q=80", // Green Forest
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&q=80", // Sunrise
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&q=80", // Lake Mountains
    "https://images.unsplash.com/photo-1433838552652-f9a46b332c40?w=400&q=80", // Coast
    "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=400&q=80", // Travel
    "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=400&q=80", // Airplane
    "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=400&q=80", // Hot Air Balloon
    ];

    export default function TravelShowcase() {
    return (
        <section className="py-20 px-6 relative overflow-hidden">
        {/* Gradient overlays for smooth blend */}
        <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
            background:
                "linear-gradient(to bottom, var(--bg-primary) 0%, transparent 15%, transparent 85%, var(--bg-primary) 100%)",
            }}
        />

        <div className="max-w-7xl mx-auto relative">
            <ScrollReveal>
            <div className="text-center mb-10 relative z-20">
                <span className="text-xs font-semibold text-pink-400 uppercase tracking-[0.15em]">
                Explore The World
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mt-3 text-main">
                Your Next Adventure Awaits
                </h2>
                <p className="text-dim mt-4 max-w-xl mx-auto text-lg">
                From ancient temples to modern skylines — AI plans it all for you
                </p>
            </div>
            </ScrollReveal>

            <ThreeDMarquee images={TRAVEL_IMAGES} />
        </div>
        </section>
    );
    }