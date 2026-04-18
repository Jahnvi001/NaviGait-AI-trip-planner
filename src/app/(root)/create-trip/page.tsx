    "use client";

    import { useState } from "react";
    import { useUser } from "@clerk/nextjs";
    import { useMutation } from "convex/react";
    import { api } from "../../../../convex/_generated/api";
    import { useRouter } from "next/navigation";
    import Navbar from "@/src/components/Navbar";
    import {
    MapPin,
    Calendar,
    Users,
    Wallet,
    Sparkles,
    Utensils,
    Accessibility,
    Loader2,
    AlertCircle,
    RefreshCw,
    Plane,
    } from "lucide-react";

    const INTERESTS = [
    "🏛️ Culture",
    "🍜 Food",
    "📸 Photography",
    "🥾 Adventure",
    "🧘 Wellness",
    "🎭 Events",
    "🛍️ Shopping",
    "🌊 Nature",
    ];

    const DIETARY = [
    "Vegetarian",
    "Vegan",
    "Halal",
    "Kosher",
    "Gluten-Free",
    "None",
    ];

    const ACCESSIBILITY_OPTIONS = [
    "Wheelchair Accessible",
    "Limited Mobility",
    "Visual Impairment",
    "Hearing Impairment",
    "None",
    ];

    export default function CreateTripPage() {
    const { user } = useUser();
    const router = useRouter();
    const createTrip = useMutation(api.trips.createTrip);
    const updateStatus = useMutation(api.trips.updateTripStatus);
    const searchParams = new URLSearchParams(
        typeof window !== "undefined" ? window.location.search : ""
    );

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        origin: "",
        destination: searchParams.get("destination") || "",
        startDate: "",
        endDate: "",
        budget: "moderate",
        travelers: 1,
        preferences: [] as string[],
        dietary: [] as string[],
        accessibility: [] as string[],
    });

    const toggleArray = (
        field: "preferences" | "dietary" | "accessibility",
        value: string
    ) => {
        setForm((prev) => ({
        ...prev,
        [field]: prev[field].includes(value)
            ? prev[field].filter((v) => v !== value)
            : [...prev[field], value],
        }));
    };

        const handleSubmit = async () => {
        if (!user) {
        setError("Please sign in to create a trip.");
        return;
        }
        if (!form.destination) {
        setError("Please enter a destination.");
        return;
        }
        if (!form.startDate || !form.endDate) {
        setError("Please select both start and end dates.");
        return;
        }
        if (new Date(form.endDate) <= new Date(form.startDate)) {
        setError("End date must be after start date.");
        return;
        }

        setLoading(true);
        setError("");

        let tripId: string | null = null;

        try {
        // 1. Save trip to Convex
        tripId = await createTrip({
            userId: user.id,
            origin: form.origin,
            destination: form.destination,
            startDate: form.startDate,
            endDate: form.endDate,
            budget: form.budget,
            travelers: form.travelers,
            preferences: form.preferences,
            dietary: form.dietary,
            accessibility: form.accessibility,
        });

        // 2. Generate itinerary with Gemini
        const res = await fetch("/api/generate-itinerary", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify( { ...form } ),
        });

        const data = await res.json();

        if (!res.ok || data.error) {
            throw new Error(data.error || "Failed to generate itinerary");
        }

        // 3. Save itinerary days
        const days = data.itinerary;

        if (Array.isArray(days) && days.length > 0) {
            for (const day of days) {
            await fetch("/api/save-itinerary", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                tripId,
                dayNumber: day.dayNumber,
                date: day.date,
                activities: day.activities,
                }),
            });
            }
        } else {
            throw new Error("AI returned an invalid response. Please try again.");
        }

        // 4. Save flights and hotels
        const flights = data.flights || [];
        const hotels = data.hotels || [];

        if (flights.length > 0 || hotels.length > 0) {
            await fetch("/api/save-flights-hotels", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                tripId,
                flights,
                hotels,
            }),
            });
        }

        // 5. Update trip status to completed
        await updateStatus({
            tripId: tripId as any,
            status: "completed",
        });

        // 6. Redirect to trip page
        router.push(`/trip/${tripId}`);

        } catch (err: any) {
        console.error("Error creating trip:", err);

        // Update trip status to failed if trip was created
        if (tripId) {
            try {
            await updateStatus({
                tripId: tripId as any,
                status: "failed",
            });
            } catch {}
        }

        // User-friendly error messages
        if (err.message?.includes("429") || err.message?.includes("quota")) {
            setError(
            "AI is currently busy due to high demand. Please wait 30 seconds and try again."
            );
        } else if (err.message?.includes("404")) {
            setError(
            "AI model is temporarily unavailable. Please try again in a moment."
            );
        } else if (err.message?.includes("network") || err.message?.includes("fetch")) {
            setError(
            "Network error. Please check your internet connection and try again."
            );
        } else {
            setError(
            err.message || "Something went wrong. Please try again."
            );
        }
        } finally {
        setLoading(false);
        }
    };

    return (
        <div className="min-h-screen page-bg" >
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 pt-36 pb-20">
            <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-3">Plan Your Perfect Trip</h1>
            <p className="text-sub text-lg">
                Fill in the details and let AI craft your ideal itinerary
            </p>
            </div>

            {/* Error Banner */}
            {error && (
            <div className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                <p className="text-red-300 text-sm">{error}</p>
                </div>
                <button
                onClick={() => setError("")}
                className="text-red-400/60 hover:text-red-400 text-sm"
                >
                ✕
                </button>
            </div>
            )}

            {/* Origin */}
            <div>
            <label className="block text-sm font-semibold text-dim uppercase tracking-widest mb-2">
                Traveling From
            </label>
            <div className="flex items-center gap-3 input-base rounded-2xl px-5 py-4">
                <Plane className="w-5 h-5 text-indigo-400" />
                <input
                type="text"
                value={form.origin}
                onChange={(e) =>
                    setForm({ ...form, origin: e.target.value })
                }
                placeholder="Your city (e.g. Delhi, Mumbai)"
                className="flex-1 bg-transparent text-main text-base outline-none placeholder:text-dim"
            />
            </div>
            </div>

            <div className="space-y-8">
            {/* Destination */}
            <div>
                <label className="block text-sm font-semibold text-sub uppercase tracking-widest mb-2">
                Destination
                </label>
                <div className="flex items-center gap-3 input-base rounded-2xl px-5 py-4">
                <MapPin className="w-5 h-5 text-indigo-400" />
                <input
                    type="text"
                    value={form.destination}
                    onChange={(e) =>
                    setForm({ ...form, destination: e.target.value })
                    }
                    placeholder="Where do you want to go?"
                    className="flex-1 bg-transparent text-main text-base outline-none placeholder:text-dim"
                />
                </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                <label className="block text-sm font-semibold text-sub uppercase tracking-widest mb-2">
                    Start Date
                </label>
                <div className="flex items-center gap-3 input-base rounded-2xl px-5 py-4">
                    <Calendar className="w-5 h-5 text-indigo-400" />
                    <input
                    type="date"
                    value={form.startDate}
                    onChange={(e) =>
                        setForm({ ...form, startDate: e.target.value })
                    }
                    className="flex-1 bg-transparent text-main text-sm outline-none"
                    />
                </div>
                </div>
                <div>
                <label className="block text-sm font-semibold text-sub uppercase tracking-widest mb-2">
                    End Date
                </label>
                <div className="flex items-center gap-3 input-base rounded-2xl px-5 py-4">
                    <Calendar className="w-5 h-5 text-indigo-400" />
                    <input
                    type="date"
                    value={form.endDate}
                    onChange={(e) =>
                        setForm({ ...form, endDate: e.target.value })
                    }
                    className="flex-1 bg-transparent text-main text-sm outline-none"
                    />
                </div>
                </div>
            </div>

            {/* Travelers + Budget */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                <label className="block text-sm font-semibold text-sub uppercase tracking-widest mb-2">
                    Travelers
                </label>
                <div className="flex items-center gap-3 input-base rounded-2xl px-5 py-4">
                    <Users className="w-5 h-5 text-indigo-400" />
                    <input
                    type="number"
                    min={1}
                    max={20}
                    value={form.travelers}
                    onChange={(e) =>
                        setForm({
                        ...form,
                        travelers: parseInt(e.target.value) || 1,
                        })
                    }
                    className="flex-1 bg-transparent text-main text-sm outline-none"
                    />
                </div>
                </div>
                <div>
                <label className="block text-sm font-semibold text-sub uppercase tracking-widest mb-2">
                    Budget
                </label>
                <div className="flex items-center gap-3 input-base rounded-2xl px-5 py-4">
                    <Wallet className="w-5 h-5 text-indigo-400" />
                    <select
                    value={form.budget}
                    onChange={(e) =>
                        setForm({ ...form, budget: e.target.value })
                    }
                    className="flex-1 bg-transparent text-main text-sm outline-none cursor-pointer"
                    >
                    <option value="cheap" className="bg-slate-900">
                        Budget
                    </option>
                    <option value="moderate" className="bg-slate-900">
                        Moderate
                    </option>
                    <option value="luxury" className="bg-slate-900">
                        Luxury
                    </option>
                    </select>
                </div>
                </div>
            </div>

            {/* Interests */}
            <div>
                <label className="block text-sm font-semibold text-sub uppercase tracking-widest mb-3">
                Interests
                </label>
                <div className="flex flex-wrap gap-2">
                {INTERESTS.map((interest) => (
                    <button
                    key={interest}
                    onClick={() => toggleArray("preferences", interest)}
                    className={`px-4 py-2.5 rounded-full text-sm transition-all ${
                        form.preferences.includes(interest)
                        ? "bg-indigo-500/30 border border-indigo-400/50 text-main"
                        : "input-base text-sub hover:bg-white/10"
                    }`}
                    >
                    {interest}
                    </button>
                ))}
                </div>
            </div>

            {/* Dietary */}
            <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-sub uppercase tracking-widest mb-3">
                <Utensils className="w-4 h-4" /> Dietary Restrictions
                </label>
                <div className="flex flex-wrap gap-2">
                {DIETARY.map((d) => (
                    <button
                    key={d}
                    onClick={() => toggleArray("dietary", d)}
                    className={`px-4 py-2.5 rounded-full text-sm transition-all ${
                        form.dietary.includes(d)
                        ? "bg-emerald-500/30 border border-emerald-400/50 text-main"
                        : "input-base text-sub hover:bg-white/10"
                    }`}
                    >
                    {d}
                    </button>
                ))}
                </div>
            </div>

            {/* Accessibility */}
            <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-sub uppercase tracking-widest mb-3">
                <Accessibility className="w-4 h-4" /> Accessibility Needs
                </label>
                <div className="flex flex-wrap gap-2">
                {ACCESSIBILITY_OPTIONS.map((a) => (
                    <button
                    key={a}
                    onClick={() => toggleArray("accessibility", a)}
                    className={`px-4 py-2.5 rounded-full text-sm transition-all ${
                        form.accessibility.includes(a)
                        ? "bg-cyan-500/30 border border-cyan-400/50 text-main"
                        : "input-base text-sub hover:bg-white/10"
                    }`}
                    >
                    {a}
                    </button>
                ))}
                </div>
            </div>

            {/* Submit */}
            <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-4 rounded-2xl text-main font-bold text-lg flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-500 hover:shadow-lg hover:shadow-indigo-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loading ? (
                <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Your Trip...
                </>
                ) : (
                <>
                    <Sparkles className="w-5 h-5" />
                    Generate AI Itinerary
                </>
                )}
            </button>

            {/* Retry hint */}
            {error && (
                <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-3 rounded-xl text-sub font-medium text-sm flex items-center justify-center gap-2 input-base hover:bg-white/10 transition-all"
                >
                <RefreshCw className="w-4 h-4" />
                Try Again
                </button>
            )}
            </div>
        </div>
        </div>
    );
    }