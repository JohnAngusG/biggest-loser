import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  weight: defineTable({
    date: v.string(),
    progressPic: v.id("_storage"),
    user: v.string(),
    weight: v.float64(),
    name: v.optional(v.string())
  }).index("by_userID", ["user"]),
  group: defineTable({
    name: v.string(),
    description: v.string(),
    members: v.array(v.string()),
    createdBy: v.string(),
    inviteCode: v.string()
  }).index("by_inviteCode", ["inviteCode"])
});