    import { NextRequest, NextResponse } from "next/server";
    import { ConvexHttpClient } from "convex/browser";
    import { api } from "../../../../convex/_generated/api";
    import { Id } from "../../../../convex/_generated/dataModel";

    const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

    export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const tripId = body.tripId as Id<"trips">;

        if (body.flights && Array.isArray(body.flights)) {
        for (const flight of body.flights) {
            await convex.mutation(api.flights.saveFlight, {
            tripId,
            airline: flight.airline || "Unknown",
            flightNo: flight.flightNo || "N/A",
            from: flight.from || "",
            to: flight.to || "",
            departure: flight.departure || "",
            arrival: flight.arrival || "",
            duration: flight.duration || "",
            price: flight.price || "$0",
            class: flight.class || "Economy",
            type: flight.type || "outbound",
            });
        }
        }

        if (body.hotels && Array.isArray(body.hotels)) {
        for (const hotel of body.hotels) {
            await convex.mutation(api.hotels.saveHotel, {
            tripId,
            name: hotel.name || "Unknown Hotel",
            rating: hotel.rating || 4.0,
            pricePerNight: hotel.pricePerNight || "$0",
            totalPrice: hotel.totalPrice || "$0",
            location: hotel.location || "",
            amenities: hotel.amenities || [],
            type: hotel.type || "moderate",
            });
        }
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Error saving flights/hotels:", error);
        return NextResponse.json({ error: "Failed to save" }, { status: 500 });
    }
    }