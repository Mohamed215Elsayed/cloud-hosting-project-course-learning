import ArticleItem from '@/components/articles/ArticleItem'
import { Post} from '../../types/post'

const ArticlesPage = async () => {
    const response = await fetch('https://dummyjson.com/posts', {
      // next: { revalidate: 60 },//static
      cache: "no-store",
    });
    if (!response.ok) throw new Error('Failed to fetch')

    const data = await response.json()
    const posts: Post[] = data.posts

    return (
      <section className='fix-height container min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 mx-3'>
        <div className='max-w-7xl mx-auto px-6'>
          <div className='mb-16 text-center'>
            <h1 className='py-5 my-5 text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight'>
              Latest{' '}
              <span className='bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
                Articles
              </span>
            </h1>
          </div>

          <div className='grid gap-10 sm:grid-cols-2 lg:grid-cols-3'>
            {posts?.slice(0, 9).map((post: Post) => (
              <ArticleItem key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    )
}

export default ArticlesPage
