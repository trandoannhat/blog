import { mockPosts } from "../data/mockPosts";
import PostCard from "../components/PostCard";
import { Helmet } from "react-helmet-async";

export default function Posts() {
  return (
    <>
      <Helmet>
        <title>Tất cả bài viết | NhatDev</title>
        <meta
          name="description"
          content="Danh sách bài viết chia sẻ về .NET, React, Backend, Frontend."
        />
      </Helmet>

      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Tất cả bài viết</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {mockPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </>
  );
}
