"use client";

import Image from "next/image";
import { trpc } from "./_trpc/client";
import { NewPostForm } from "./NewForm";

export default function Home() {
  // Get the helper states from the hook
  const { data: posts, isLoading, isError } = trpc.post.list.useQuery();
  console.log("DA", posts);

  // 1. Handle the Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        {/* You can use a shadcn/ui spinner here */}
        <div>Loading posts...</div>
        {/* <Loader2 className="animate-spin" /> */}
      </div>
    );
  }

  // 2. Handle the Error state
  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-red-500">Failed to load posts.</div>
      </div>
    );
  }

  // 3. Success state
  // This code will only run if isLoading is false and isError is false
  return (
    <div className="flex min-h-screen items-center justify-center">
      <pre>
        {JSON.stringify(posts, null, 2)}
      </pre>
      <NewPostForm />
    </div>
  );
}