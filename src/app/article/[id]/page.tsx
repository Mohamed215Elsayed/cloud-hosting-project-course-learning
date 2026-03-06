import { Post } from "@/types/post";
import { Eye, ThumbsUp, Calendar, User } from "lucide-react";
import Link from "next/link";

// Fetch function
async function getPost(id: string): Promise<Post> {
  console.log("Fetching post with ID:", id); // Add this to debug

  const res = await fetch(`https://dummyjson.com/posts/${id}`);
  console.log("Response status:", res.status); // Add this to debug
  if (!res.ok) {
    throw new Error(`Failed to fetch post: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

interface SingleArticlePageProps {
  params: Promise<{
    id: string;
  }>;
}

const SingleArticlePage = async({ params }: SingleArticlePageProps) => {
  // Await params first (for Next.js 15+)
  const { id } = await params;
  const post = await getPost(id);

  return (
    <>
    <main className="min-h-screen bg-gray-50 py-12">
      <article className="max-w-4xl mx-auto px-4">
        <Link
          href="/"
          className="inline-flex items-center text-gray-600 hover:text-blue-600 
          mb-6 transition-colors"
        >
          ← Back to Articles
        </Link>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="h-2 w-full bg-gradient-to-r from-blue-600 to-purple-600" />

          <div className="p-8 md:p-12">
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="text-sm font-medium px-4 py-1.5 rounded-full
                  bg-blue-50 text-blue-600"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-gray-500 mb-8">
              <div className="flex items-center gap-2">
                <User size={18} />
                <span>Author Name</span>
              </div>

              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{new Date().toLocaleDateString()}</span>
              </div>

              <div className="flex items-center gap-2">
                <Eye size={18} />
                <span>{post.views} views</span>
              </div>

              {post.reactions && (
                <div className="flex items-center gap-2">
                  <ThumbsUp size={18} />
                  <span>{post.reactions.likes} likes</span>
                </div>
              )}
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {post.body}
              </p>
            </div>
          </div>
        </div>
      </article>
    </main>
    </>
  );
};

export default SingleArticlePage;