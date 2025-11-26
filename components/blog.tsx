"use client"

export interface BlogPost {
  id: string
  date: string
  readTime: string
  title: string
  category?: string
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    date: "April 15, 2021",
    readTime: "7",
    title: "Design tips for designers, that cover everything you need",
    category: "Design",
  },
  {
    id: "2",
    date: "April 15, 2021",
    readTime: "7",
    title: "How to build rapport with your web design clients",
    category: "Business",
  },
  {
    id: "3",
    date: "April 15, 2021",
    readTime: "7",
    title: "Top 6 free website mockup tools 2021",
    category: "Tools",
  },
  {
    id: "4",
    date: "April 15, 2021",
    readTime: "7",
    title: "Logo design trends to avoid in 2021",
    category: "Trends",
  },
  {
    id: "5",
    date: "April 15, 2021",
    readTime: "7",
    title: "22 best UI design tools",
    category: "Resources",
  },
]

export default function Blog() {
  return (
    <section className="bg-black py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-start justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold tracking-wide text-accent">BLOGS</p>
            <h2 className="text-balance text-4xl font-bold text-white md:text-5xl">Latest Blogs</h2>
          </div>
          <a
            href="/blog"
            className="mt-1 whitespace-nowrap text-sm font-medium text-white transition-opacity hover:opacity-70"
          >
            View all <span className="ml-2">→</span>
          </a>
        </div>

        <div className="space-y-8">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="border-b border-gray-800 pb-8 transition-opacity last:border-0 hover:opacity-70"
            >
              <div className="mb-3 flex items-center gap-3 text-xs text-gray-500">
                <time dateTime={post.date}>{post.date}</time>
                <span>•</span>
                <span>{post.readTime} mins</span>
              </div>
              <h3 className="mb-4 text-xl font-semibold text-white hover:text-accent transition-colors">
                {post.title}
              </h3>
              <a
                href={`/blog/${post.id}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-70"
              >
                Read the article <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
