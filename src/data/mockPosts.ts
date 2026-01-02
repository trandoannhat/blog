import type { Post } from "../types/post";

export const mockPosts: Post[] = [
  {
    id: 1,
    title: "Học .NET 8 từ cơ bản đến nâng cao",
    slug: "hoc-dotnet-8-tu-co-ban",
    summary: "Lộ trình học .NET 8 dành cho người mới và người đi làm.",
    content: "Nội dung bài viết viết bằng markdown sau này...",
    thumbnail: "https://picsum.photos/600/400?1",
    publishedAt: "2026-01-01",
  },
  {
    id: 2,
    title: "React + Vite + TypeScript cho dự án thật",
    slug: "react-vite-typescript",
    summary: "Setup React chuẩn production, không màu mè.",
    content: "Chi tiết cách setup...",
    thumbnail: "https://picsum.photos/600/400?2",
    publishedAt: "2026-01-02",
  },
];
