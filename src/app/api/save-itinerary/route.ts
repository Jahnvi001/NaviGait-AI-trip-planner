    import { NextRequest, NextResponse } from "next/server";
    import { ConvexHttpClient } from "convex/browser";
    import { api } from "../../../../convex/_generated/api";
    import { Id } from "../../../../convex/_generated/dataModel";

    const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

    export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        await convex.mutation(api.itineraries.saveItinerary, {
        tripId: body.tripId as Id<"trips">,
        dayNumber: body.dayNumber,
        date: body.date,
        activities: body.activities,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Error saving itinerary:", error);
        return NextResponse.json(
        { error: "Failed to save itinerary" },
        { status: 500 }
        );
    }
    }