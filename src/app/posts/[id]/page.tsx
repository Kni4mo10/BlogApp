"use client";

import { Post } from "@/types/post";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function PostPage({ params }: { params: { id: string } }) {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchPost() {
      const res = await fetch(`/api/posts/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setPost(data);
      } else {
        setPost(null);
      }
      setLoading(false);
    }
    fetchPost();
  }, [params.id]);

  const handleDelete = async () => {
    if (!post) return;
    await fetch(`/api/posts/${post.id}`, {
      method: "DELETE",
    });
    router.push("/");
  };

  if (loading) {
    return (
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Loading...</h1>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Post not found</h1>
        <Link href="/" className="text-blue-500 hover:underline">
          Back to all posts
        </Link>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <article>
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <p className="text-gray-600 mb-8">
          {new Date(post.createdAt).toLocaleDateString()}
        </p>
        <div className="prose lg:prose-xl">{post.content}</div>
      </article>
      <div className="mt-8 flex gap-4">
        <Link href={`/posts/${post.id}/edit`} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded">
          Edit
        </Link>
        <button
          onClick={handleDelete}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
        >
          Delete
        </button>
      </div>
      <div className="mt-8">
        <Link href="/" className="text-blue-500 hover:underline">
          Back to all posts
        </Link>
      </div>
    </main>
  );
}

