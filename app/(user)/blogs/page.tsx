import BlogsView from "./BlogsView";

import { getBlogPosts } from "@/lib/blogs";

// Rebuild the list at most every 10 minutes so new posts appear without a redeploy.
export const revalidate = 600;

export default async function Page() {
  let blogs: Awaited<ReturnType<typeof getBlogPosts>> = [];

  try {
    blogs = await getBlogPosts();
  } catch (err) {
    console.error("blogs: could not load posts", err);
  }

  return <BlogsView blogs={blogs} />;
}
