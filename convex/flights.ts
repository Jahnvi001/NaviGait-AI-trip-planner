    import { v } from "convex/values";
    import { mutation, query } from "./_generated/server";

    export const saveFlight = mutation({
    args: {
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
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("flights", args);
    },
    });

    export const getTripFlights = query({
    args: { tripId: v.id("trips") },
    handler: async (ctx, args) => {
        return await ctx.db
        .query("flights")
        .withIndex("by_trip", (q) => q.eq("tripId", args.tripId))
        .collect();
    },
    });