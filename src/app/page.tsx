import Link from "next/link";
import { Post } from "@/types/post";

async function getPosts() {
  // This is a placeholder for fetching data from an API.
  // In a real application, you would fetch this from your API.
  const { posts }: { posts: Post[] } = await import("@/lib/db");
  return posts;
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Blop</h1>
      <div className="grid gap-8">
        {posts.map((post) => (
          <article key={post.id} className="p-6 border rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-2">
              <Link href={`/posts/${post.id}`}>{post.title}</Link>
            </h2>
            <p className="text-gray-600 mb-4">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
            <p>{post.content.substring(0, 150)}...</p>
            <Link href={`/posts/${post.id}`} className="text-blue-500 hover:underline mt-4 inline-block">
              Read more
            </Link>
          </article>
        ))}
      </div>
      <div className="mt-8">
        <Link href="/posts/new" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
          Create a new post
        </Link>
      </div>
    </main>
  );
}
