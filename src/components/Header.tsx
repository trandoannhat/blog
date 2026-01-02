import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600">
          Nhất Dev Blog
        </Link>

        <nav className="flex gap-6 text-gray-600">
          <Link to="/">Home</Link>
          <Link to="/posts">Bài viết</Link>
          <Link to="/about">Giới thiệu</Link>
        </nav>
      </div>
    </header>
  );
}
