    import { defineSchema, defineTable } from "convex/server";
    import { v } from "convex/values";

    export default defineSchema({
    users: defineTable({
        clerkId: v.string(),
        name: v.string(),
        email: v.string(),
        imageUrl: v.optional(v.string()),
        preferences: v.optional(
        v.object({
            dietary: v.optional(v.array(v.string())),
            accessibility: v.optional(v.array(v.string())),
            interests: v.optional(v.array(v.string())),
        })
        ),
    }).index("by_clerk_id", ["clerkId"]),

    trips: defineTable({
        userId: v.string(),
        origin: v.optional(v.string()),
        destination: v.string(),
        startDate: v.string(),
        endDate: v.string(),
        budget: v.string(),
        travelers: v.number(),
        preferences: v.array(v.string()),
        dietary: v.optional(v.array(v.string())),
        accessibility: v.optional(v.array(v.string())),
        status: v.string(),
        createdAt: v.number(),
    }).index("by_user", ["userId"]),

    itineraries: defineTable({
        tripId: v.id("trips"),
        dayNumber: v.number(),
        date: v.string(),
        activities: v.array(
        v.object({
            time: v.string(),
            title: v.string(),
            description: v.string(),
            location: v.string(),
            type: v.string(),
            estimatedCost: v.optional(v.string()),
            photoSpot: v.optional(v.boolean()),
            accessibilityInfo: v.optional(v.string()),
            imageUrl: v.optional(v.string()),
            lat: v.optional(v.number()),
            lng: v.optional(v.number()),
        })
        ),
    }).index("by_trip", ["tripId"]),

    flights: defineTable({
        tripId: v.id("trips"),
        airline: v.string(),
        flightNo: v.string(),
        from: v.string(),
        to: v.string(),
        departure: v.string(),
        arrival: v.string(),
        duration: v.string(),
        price: v.string(),
        class: v.string(),
        type: v.string(),
    }).index("by_trip", ["tripId"]),

    hotels: defineTable({
        tripId: v.id("trips"),
        name: v.string(),
        rating: v.number(),
        pricePerNight: v.string(),
        totalPrice: v.string(),
        location: v.string(),
        amenities: v.array(v.string()),
        type: v.string(),
    }).index("by_trip", ["tripId"]),
    });