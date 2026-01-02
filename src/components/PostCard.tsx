import { Link } from "react-router-dom";
import type { Post } from "../types/post";

export default function PostCard({ post }: { post: Post }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition">
      <img
        src={post.thumbnail}
        className="rounded-t-lg h-40 w-full object-cover"
        alt={post.title}
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{post.summary}</p>

        <Link
          to={`/posts/${post.slug}`}
          className="text-blue-600 text-sm font-medium"
        >
          Đọc tiếp →
        </Link>
      </div>
    </div>
  );
}
