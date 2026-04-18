    import { NextRequest, NextResponse } from "next/server";
    import { generateItinerary } from "@/src/lib/gemini";

    export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const result = await generateItinerary({
        origin: body.origin,
        destination: body.destination,
        startDate: body.startDate,
        endDate: body.endDate,
        budget: body.budget,
        travelers: body.travelers,
        preferences: body.preferences,
        dietary: body.dietary,
        accessibility: body.accessibility,
        });

        // Result could be {itinerary: [...], flights: [...], hotels: [...]}
        // or just [...] (array of days)
        if (Array.isArray(result)) {
        return NextResponse.json({ itinerary: result, flights: [], hotels: [] });
        } else {
        return NextResponse.json({
            itinerary: result.itinerary || [],
            flights: result.flights || [],
            hotels: result.hotels || [],
        });
        }
    } catch (error) {
        console.error("Error generating itinerary:", error);
        return NextResponse.json(
        { error: "Failed to generate itinerary" },
        { status: 500 }
        );
    }
    }