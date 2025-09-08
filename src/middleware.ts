// src/middleware.ts
import { clerkMiddleware } from "@clerk/astro/server";

export const onRequest = clerkMiddleware(async (auth, context, next) => {
  const { userId } = auth();
  const path = context.url.pathname;

  if (!userId && path!== '/login') {
    return context.redirect("/login"); 

  }

  return next();
});
