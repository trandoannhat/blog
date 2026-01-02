import { Helmet } from "react-helmet-async";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 - Không tìm thấy trang | NhatDev</title>
      </Helmet>

      <div className="text-center py-20">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-gray-500">Trang không tồn tại</p>
      </div>
    </>
  );
}
