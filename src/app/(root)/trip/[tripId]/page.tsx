    "use client";

    import { useParams } from "next/navigation";
    import { useQuery } from "convex/react";
    import { api } from "../../../../../convex/_generated/api";
    import { Id } from "../../../../../convex/_generated/dataModel";
    import Navbar from "@/src/components/Navbar";
    import TripMap from "@/src/components/TripMap";
    import DownloadTrip from "@/src/components/DownloadTrip";
    import {
    MapPin,
    Calendar,
    Users,
    Wallet,
    Camera,
    Landmark,
    Utensils,
    ShoppingBag,
    Compass,
    Palmtree,
    Bus,
    Sparkles,
    ChevronDown,
    Loader2,
    Plane,
    Building,
    Star,
    Clock,
    Wifi,
    ArrowRight,
    } from "lucide-react";
    import { useState } from "react";

    const ACTIVITY_ICONS: Record<string, React.ReactNode> = {
    sightseeing: <Landmark className="w-4 h-4" />,
    food: <Utensils className="w-4 h-4" />,
    culture: <Sparkles className="w-4 h-4" />,
    adventure: <Compass className="w-4 h-4" />,
    relaxation: <Palmtree className="w-4 h-4" />,
    shopping: <ShoppingBag className="w-4 h-4" />,
    transport: <Bus className="w-4 h-4" />,
    };

    const ACTIVITY_COLORS: Record<string, string> = {
    sightseeing: "from-indigo-500 to-blue-500",
    food: "from-orange-500 to-amber-500",
    culture: "from-violet-500 to-purple-500",
    adventure: "from-emerald-500 to-green-500",
    relaxation: "from-cyan-500 to-teal-500",
    shopping: "from-pink-500 to-rose-500",
    transport: "from-slate-500 to-gray-500",
    };

    function ActivityCard({ activity, onShowMap }: { activity: any; onShowMap?: (lat?: number, lng?: number, title?: string) => void }) {
    const icon = ACTIVITY_ICONS[activity.type] || <MapPin className="w-4 h-4" />;
    const color = ACTIVITY_COLORS[activity.type] || "from-indigo-500 to-blue-500";

    return (
        <div className="flex gap-4 group">
        <div className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white shrink-0 shadow-lg`}>
            {icon}
            </div>
            <div className="w-0.5 flex-1 mt-2" style={{ background: "var(--border-color)" }} />
        </div>
        <div className="pb-8 flex-1">
            <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">{activity.time}</span>
            {activity.photoSpot && (
                <span className="flex items-center gap-1 text-xs text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full">
                <Camera className="w-3 h-3" /> Photo Spot
                </span>
            )}
            </div>
            <h3 className="text-lg font-bold text-main mb-1">{activity.title}</h3>
            <p className="text-sm text-sub leading-relaxed mb-2">{activity.description}</p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-dim">
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {activity.location}</span>
            {activity.estimatedCost && <span className="flex items-center gap-1"><Wallet className="w-3 h-3" /> {activity.estimatedCost}</span>}
            {activity.accessibilityInfo && <span className="flex items-center gap-1 text-cyan-500">♿ {activity.accessibilityInfo}</span>}
            {activity.lat && activity.lng && onShowMap && (
            <button
                onClick={() => onShowMap(activity.lat, activity.lng, activity.title)}
                className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition-colors font-semibold"
            >
                <MapPin className="w-3 h-3" /> Show on Map
            </button>
            )}
        </div>
        </div>
        </div>
    );
    }

    function DayCard({ day, isOpen, onToggle, onShowMap }: { day: any; isOpen: boolean; onToggle: () => void; onShowMap?: (lat?: number, lng?: number, title?: string) => void }) {
    const formattedDate = new Date(day.date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

    return (
        <div className="rounded-2xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", boxShadow: "var(--card-shadow)" }}>
        <button onClick={onToggle} className="w-full flex items-center justify-between p-6 transition-colors" style={{ background: "transparent" }}>
            <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">{day.dayNumber}</div>
            <div className="text-left">
                <h3 className="text-lg font-bold text-main">Day {day.dayNumber}</h3>
                <p className="text-sm text-dim">{formattedDate}</p>
            </div>
            </div>
            <div className="flex items-center gap-3">
            <span className="text-xs text-dim">{day.activities.length} activities</span>
            <ChevronDown className={`w-5 h-5 text-dim transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </div>
        </button>
        {isOpen && (
            <div className="px-6 pb-6 pt-2">
            {day.activities.map((activity: any, i: number) => <ActivityCard key={i} activity={activity} onShowMap={onShowMap} />)}
            </div>
        )}
        </div>
    );
    }

    function FlightCard({ flight }: { flight: any }) {
    return (
        <div className="rounded-2xl p-5 flex items-center gap-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", boxShadow: "var(--card-shadow)" }}>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg ${flight.type === "outbound" ? "bg-gradient-to-br from-indigo-500 to-blue-500" : "bg-gradient-to-br from-violet-500 to-purple-500"}`}>
            <Plane className={`w-5 h-5 ${flight.type === "return" ? "rotate-180" : ""}`} />
        </div>
        <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-main">{flight.airline}</span>
            <span className="text-xs text-dim px-2 py-0.5 rounded-full" style={{ background: "var(--input-bg)" }}>{flight.flightNo}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${flight.type === "outbound" ? "tag-indigo" : "tag-cyan"}`}>
                {flight.type === "outbound" ? "Outbound" : "Return"}
            </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-sub">
            <span>{flight.from}</span>
            <ArrowRight className="w-3 h-3 text-dim" />
            <span>{flight.to}</span>
            </div>
            <div className="flex items-center gap-4 mt-2 text-xs text-dim">
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {flight.duration}</span>
            <span>{flight.class}</span>
            <span>{flight.departure}</span>
            </div>
        </div>
        <div className="text-right">
            <div className="text-2xl font-bold text-main">{flight.price}</div>
            <div className="text-xs text-dim">per person</div>
        </div>
        </div>
    );
    }

    function HotelCard({ hotel }: { hotel: any }) {
    return (
        <div className="rounded-2xl p-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", boxShadow: "var(--card-shadow)" }}>
        <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-lg shrink-0">
            <Building className="w-5 h-5" />
            </div>
            <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-main">{hotel.name}</h3>
                <div className="flex items-center gap-1 tag-amber px-2 py-0.5 rounded-full text-xs font-medium">
                <Star className="w-3 h-3" /> {hotel.rating}
                </div>
            </div>
            <p className="text-sm text-sub flex items-center gap-1"><MapPin className="w-3 h-3" /> {hotel.location}</p>
            <div className="flex flex-wrap gap-2 mt-3">
                {hotel.amenities?.map((a: string) => (
                <span key={a} className="text-xs px-2.5 py-1 rounded-full tag-indigo">{a}</span>
                ))}
            </div>
            </div>
            <div className="text-right shrink-0">
            <div className="text-2xl font-bold text-main">{hotel.pricePerNight}</div>
            <div className="text-xs text-dim">per night</div>
            <div className="text-sm font-semibold text-indigo-400 mt-1">{hotel.totalPrice} total</div>
            </div>
        </div>
        </div>
    );
    }

    export default function TripPage() {
    const params = useParams();
    const tripId = params.tripId as string;
    const trip = useQuery(api.trips.getTrip, { tripId: tripId as Id<"trips"> });
    const itinerary = useQuery(api.itineraries.getTripItinerary, { tripId: tripId as Id<"trips"> });
    const flights = useQuery(api.flights.getTripFlights, { tripId: tripId as Id<"trips"> });
    const hotels = useQuery(api.hotels.getTripHotels, { tripId: tripId as Id<"trips"> });

    const [openDays, setOpenDays] = useState<number[]>([1]);
    const [activeTab, setActiveTab] = useState<"itinerary" | "flights" | "hotels"| "map">("itinerary");
    const [focusLocation, setFocusLocation] = useState<{ lat: number; lng: number; title: string } | null>(null);

    const toggleDay = (dayNum: number) => {
        setOpenDays((prev) => prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]);
    };

    if (!trip || !itinerary) {
        return (
        <div className="min-h-screen page-bg flex items-center justify-center">
            <Navbar />
            <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-10 h-10 text-indigo-400 animate-spin" />
            <p className="text-sub text-lg">Loading your trip...</p>
            </div>
        </div>
        );
    }

    const showOnMap = (lat?: number, lng?: number, title?: string) => {
    if (lat && lng && lat !== 0 && lng !== 0) {
        setFocusLocation({ lat, lng, title: title || "" });
        setActiveTab("map");
    }
    };

    const sortedItinerary = [...itinerary].sort((a, b) => a.dayNumber - b.dayNumber);
    const totalDays = sortedItinerary.length;
    const totalActivities = sortedItinerary.reduce((sum, day) => sum + day.activities.length, 0);
    const photoSpots = sortedItinerary.reduce((sum, day) => sum + day.activities.filter((a) => a.photoSpot).length, 0);

    const tabs = [
    { id: "itinerary" as const, label: "Itinerary", icon: <Calendar className="w-4 h-4" />, count: totalDays + " days" },
    { id: "flights" as const, label: "Flights", icon: <Plane className="w-4 h-4" />, count: (flights?.length || 0) + " options" },
    { id: "hotels" as const, label: "Hotels", icon: <Building className="w-4 h-4" />, count: (hotels?.length || 0) + " options" },
    { id: "map" as const, label: "Map", icon: <MapPin className="w-4 h-4" />, count: totalActivities + " pins" },
    ];

    return (
        <div className="min-h-screen page-bg">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 pt-28 pb-20 relative z-10">
            {/* Trip Header */}
            <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 tag-indigo">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="text-xs font-medium">AI-Generated Itinerary</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3 text-main">
                Your Trip to <span className="text-gradient">{trip.destination}</span>
            </h1>
            <p className="text-dim text-lg">{trip.startDate} → {trip.endDate}</p>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
                { icon: <Calendar className="w-5 h-5" />, label: "Days", value: totalDays, gradient: "from-indigo-500 to-blue-500" },
                { icon: <MapPin className="w-5 h-5" />, label: "Activities", value: totalActivities, gradient: "from-violet-500 to-purple-500" },
                { icon: <Camera className="w-5 h-5" />, label: "Photo Spots", value: photoSpots, gradient: "from-amber-500 to-orange-500" },
                { icon: <Users className="w-5 h-5" />, label: "Travelers", value: trip.travelers, gradient: "from-cyan-500 to-teal-500" },
            ].map((stat) => (
                <div key={stat.label} className="stat-card rounded-2xl p-6 text-center group cursor-default">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform`}>{stat.icon}</div>
                <div className="text-3xl font-bold text-main">{stat.value}</div>
                <div className="text-xs text-dim mt-1 uppercase tracking-wider font-semibold">{stat.label}</div>
                </div>
            ))}
            </div>

            {/* Trip Tags */}
            <div className="flex flex-wrap gap-3 justify-center mb-10">
            <span className="tag-amber px-4 py-2 rounded-full text-sm font-medium">💰 {trip.budget.charAt(0).toUpperCase() + trip.budget.slice(1)} Budget</span>
            {trip.preferences.map((pref: string) => <span key={pref} className="tag-indigo px-4 py-2 rounded-full text-sm font-medium">{pref}</span>)}
            {trip.dietary?.map((d: string) => <span key={d} className="tag-emerald px-4 py-2 rounded-full text-sm font-medium">🍽️ {d}</span>)}
            {trip.accessibility?.map((a: string) => <span key={a} className="tag-cyan px-4 py-2 rounded-full text-sm font-medium">♿ {a}</span>)}
            </div>

            {/* Download Offline */}
        <div className="flex justify-center mb-10">
            <DownloadTrip
                destination={trip.destination}
                startDate={trip.startDate}
                endDate={trip.endDate}
                budget={trip.budget}
                travelers={trip.travelers}
                preferences={trip.preferences}
                days={sortedItinerary}
                flights={flights || []}
                hotels={hotels || []}
            />
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-2 mb-6 p-1.5 rounded-2xl" style={{ background: "var(--input-bg)", border: "1px solid var(--input-border)" }}>
            {tabs.map((tab) => (
                <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === tab.id
                    ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg"
                    : "text-dim hover:text-main"
                }`}
                >
                {tab.icon}
                {tab.label}
                <span className={`text-xs px-2 py-0.5 rounded-full ${activeTab === tab.id ? "bg-white/20" : ""}`} style={activeTab !== tab.id ? { background: "var(--border-color)" } : {}}>
                    {tab.count}
                </span>
                </button>
            ))}
            </div>

            {/* Tab Content */}
            {activeTab === "itinerary" && (
            <div>
                <div className="flex justify-end mb-4 gap-3">
                <button onClick={() => setOpenDays(sortedItinerary.map((d) => d.dayNumber))} className="text-xs text-dim hover:text-main transition-colors">Expand All</button>
                <button onClick={() => setOpenDays([])} className="text-xs text-dim hover:text-main transition-colors">Collapse All</button>
                </div>
                <div className="space-y-4">
                {sortedItinerary.map((day) => (
                    <DayCard key={day.dayNumber} day={day} isOpen={openDays.includes(day.dayNumber)} onToggle={() => toggleDay(day.dayNumber)} onShowMap={showOnMap} />
                ))}
                </div>
            </div>
            )}

            {activeTab === "flights" && (
            <div className="space-y-4">
                {flights && flights.length > 0 ? (
                flights.map((flight, i) => <FlightCard key={i} flight={flight} />)
                ) : (
                <div className="text-center py-16 rounded-2xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
                    <Plane className="w-12 h-12 text-dim mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-main mb-2">No flights yet</h3>
                    <p className="text-dim text-sm">Create a new trip to get AI-generated flight suggestions</p>
                </div>
                )}
            </div>
            )}

            {activeTab === "hotels" && (
            <div className="space-y-4">
                {hotels && hotels.length > 0 ? (
                hotels.map((hotel, i) => <HotelCard key={i} hotel={hotel} />)
                ) : (
                <div className="text-center py-16 rounded-2xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
                    <Building className="w-12 h-12 text-dim mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-main mb-2">No hotels yet</h3>
                    <p className="text-dim text-sm">Create a new trip to get AI-generated hotel suggestions</p>
                </div>
                )}
            </div>
            )}

            {activeTab === "map" && (
                <TripMap days={sortedItinerary} focusLocation={focusLocation}/>
            )}
        </div>
        </div>
    );
    }