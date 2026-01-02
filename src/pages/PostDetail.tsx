import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { postService } from "../services/post.service";
import type { Post } from "../types/post";
import { Helmet } from "react-helmet-async";

export default function PostDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    if (!slug) return;

    postService.getBySlug(slug).then((data) => {
      setPost(data ?? null);
    });
  }, [slug]);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto p-6 text-gray-500">
        Bài viết không tồn tại hoặc đang tải...
      </div>
    );
  }

  return (
    <>
      {post && (
        <Helmet>
          <title>{post.title} | NhatDev</title>
          <meta name="description" content={post.summary} />
        </Helmet>
      )}

      <article className="max-w-3xl mx-auto p-6">
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

        <p className="text-gray-500 text-sm mb-6">{post.publishedAt}</p>

        <img
          src={post.thumbnail}
          alt={post.title}
          className="rounded-lg mb-6"
        />

        <div className="prose prose-lg">{post.content}</div>
      </article>
    </>
  );
}
