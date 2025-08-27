import { query } from './_generated/server'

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