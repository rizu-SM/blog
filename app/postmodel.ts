import type { Blog } from 'contentlayer/generated'

export type Post = Blog & {
  createDate: string
}

export function toPost(blog: Blog): Post {
  return {
    ...blog,
    createDate: blog.date,
  } as Post
}
