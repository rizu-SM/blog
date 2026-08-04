import ListLayout from '@/layouts/ListLayoutWithTags'
import { allBlogs } from 'contentlayer/generated'
import { toPost } from 'app/postmodel'

export default function TagPage({ params }: { params: { tag: string } }) {
  const normalizedTag = decodeURIComponent(params.tag)
  const title = normalizedTag[0].toUpperCase() + normalizedTag.split(' ').join('-').slice(1)
  const posts = [...allBlogs]
    .filter((post) => !post.draft && post.tags?.includes(normalizedTag))
    .sort((a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf())
    .map((post) => toPost(post))

  return <ListLayout posts={posts} title={title} />
}
