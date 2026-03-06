import Link from "next/link";

const NotFoundPage = () => {
  return (
    <section className="fix-height flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center">
      {/* الرقم الكبير */}
      <h1 className="text-8xl font-extrabold text-gray-800">404</h1>

      {/* الرسالة */}
      <p className="text-gray-600 text-2xl mt-4 mb-6">
        Oops! Page Not Found
      </p>

      {/* زر العودة */}
      <Link
        href="/"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200"
      >
        Go to Home Page
      </Link>
    </section>
  );
};

export default NotFoundPage;