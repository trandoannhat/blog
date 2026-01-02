import type { Post } from "../types/post";
import { mockPosts } from "../data/mockPosts";

console.log("mockPosts:", mockPosts); // 👈 THÊM DÒNG NÀY

export const postService = {
  getAll(): Promise<Post[]> {
    return Promise.resolve(mockPosts);
  },

  getBySlug(slug: string): Promise<Post | undefined> {
    return Promise.resolve(mockPosts.find((p) => p.slug === slug));
  },
};
