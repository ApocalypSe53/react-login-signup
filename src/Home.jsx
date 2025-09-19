import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-green-100 to-teal-200">
      <div className="w-[500px] bg-white p-10 rounded-2xl shadow-xl text-center">
        <h1 className="text-4xl font-bold text-teal-600 mb-6">🎉 Welcome!</h1>
        <p className="text-gray-700 text-lg mb-6">
          Bạn đã đăng nhập thành công vào hệ thống.
        </p>
        <Link
          to="/login"
          className="inline-block bg-gradient-to-r from-pink-500 to-rose-600 text-white px-6 py-3 rounded-lg shadow-md hover:from-pink-600 hover:to-rose-700 transition"
        >
          Đăng xuất
        </Link>
      </div>
    </div>
  );
}

export default Home;
