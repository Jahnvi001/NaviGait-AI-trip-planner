    "use client";

    import { Download, WifiOff } from "lucide-react";
    import toast from "react-hot-toast";

    type Activity = {
    time: string;
    title: string;
    description: string;
    location: string;
    type: string;
    estimatedCost?: string;
    photoSpot?: boolean;
    accessibilityInfo?: string;
    lat?: number;
    lng?: number;
    };

    type DayData = {
    dayNumber: number;
    date: string;
    activities: Activity[];
    };

    type FlightData = {
    airline: string;
    flightNo: string;
    from: string;
    to: string;
    departure: string;
    arrival: string;
    duration: string;
    price: string;
    class: string;
    type: string;
    };

    type HotelData = {
    name: string;
    rating: number;
    pricePerNight: string;
    totalPrice: string;
    location: string;
    amenities: string[];
    type: string;
    };

    export default function DownloadTrip({
    destination,
    startDate,
    endDate,
    budget,
    travelers,
    preferences,
    days,
    flights,
    hotels,
    }: {
    destination: string;
    startDate: string;
    endDate: string;
    budget: string;
    travelers: number;
    preferences: string[];
    days: DayData[];
    flights: FlightData[];
    hotels: HotelData[];
    }) {
    const downloadHTML = () => {
        const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Trip to ${destination} - AI Trip Planner</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', system-ui, sans-serif; background: #0f172a; color: #fff; padding: 20px; max-width: 800px; margin: 0 auto; }
        .header { text-align: center; padding: 40px 0; border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 30px; }
        .header h1 { font-size: 32px; margin-bottom: 8px; }
        .header h1 span { background: linear-gradient(135deg, #818cf8, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .header p { color: rgba(255,255,255,0.5); font-size: 16px; }
        .badge { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; margin: 4px; }
        .badge-purple { background: rgba(99,102,241,0.15); color: #818cf8; }
        .badge-green { background: rgba(16,185,129,0.15); color: #10b981; }
        .badge-amber { background: rgba(245,158,11,0.15); color: #f59e0b; }
        .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 20px 0; }
        .stat { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; padding: 20px; text-align: center; }
        .stat .num { font-size: 28px; font-weight: 700; }
        .stat .label { font-size: 11px; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 1px; margin-top: 4px; }
        .tags { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin: 20px 0 30px; }
        .section-title { font-size: 22px; font-weight: 700; margin: 30px 0 16px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.06); }
        .day { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; margin-bottom: 16px; overflow: hidden; }
        .day-header { padding: 16px 20px; display: flex; align-items: center; gap: 12px; }
        .day-num { width: 40px; height: 40px; border-radius: 10px; background: linear-gradient(135deg, #6366f1, #8b5cf6); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 16px; }
        .day-info h3 { font-size: 16px; font-weight: 700; }
        .day-info p { font-size: 13px; color: rgba(255,255,255,0.4); }
        .activity { padding: 12px 20px; border-top: 1px solid rgba(255,255,255,0.04); }
        .activity-time { font-size: 12px; color: #818cf8; font-weight: 600; text-transform: uppercase; }
        .activity-title { font-size: 15px; font-weight: 700; margin: 4px 0; }
        .activity-desc { font-size: 13px; color: rgba(255,255,255,0.5); line-height: 1.6; }
        .activity-meta { font-size: 12px; color: rgba(255,255,255,0.35); margin-top: 6px; display: flex; gap: 12px; flex-wrap: wrap; }
        .activity-meta .photo { color: #f59e0b; }
        .activity-meta .access { color: #06b6d4; }
        .flight { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; padding: 16px 20px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; }
        .flight-info h4 { font-size: 15px; font-weight: 700; }
        .flight-route { font-size: 13px; color: rgba(255,255,255,0.5); margin: 4px 0; }
        .flight-details { font-size: 12px; color: rgba(255,255,255,0.35); }
        .flight-price { font-size: 24px; font-weight: 700; text-align: right; }
        .flight-price small { display: block; font-size: 11px; color: rgba(255,255,255,0.4); font-weight: 400; }
        .hotel { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; padding: 16px 20px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: start; }
        .hotel-info h4 { font-size: 15px; font-weight: 700; }
        .hotel-location { font-size: 13px; color: rgba(255,255,255,0.5); margin: 4px 0; }
        .hotel-amenities { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
        .hotel-amenities span { font-size: 11px; padding: 3px 10px; border-radius: 20px; background: rgba(99,102,241,0.1); color: #818cf8; }
        .hotel-price { font-size: 24px; font-weight: 700; text-align: right; }
        .hotel-price small { display: block; font-size: 11px; color: rgba(255,255,255,0.4); font-weight: 400; }
        .hotel-price .total { font-size: 14px; color: #818cf8; margin-top: 4px; }
        .offline-note { text-align: center; padding: 20px; margin-top: 30px; border-top: 1px solid rgba(255,255,255,0.06); color: rgba(255,255,255,0.3); font-size: 13px; }
        @media (max-width: 600px) { .stats { grid-template-columns: repeat(2, 1fr); } .flight, .hotel { flex-direction: column; gap: 12px; } }
    </style>
    </head>
    <body>
    <div class="header">
        <p style="font-size:12px;color:#818cf8;margin-bottom:12px;">✈ AI Trip Planner — Offline Itinerary</p>
        <h1>Your Trip to <span>${destination}</span></h1>
        <p>${startDate} → ${endDate}</p>
    </div>

    <div class="stats">
        <div class="stat"><div class="num">${days.length}</div><div class="label">Days</div></div>
        <div class="stat"><div class="num">${days.reduce((s, d) => s + d.activities.length, 0)}</div><div class="label">Activities</div></div>
        <div class="stat"><div class="num">${days.reduce((s, d) => s + d.activities.filter(a => a.photoSpot).length, 0)}</div><div class="label">Photo Spots</div></div>
        <div class="stat"><div class="num">${travelers}</div><div class="label">Travelers</div></div>
    </div>

    <div class="tags">
        <span class="badge badge-amber">💰 ${budget.charAt(0).toUpperCase() + budget.slice(1)} Budget</span>
        ${preferences.map(p => `<span class="badge badge-purple">${p}</span>`).join("")}
    </div>

    <div class="section-title">📅 Day-by-Day Itinerary</div>
    ${days.map(day => `
        <div class="day">
        <div class="day-header">
            <div class="day-num">${day.dayNumber}</div>
            <div class="day-info">
            <h3>Day ${day.dayNumber}</h3>
            <p>${new Date(day.date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</p>
            </div>
        </div>
        ${day.activities.map(a => `
            <div class="activity">
            <div class="activity-time">${a.time} ${a.photoSpot ? '<span class="photo">📸 Photo Spot</span>' : ""}</div>
            <div class="activity-title">${a.title}</div>
            <div class="activity-desc">${a.description}</div>
            <div class="activity-meta">
                <span>📍 ${a.location}</span>
                ${a.estimatedCost ? `<span>💰 ${a.estimatedCost}</span>` : ""}
                ${a.accessibilityInfo ? `<span class="access">♿ ${a.accessibilityInfo}</span>` : ""}
                ${a.lat && a.lng ? `<span>🗺️ ${a.lat.toFixed(4)}, ${a.lng.toFixed(4)}</span>` : ""}
            </div>
            </div>
        `).join("")}
        </div>
    `).join("")}

    ${flights.length > 0 ? `
        <div class="section-title">✈ Flight Options</div>
        ${flights.map(f => `
        <div class="flight">
            <div>
            <h4>${f.airline} <span style="color:rgba(255,255,255,0.3);font-size:12px;">${f.flightNo}</span></h4>
            <div class="flight-route">${f.from} → ${f.to}</div>
            <div class="flight-details">${f.duration} • ${f.class} • ${f.departure} • ${f.type === "outbound" ? "Outbound" : "Return"}</div>
            </div>
            <div class="flight-price">${f.price}<small>per person</small></div>
        </div>
        `).join("")}
    ` : ""}

    ${hotels.length > 0 ? `
        <div class="section-title">🏨 Hotel Options</div>
        ${hotels.map(h => `
        <div class="hotel">
            <div>
            <h4>${h.name} <span style="color:#f59e0b;font-size:12px;">⭐ ${h.rating}</span></h4>
            <div class="hotel-location">📍 ${h.location}</div>
            <div class="hotel-amenities">${h.amenities.map(a => `<span>${a}</span>`).join("")}</div>
            </div>
            <div class="hotel-price">${h.pricePerNight}<small>per night</small><div class="total">${h.totalPrice} total</div></div>
        </div>
        `).join("")}
    ` : ""}

    <div class="offline-note">
        📴 This is an offline copy of your trip. Generated by AI Trip Planner.<br>
        Downloaded on ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
    </div>
    </body>
    </html>`;

        const blob = new Blob([html], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Trip-to-${destination.replace(/[^a-zA-Z0-9]/g, "-")}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success("Trip downloaded for offline access!");
    };

    return (
        <button
        onClick={downloadHTML}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5"
        style={{
            background: "var(--input-bg)",
            border: "1px solid var(--input-border)",
            color: "var(--text-primary)",
        }}
        >
        <Download className="w-4 h-4" />
        Download Offline
        <WifiOff className="w-3.5 h-3.5 text-dim" />
        </button>
    );
    }