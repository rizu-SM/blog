import Link from '@/components/Link'
import ScrollReveal from '@/components/ScrollReveal'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import { formatDate } from 'pliny/utils/formatDate'
import type { Post } from 'app/postmodel'

const MAX_DISPLAY = 5

function getTagCounts(posts: Post[]) {
  return posts.reduce<Record<string, number>>((acc, post) => {
    post.tags?.forEach((tag) => {
      acc[tag] = (acc[tag] ?? 0) + 1
    })
    return acc
  }, {})
}

export default function Home({ posts }: { posts: Post[] }) {
  const visiblePosts = posts.filter((post) => !post.draft)
  const featuredPosts = visiblePosts.slice(0, MAX_DISPLAY)
  const leadPost = featuredPosts[0]
  const secondaryPosts = featuredPosts.slice(1)
  const tagCounts = getTagCounts(visiblePosts)
  const topTags = Object.entries(tagCounts)
    .sort(([, countA], [, countB]) => countB - countA)
    .slice(0, 8)
  const summaryBand = [
    { label: 'Published posts', value: String(visiblePosts.length || 0) },
    { label: 'Active topics', value: String(topTags.length || 0) },
    { label: 'Primary focus', value: 'Architecture and delivery' },
  ]

  return (
    <div className="pb-8 sm:pb-12">
      <section className="border-t border-[var(--color-border)] pb-14 pt-8 sm:pt-10">
        <ScrollReveal>
          <div className="flex flex-col items-center text-center">
            <div className="max-w-4xl">
              <span className="eyebrow rounded-none bg-transparent px-0 py-0 text-[var(--color-accent-strong)]">
                Cybersecurity Journal
              </span>

              <h1 className="mx-auto mt-5 max-w-4xl font-serif text-4xl leading-none tracking-[-0.05em] text-[var(--color-fg)] sm:text-5xl lg:text-[3.55rem]">
                Security research,
                <br />
                CTF writeups,
                <br />
                and practical notes.
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[var(--color-muted)] sm:text-[1.05rem]">
                A collection of CTF writeups, web security research, backend development insights, and
                technical notes as I explore cybersecurity through hands-on learning and real-world
                practice.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link href="/blog" className="premium-button">
                  Explore Articles
                  <span className="animate-button-nudge inline-flex" aria-hidden="true">
                    -&gt;
                  </span>
                </Link>

                <a href={`mailto:${siteMetadata.email}`} className="secondary-button">
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="mt-8 grid gap-3 rounded-[1.75rem] border border-[var(--color-border)] bg-[rgba(255,255,255,0.58)] p-4 backdrop-blur-sm sm:grid-cols-3 sm:p-5 dark:bg-[rgba(255,255,255,0.02)]">
            {summaryBand.map((item) => (
              <div key={item.label} className="rounded-[1.2rem] px-3 py-3 sm:px-4">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                  {item.label}
                </p>
                <p className="mt-2 text-base font-semibold tracking-[-0.03em] text-[var(--color-fg)] sm:text-lg">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="pb-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Latest posts</span>
            <h2 className="mt-4 font-serif text-4xl leading-none tracking-[-0.045em] text-[var(--color-fg)]">
              Recent writing
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
              Fresh essays and technical notes arranged with a more magazine-like rhythm.
            </p>
          </div>
          <Link href="/blog" className="secondary-button self-start sm:self-auto">
            View all posts
          </Link>
        </div>

        {!featuredPosts.length ? (
          <div className="mt-8 border-b border-t border-[var(--color-border)] px-1 py-8 text-[var(--color-muted)]">
            No posts found.
          </div>
        ) : (
          <div className="mt-8 grid gap-10 xl:grid-cols-[1.05fr_0.95fr]">
            {leadPost && (
              <ScrollReveal delay={120}>
                <article className="editorial-block border-b border-t border-[var(--color-border)] px-4 py-8 sm:px-5">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                    Featured article
                  </p>
                  <time
                    dateTime={leadPost.createDate}
                    className="mt-5 block text-sm text-[var(--color-muted)]"
                  >
                    {formatDate(leadPost.createDate, siteMetadata.locale)}
                  </time>
                  <h3 className="mt-3 max-w-3xl font-serif text-4xl leading-none tracking-[-0.05em] text-[var(--color-fg)]">
                    <Link href={`/blog/${leadPost.slug}`}>{leadPost.title}</Link>
                  </h3>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-muted-strong)]">
                    {leadPost.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap">
                    {leadPost.tags?.map((tag) => (
                      <Tag key={tag} text={tag} />
                    ))}
                  </div>
                  <div className="mt-8">
                    <Link
                      href={`/blog/${leadPost.slug}`}
                      className="text-sm font-medium text-[var(--color-fg)] hover:text-[var(--color-accent-strong)]"
                    >
                      Read article
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            )}

            <div>
              <div className="border-t border-[var(--color-border)]">
                {secondaryPosts.map((post, index) => (
                  <ScrollReveal key={post.slug} delay={120 + index * 90}>
                    <article className="editorial-block border-b border-[var(--color-border)] px-3 py-6 sm:px-4">
                      <time
                        dateTime={post.createDate}
                        className="block text-sm text-[var(--color-muted)]"
                      >
                        {formatDate(post.createDate, siteMetadata.locale)}
                      </time>
                      <h3 className="mt-3 font-serif text-2xl leading-tight tracking-[-0.04em] text-[var(--color-fg)]">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[var(--color-muted-strong)] sm:text-base">
                        {post.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap">
                        {post.tags?.slice(0, 3).map((tag) => (
                          <Tag key={tag} text={tag} />
                        ))}
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
