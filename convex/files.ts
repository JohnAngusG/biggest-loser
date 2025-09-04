import { CreateOrganization } from '@clerk/clerk-react';
import { query, mutation } from './_generated/server'
import { v } from 'convex/values'


export const getForCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    try {
      const identity = await ctx.auth.getUserIdentity();
      console.log("Got identity:", identity);

      if (identity === null) {
        throw new Error('Not authenticated')
      }
      
      return await ctx.db.query('messages').collect();
    } catch (error) {
      console.error("Error in query:", error);
      throw error;
    }
  },
})


export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    console.log("Got identity:", identity);

    if (identity === null) {
      throw new Error('Not authenticated, cannot generate URL');
    }
    return await ctx.storage.generateUploadUrl();
  },
});


export const saveWeightRecord = mutation({
  // You can customize these as you like
  args: {
    storageId: v.id("_storage"),
    weight: v.number(),
    date: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (identity === null) {
      throw new Error('Not authenticated, cannot save file');
    }

    ctx.db.insert("weight", {
      progressPic: args.storageId,
      user: identity.subject,
      weight: args.weight,
      date: args.date,
    });
  },
});


export const list = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
        
    if (identity === null) {
      throw new Error('Not authenticated, cannot retrieve weight records');
    }

    const weights = await ctx.db
      .query("weight")
      .filter((q) => q.eq(q.field("user"), identity.subject))
      .collect();
    
    return Promise.all(
      weights.map(async (weight) => ({
        ...weight,
        url: weight.progressPic 
          ? await ctx.storage.getUrl(weight.progressPic) 
          : null,
      })),
    );
  },
});