    "use client";

    import { useEffect, useState } from "react";
    import { MapPin } from "lucide-react";

    const ACTIVITY_COLORS: Record<string, string> = {
    sightseeing: "#6366f1",
    food: "#f59e0b",
    culture: "#8b5cf6",
    adventure: "#10b981",
    relaxation: "#06b6d4",
    shopping: "#ec4899",
    transport: "#64748b",
    };

    type Activity = {
    time: string;
    title: string;
    location: string;
    type: string;
    lat?: number;
    lng?: number;
    };

    type DayData = {
    dayNumber: number;
    date: string;
    activities: Activity[];
    };

    export default function TripMap({ days, focusLocation }: { days: DayData[]; focusLocation?: { lat: number; lng: number; title: string } | null }) {
    const [selectedDay, setSelectedDay] = useState<number>(0);
    const [MapComponent, setMapComponent] = useState<any>(null);

    useEffect(() => {
        // Dynamic import to avoid SSR issues
        import("react-leaflet").then((mod) => {
        setMapComponent(mod);
        });

        // Add Leaflet CSS
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(link);

        // Fix default marker icon
        import("leaflet").then((L) => {
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
            iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
            iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
            shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        });
        });

        return () => {
        document.head.removeChild(link);
        };
    }, []);

    // Get activities with valid coordinates
    const allActivities = days.flatMap((day) =>
        day.activities
        .filter((a) => a.lat && a.lng && a.lat !== 0 && a.lng !== 0)
        .map((a) => ({ ...a, dayNumber: day.dayNumber }))
    );

    const filteredActivities =
        selectedDay === 0
        ? allActivities
        : allActivities.filter((a) => (a as any).dayNumber === selectedDay);

    // Calculate map center
    const center = focusLocation
    ? { lat: focusLocation.lat, lng: focusLocation.lng }
    : filteredActivities.length > 0
        ? {
            lat:
            filteredActivities.reduce((sum, a) => sum + (a.lat || 0), 0) /
            filteredActivities.length,
            lng:
            filteredActivities.reduce((sum, a) => sum + (a.lng || 0), 0) /
            filteredActivities.length,
        }
        : { lat: 20.5937, lng: 78.9629 };

  const zoom = focusLocation ? 16 : 13; // Default to India

    if (!MapComponent || allActivities.length === 0) {
        return (
        <div
            className="rounded-2xl p-8 text-center"
            style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            }}
        >
            <MapPin className="w-12 h-12 text-dim mx-auto mb-4" />
            <h3 className="text-lg font-bold text-main mb-2">Map View</h3>
            <p className="text-dim text-sm">
            {allActivities.length === 0
                ? "No location data available. Create a new trip to see map pins."
                : "Loading map..."}
            </p>
        </div>
        );
    }

    const { MapContainer, TileLayer, Marker, Popup } = MapComponent;

    return (
        <div>
        {/* Day Filter */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
            <button
            onClick={() => setSelectedDay(0)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedDay === 0
                ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg"
                : "text-dim"
            }`}
            style={
                selectedDay !== 0
                ? {
                    background: "var(--input-bg)",
                    border: "1px solid var(--input-border)",
                    }
                : {}
            }
            >
            All Days
            </button>
            {days.map((day) => (
            <button
                key={day.dayNumber}
                onClick={() => setSelectedDay(day.dayNumber)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedDay === day.dayNumber
                    ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg"
                    : "text-dim"
                }`}
                style={
                selectedDay !== day.dayNumber
                    ? {
                        background: "var(--input-bg)",
                        border: "1px solid var(--input-border)",
                    }
                    : {}
                }
            >
                Day {day.dayNumber}
            </button>
            ))}
        </div>

        {/* Map */}
        <div
            className="rounded-2xl overflow-hidden"
            style={{
            border: "1px solid var(--border-color)",
            boxShadow: "var(--card-shadow)",
            height: 450,
            }}
        >
            <MapContainer
            center={[center.lat, center.lng]}
            zoom={zoom}
            style={{ height: "100%", width: "100%" }}
            key={`${center.lat}-${center.lng}-${selectedDay}-${focusLocation?.title || ""}`}
            >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filteredActivities.map((activity, i) => (
                <Marker key={i} position={[activity.lat!, activity.lng!]}>
                <Popup>
                    <div style={{ minWidth: 180 }}>
                    <div
                        style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: ACTIVITY_COLORS[activity.type] || "#6366f1",
                        textTransform: "uppercase",
                        marginBottom: 4,
                        }}
                    >
                        {activity.time} • Day {(activity as any).dayNumber}
                    </div>
                    <div
                        style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: "#1e1b4b",
                        marginBottom: 4,
                        }}
                    >
                        {activity.title}
                    </div>
                    <div style={{ fontSize: 12, color: "#64748b" }}>
                        📍 {activity.location}
                    </div>
                    </div>
                </Popup>
                </Marker>
            ))}
            </MapContainer>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 mt-4 justify-center">
            {filteredActivities.length} locations shown
            {selectedDay === 0 ? " (all days)" : ` (Day ${selectedDay})`}
        </div>
        </div>
    );
    }