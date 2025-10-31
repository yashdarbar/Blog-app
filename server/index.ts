// src/server/index.ts
import { router } from "./trpc";
import { postRouter } from "./routers/post"; // <-- Import your new post router

export const appRouter = router({
  // "Nest" your post router here
  post: postRouter,

  // You can add a category router later
  // category: categoryRouter,
});

export type AppRouter = typeof appRouter;