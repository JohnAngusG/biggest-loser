import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  weight: defineTable({
    date: v.string(),
    progressPic: v.id("_storage"),
    user: v.string(),
    weight: v.float64(),
  }),
});