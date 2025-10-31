// src/server/routers/post.ts
import { publicProcedure, router } from "../trpc";
import { db } from "../../db"; // <-- 1. Import your Drizzle client
import { eq } from "drizzle-orm";
import { posts } from "../../db/schema";
import { z } from "zod";


export const postRouter = router({

  list: publicProcedure.query(async () => {
    // <-- 2. This is your database logic
    console.log("Fetching posts from Supabase via Drizzle...");
    const posts = await db.query.posts.findMany({
      where: (posts, { eq }) => eq(posts.published, true),
      orderBy: (posts, { desc }) => [desc(posts.createdAt)],
    });
    return posts;
  }),

  // You will add 'create', 'getBySlug', etc. procedures here later
  create: publicProcedure
    .input(
      // 2. Define and validate the input from the client
      z.object({
        title: z.string().min(1, "Title is required"), // Must be a string, at least 1 char long
        content: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      // 3. This is your database logic
      console.log("Creating a new post...");

// --- IMPROVED SLUG LOGIC ---
      const baseSlug = input.title.toLowerCase().replace(/\s+/g, '-').slice(0, 50);

      // Generate 6 random characters
      const randomId = Math.random().toString(36).substring(2, 8);

      // Combine them for a unique slug
      const slug = `${baseSlug}-${randomId}`;
      // This will look like: "trpc-a8x2f1"
      // --- END OF IMPROVEMENT ---
      const newPost = await db
        .insert(posts)
        .values({
          title: input.title,
          content: input.content,
          slug: slug, // You must provide a slug
          published: false, // Default to draft
        })
        .returning(); // Ask Drizzle to return the post it just created

      return newPost[0]; // Return the new post object
    }),
});