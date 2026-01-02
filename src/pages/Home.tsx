import { useEffect, useState } from "react";
import PostCard from "../components/PostCard";
import { postService } from "../services/post.service";
import type { Post } from "../types/post";
import { Helmet } from "react-helmet-async";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    postService.getAll().then((data) => {
      console.log("posts from service:", data); // 👈
      setPosts(data);
    });
  }, []);

  return (
    <>
      <Helmet>
        <title>NhatDev | Chia sẻ lập trình .NET & React</title>
        <meta
          name="description"
          content="Chia sẻ kiến thức lập trình thực chiến: .NET 8, React, Backend, Frontend."
        />
      </Helmet>
      <div className="max-w-6xl mx-auto p-6">
        <section className="mb-10">
          <h2 className="text-3xl font-bold mb-3">
            Chia sẻ kiến thức lập trình thực chiến
          </h2>
          <p className="text-gray-600">
            .NET – React – Backend – Frontend – DevOps
          </p>
        </section>

        <section className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </section>
      </div>
    </>
  );
}
