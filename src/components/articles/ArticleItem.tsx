// components/ArticleItem.tsx

import { Post } from "@/types/post";
import { Eye, ThumbsUp } from "lucide-react";
import Link from "next/link";

interface PostItemProps {
  post: Post;
}

const ArticleItem = ({ post }: PostItemProps) => {
  return (
    <article
      className="group bg-white rounded-2xl border border-gray-200
      hover:shadow-2xl hover:-translate-y-2
      transition-all duration-300 flex flex-col overflow-hidden"
    >
      {/* Top Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-blue-600 to-purple-600" />

      {/* Content */}
      <div className="p-6 flex flex-col gap-4 flex-1">
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {post.tags?.slice(0, 2).map((tag, index) => (
            <span
              key={index}
              className="text-xs font-medium px-3 py-1 rounded-full
              bg-blue-50 text-blue-600"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Title - Make it clickable */}
        <Link href={`/article/${post.id}`}>
          <h2
            className="text-xl font-semibold text-gray-900
            group-hover:text-blue-600 transition-colors line-clamp-1 
            cursor-pointer hover:underline"
          >
            {post.title}
          </h2>
        </Link>

        {/* Body */}
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
          {post.body?.substring(0, 120)}...
        </p>
      </div>

      {/* Footer */}
      <div
        className="px-6 py-4 border-t bg-gray-50
        flex items-center justify-between"
      >
        {/* Stats */}
        <div className="flex items-center gap-4 text-gray-500 text-sm">
          <div className="flex items-center gap-1">
            <Eye size={16} />
            {post.views}
          </div>

          <div className="flex items-center gap-1">
            <ThumbsUp size={16} />
            {post.reactions?.likes}
          </div>
        </div>

        {/* Button - Now links to the detail page */}
        <Link
          href={`/article/${post.id}`}
          className="text-sm font-medium text-blue-600
          hover:text-purple-600 transition-colors"
        >
          Read More →
        </Link>
      </div>
    </article>
  );
};

export default ArticleItem;