"use client";
import Link from "next/link";

interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

const ErrorPage = ({ error, reset }: ErrorPageProps) => {
  return (
    <div className="fix-height flex items-center justify-center min-h-screen bg-gray-100">
      <div className="max-w-md w-full p-8 bg-white rounded-lg shadow-lg text-center">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <svg
            className="w-16 h-16 text-red-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01M12 5a7 7 0 100 14a7 7 0 000-14z"
            />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-red-600 mb-2">
          Something went wrong
        </h1>

        {/* Error message */}
        <p className="text-gray-600 text-sm mb-6">{error.message}</p>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={reset}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
          >
            Try again
          </button>
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 underline font-medium"
          >
            Go to home page
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
