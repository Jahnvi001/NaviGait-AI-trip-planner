    import { v } from "convex/values";
    import { mutation, query } from "./_generated/server";

    export const saveItinerary = mutation({
    args: {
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
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("itineraries", args);
    },
    });

    export const getTripItinerary = query({
    args: { tripId: v.id("trips") },
    handler: async (ctx, args) => {
        return await ctx.db
        .query("itineraries")
        .withIndex("by_trip", (q) => q.eq("tripId", args.tripId))
        .collect();
    },
    });