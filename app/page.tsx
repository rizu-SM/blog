import Main from './Main'
import { allBlogs } from 'contentlayer/generated'
import { toPost } from 'app/postmodel'

export default function Page() {
  const posts = [...allBlogs]
    .filter((post) => !post.draft)
    .sort((a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf())
    .map((post) => toPost(post))

  return <Main posts={posts} />
}
