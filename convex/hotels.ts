    import { v } from "convex/values";
    import { mutation, query } from "./_generated/server";

    export const saveHotel = mutation({
    args: {
        tripId: v.id("trips"),
        name: v.string(),
        rating: v.number(),
        pricePerNight: v.string(),
        totalPrice: v.string(),
        location: v.string(),
        amenities: v.array(v.string()),
        type: v.string(),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("hotels", args);
    },
    });

    export const getTripHotels = query({
    args: { tripId: v.id("trips") },
    handler: async (ctx, args) => {
        return await ctx.db
        .query("hotels")
        .withIndex("by_trip", (q) => q.eq("tripId", args.tripId))
        .collect();
    },
    });