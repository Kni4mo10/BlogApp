import { NextResponse } from "next/server";
import { posts } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const post = posts.find((p) => p.id === params.id);
  if (post) {
    return NextResponse.json(post);
  }
  return new NextResponse("Post not found", { status: 404 });
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const post = posts.find((p) => p.id === params.id);
  if (!post) {
    return new NextResponse("Post not found", { status: 404 });
  }
  const data = await request.json();
  post.title = data.title || post.title;
  post.content = data.content || post.content;
  return NextResponse.json(post);
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const postIndex = posts.findIndex((p) => p.id === params.id);
  if (postIndex === -1) {
    return new NextResponse("Post not found", { status: 404 });
  }
  posts.splice(postIndex, 1);
  return new NextResponse(null, { status: 204 });
}
