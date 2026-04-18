    import { v } from "convex/values";
    import { mutation, query } from "./_generated/server";

    export const createTrip = mutation({
    args: {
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
    },
    handler: async (ctx, args) => {
        const tripId = await ctx.db.insert("trips", {
        ...args,
        status: "generating",
        createdAt: Date.now(),
        });
        return tripId;
    },
    });

    export const getUserTrips = query({
    args: { userId: v.string() },
    handler: async (ctx, args) => {
        return await ctx.db
        .query("trips")
        .withIndex("by_user", (q) => q.eq("userId", args.userId))
        .order("desc")
        .collect();
    },
    });

    export const getTrip = query({
    args: { tripId: v.id("trips") },
    handler: async (ctx, args) => {
        return await ctx.db.get(args.tripId);
    },
    });

    export const updateTripStatus = mutation({
    args: {
        tripId: v.id("trips"),
        status: v.string(),
    },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.tripId, { status: args.status });
    },
    });

    export const deleteTrip = mutation({
    args: { tripId: v.id("trips") },
    handler: async (ctx, args) => {
    // Delete all itinerary days for this trip
    const itineraryDays = await ctx.db
        .query("itineraries")
        .withIndex("by_trip", (q) => q.eq("tripId", args.tripId))
        .collect();

    for (const day of itineraryDays) {
        await ctx.db.delete(day._id);
    }

    //  Delete the trip
    await ctx.db.delete(args.tripId);
    },
});