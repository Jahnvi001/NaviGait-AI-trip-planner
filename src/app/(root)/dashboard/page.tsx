    "use client";

    import { useUser } from "@clerk/nextjs";
    import { useQuery, useMutation } from "convex/react";
    import { api } from "../../../../convex/_generated/api";
    import { Id } from "../../../../convex/_generated/dataModel";
    import Navbar from "@/src/components/Navbar";
    import Link from "next/link";
    import { useState } from "react";
    import {
    Plus,
    MapPin,
    Calendar,
    Wallet,
    Plane,
    Loader2,
    Trash2,
    } from "lucide-react";
    import toast from "react-hot-toast";

    const BUDGET_COLORS: Record<string, string> = {
    cheap: "text-green-400 bg-green-400/10 border-green-400/20",
    moderate: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    luxury: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    };

    const STATUS_STYLES: Record<string, string> = {
    generating: "text-yellow-400 bg-yellow-400/10",
    completed: "text-green-400 bg-green-400/10",
    failed: "text-red-400 bg-red-400/10",
    };

    function TripCard({
    trip,
    onDelete,
    }: {
    trip: {
        _id: Id<"trips">;
        destination: string;
        startDate: string;
        endDate: string;
        budget: string;
        travelers: number;
        preferences: string[];
        status: string;
    };
    onDelete: (id: Id<"trips">) => void;
    }) {
    const [showConfirm, setShowConfirm] = useState(false);
    const budgetStyle = BUDGET_COLORS[trip.budget] || BUDGET_COLORS["moderate"];
    const statusStyle = STATUS_STYLES[trip.status] || STATUS_STYLES["completed"];

    const startDate = new Date(trip.startDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
    });
    const endDate = new Date(trip.endDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });

    return (
        <div className="relative bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 hover:bg-indigo-500/[0.05] hover:border-indigo-500/20 transition-all duration-300">
        {/* Delete Confirmation */}
        {showConfirm && (
            <div className="absolute inset-0 /95 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center z-10 p-6">
            <p className="text-main font-medium mb-1">Delete this trip?</p>
            <p className="text-dim text-sm mb-5 text-center">
                {trip.destination} — this cannot be undone
            </p>
            <div className="flex gap-3">
                <button
                onClick={() => setShowConfirm(false)}
                className="px-5 py-2 rounded-xl bg-white/10 text-main text-sm font-medium hover:bg-white/15 transition-colors"
                >
                Cancel
                </button>
                <button
                onClick={() => onDelete(trip._id)}
                className="px-5 py-2 rounded-xl bg-red-500/20 text-red-400 text-sm font-medium hover:bg-red-500/30 transition-colors"
                >
                Delete
                </button>
            </div>
            </div>
        )}

        <Link href={`/trip/${trip._id}`} className="block no-underline">
            <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg">
                <Plane className="w-5 h-5 text-main" />
                </div>
                <div>
                <h3 className="text-lg font-bold text-main">
                    {trip.destination}
                </h3>
                <div className="flex items-center gap-1.5 text-sm text-dim mt-0.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {startDate} — {endDate}
                </div>
                </div>
            </div>
            
            </div>

            <div className="flex flex-wrap items-center gap-2">
            <span
                className={`px-3 py-1 rounded-full text-xs font-medium border ${budgetStyle}`}
            >
                {trip.budget.charAt(0).toUpperCase() + trip.budget.slice(1)}
            </span>
            <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyle}`}
            >
                {trip.status === "generating"
                ? "⏳ Generating..."
                : trip.status === "completed"
                ? "✅ Ready"
                : "❌ Failed"}
            </span>
            <span className="px-3 py-1 rounded-full text-xs text-dim bg-white/5">
                👤 {trip.travelers} traveler{trip.travelers > 1 ? "s" : ""}
            </span>
            </div>

            {trip.preferences.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
                {trip.preferences.slice(0, 4).map((pref) => (
                <span
                    key={pref}
                    className="px-2.5 py-1 rounded-full text-xs text-sub bg-white/5"
                >
                    {pref}
                </span>
                ))}
                {trip.preferences.length > 4 && (
                <span className="px-2.5 py-1 rounded-full text-xs text-dim bg-white/5">
                    +{trip.preferences.length - 4} more
                </span>
                )}
            </div>
            )}
        </Link>

        {/* Delete Button */}
        <button
            onClick={(e) => {
            e.preventDefault();
            setShowConfirm(true);
            }}
            className="absolute top-4 right-4 p-2 rounded-lg text-main/20 hover:text-red-400 hover:bg-red-400/10 transition-all"
        >
            <Trash2 className="w-4 h-4" />
        </button>
        </div>
    );
    }

    export default function DashboardPage() {
    const { user, isLoaded } = useUser();
    const trips = useQuery(
        api.trips.getUserTrips,
        user ? { userId: user.id } : "skip"
    );
    const deleteTrip = useMutation(api.trips.deleteTrip);

    const handleDelete = async (tripId: Id<"trips">) => {
    try {
        await deleteTrip({ tripId });
        toast.success("Trip deleted successfully!");
    } catch {
        toast.error("Failed to delete trip");
    }
    };

    if (!isLoaded) {
        return (
        <div className="min-h-screen  flex items-center justify-center page-bg" >
            <Loader2 className="w-10 h-10 text-indigo-400 animate-spin" />
        </div>
        );
    }

    return (
        <div className="min-h-screen page-bg" >
        <Navbar />
        <div className="max-w-5xl mx-auto px-6 pt-28 pb-20">
            {/* Header */}
            <div className="flex items-center justify-between mb-10">
            <div>
                <h1 className="text-3xl font-bold">
                Welcome back, {user?.firstName || "Traveler"} 👋
                </h1>
                <p className="text-dim mt-1">
                Manage your trips and plan new adventures
                </p>
            </div>
            <Link
                href="/create-trip"
                className="flex items-center gap-2 bg-linear-to-r from-indigo-500 to-violet-500 text-main font-semibold px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-indigo-500/30 transition-all no-underline"
            >
                <Plus className="w-5 h-5" />
                New Trip
            </Link>
            </div>

                {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
                {
                label: "Total Trips",
                value: trips?.length || 0,
                icon: <Plane className="w-5 h-5" />,
                gradient: "from-indigo-500 to-violet-500",
                },
                {
                label: "Countries",
                value: trips
                    ? new Set(
                        trips.map((t) => t.destination.split(",").pop()?.trim())
                    ).size
                    : 0,
                icon: <MapPin className="w-5 h-5" />,
                gradient: "from-cyan-500 to-blue-500",
                },
                {
                label: "Upcoming",
                value: trips
                    ? trips.filter((t) => new Date(t.startDate) > new Date())
                        .length
                    : 0,
                icon: <Calendar className="w-5 h-5" />,
                gradient: "from-amber-500 to-orange-500",
                },
                {
                label: "Completed",
                value: trips
                    ? trips.filter((t) => t.status === "completed").length
                    : 0,
                icon: <Wallet className="w-5 h-5" />,
                gradient: "from-emerald-500 to-teal-500",
                },
            ].map((stat) => (
                <div
                key={stat.label}
                className="stat-card rounded-2xl p-6 text-center group cursor-default"
                >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                    {stat.icon}
                </div>
                <div className="text-3xl font-bold text-main">{stat.value}</div>
                <div className="text-xs text-dim mt-1 uppercase tracking-wider font-semibold">{stat.label}</div>
                </div>
            ))}
            </div>
            {/* Trips List */}
            {!trips ? (
            <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
            </div>
            ) : trips.length === 0 ? (
            <div className="text-center py-20 bg-white/[0.02] border border-white/[0.06] rounded-2xl">
                <div className="w-20 h-20 rounded-full bg-indigo-500/10 flex items-center justify-center mx-auto mb-5">
                <Plane className="w-9 h-9 text-indigo-400" />
                </div>
                <h2 className="text-xl font-bold mb-2">No trips yet</h2>
                <p className="text-dim mb-6">
                Start planning your first adventure with AI
                </p>
                <Link
                href="/create-trip"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-500 text-main font-semibold px-6 py-3 rounded-xl no-underline"
                >
                <Plus className="w-5 h-5" />
                Create Your First Trip
                </Link>
            </div>
            ) : (
            <div>
                <h2 className="text-xl font-bold mb-4">Your Trips</h2>
                <div className="grid md:grid-cols-2 gap-4">
                {trips.map((trip) => (
                    <TripCard
                    key={trip._id}
                    trip={trip as any}
                    onDelete={handleDelete}
                    />
                ))}
                </div>
            </div>
            )}
        </div>
        </div>
    );
    }