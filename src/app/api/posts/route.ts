import { NextResponse } from "next/server";
import { posts } from "@/lib/db";
import { Post } from "@/types/post";

export async function GET() {
  return NextResponse.json(posts);
}

export async function POST(request: Request) {
  const data = await request.json();
  const newPost: Post = {
    id: (posts.length + 1).toString(),
    title: data.title,
    content: data.content,
    createdAt: new Date().toISOString(),
  };
  posts.push(newPost);
  return NextResponse.json(newPost, { status: 201 });
}
