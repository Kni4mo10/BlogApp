import { Post } from "@/types/post";

export const posts: Post[] = [
  {
    id: "1",
    title: "My first post",
    content: "This is my first post. Welcome to my blog!",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "My second post",
    content: "This is my second post. I hope you like it.",
    createdAt: new Date().toISOString(),
  },
];
