'use client';

import { useState } from "react";
import { trpc } from "./_trpc/client";

// You can use shadcn/ui components here later
// import { Input } from '~/components/ui/input';
// import { Textarea } from '~/components/ui/textarea';
// import { Button } from '~/components/ui/button';

export function NewPostForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Get ALL posts to refresh the list after we create one
  const utils = trpc.useUtils();
  const allPosts = trpc.post.list.useQuery();

  // 1. This is the mutation hook
  const createPost = trpc.post.create.useMutation({
    // 3. When the mutation is successful...
    onSuccess: () => {
      console.log("Post created!");
      // 4. Tell tRPC to re-fetch the 'list' query to show the new post
      utils.post.list.invalidate();

      // Clear the form
      setTitle("");
      setContent("");
    },
    onError: (error) => {
      // Handle errors (e.g., from Zod validation)
      console.error("Failed to create post:", error);
      alert("Error: " + error.message);
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 2. Call the mutation with the form data
    createPost.mutate({
      title: title,
      content: content,
    });
  };

  return (
    <div className="w-full max-w-md p-8 space-y-4 border rounded-lg">
      <h2 className="text-2xl font-bold">Create New Post</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={createPost.isPending} // Disable form while creating
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label htmlFor="content">Content (Markdown)</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={createPost.isPending}
            className="w-full p-2 border rounded"
            rows={5}
          />
        </div>
        <button
          type="submit"
          disabled={createPost.isPending} // Show a loading state
          className="w-full p-2 text-white bg-blue-600 rounded disabled:bg-gray-400"
        >
          {createPost.isPending ? "Creating..." : "Create Post"}
        </button>
      </form>

      <h3 className="text-xl font-bold">Published Posts</h3>
      <ul>
        {allPosts.data?.map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}