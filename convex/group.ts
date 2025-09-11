import { mutation, query } from './_generated/server';
import { v } from 'convex/values';


export const createGroup = mutation({
  args: {
    name: v.string(),
    description: v.string(),
  },
  handler: async (ctx, args) => {

    const identity = await ctx.auth.getUserIdentity();

    if (identity === null) {
      throw new Error('Not authenticated, cannot create group');
    }

    let inviteCode : string;
    while (true) {
      inviteCode = generateInviteCode();
      const existing = await ctx.db
        .query("group")
        .withIndex("by_inviteCode", (q) => q.eq("inviteCode", inviteCode))
        .unique();
      if (!existing) break;
    }


    return await ctx.db.insert("group", {
      name: args.name,
      description: args.description,
      members: [identity.subject],
      createdBy: identity.subject,
      inviteCode
    });
  },
});

export const joinGroupWithCode = mutation({
  args: { inviteCode: v.string()},
  handler: async (ctx, { inviteCode }) => {

    const identity = await ctx.auth.getUserIdentity();

    if (identity === null) {
      throw new Error('Not authenticated, cannot create group');
    }

    const group = await ctx.db
      .query("group")
      .withIndex("by_inviteCode", (q) => q.eq("inviteCode", inviteCode))
      .unique();

    if (!group) throw new Error("Invalid invite code");

    if (!group.members.includes(identity.subject)) {
      await ctx.db.patch(group._id, { members: [...group.members, identity.subject] });
    }

    return group._id;
  },
});

export const getGroup = query({
  args: {},
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (identity === null) {
      throw new Error('Not authenticated, cannot create group');
    }


    const groups = await ctx.db.query("group").collect();

    return groups.find((g) => g.members.includes(identity.subject)) ?? null;

  }
})


function generateInviteCode(length = 6) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no O/0, I/1
  return Array.from({ length }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join("");
}