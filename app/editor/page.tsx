import Link from '@/components/Link'
import { allBlogs } from 'contentlayer/generated'
import { toPost } from 'app/postmodel'

export default function Page() {
  const posts = [...allBlogs]
    .filter((post) => !post.draft)
    .sort((a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf())
    .map((post) => toPost(post))

  return (
    <div className="pb-10">
      <section className="surface-shell animate-fade-up">
        <div className="surface-panel px-6 py-8 sm:px-8 sm:py-10">
          <span className="eyebrow">Publishing</span>
          <h1 className="section-title mt-5">Write posts locally</h1>
          <p className="section-copy mt-4">
            This site is fully static. Add or edit MDX files under the local content folder and the
            blog will rebuild from those files without any backend service.
          </p>
        </div>
      </section>

      <section className="mt-8">
        <div className="surface-shell">
          <div className="surface-panel px-6 py-8">
            <h2 className="font-serif text-3xl leading-none tracking-[-0.04em] text-[var(--color-fg)]">
              Current posts
            </h2>
            <ul className="mt-6 space-y-3">
              {posts.map((post) => (
                <li key={post.slug} className="border-b border-[var(--color-border)] pb-3">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-[var(--color-fg)] hover:text-[var(--color-accent-strong)]"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
