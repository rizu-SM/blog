import PageTitle from '@/components/PageTitle'
import { coreContent } from 'pliny/utils/contentlayer'
import { allAuthors, allBlogs } from 'contentlayer/generated'
import type { Authors, Blog } from 'contentlayer/generated'
import PostSimple from '@/layouts/PostSimple'
import PostLayout from '@/layouts/PostLayout'
import PostBanner from '@/layouts/PostBanner'

import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { components as mdxComponents } from '@/components/MDXComponents'
import siteMetadata from '@/data/siteMetadata'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'

const isProduction = process.env.NODE_ENV === 'production'
const defaultLayout = 'PostLayout'
const layouts = {
  PostSimple,
  PostLayout,
  PostBanner,
}

function getSortedPosts(posts: Blog[]) {
  return [...posts]
    .filter((post) => !post.draft)
    .sort((a, b) => {
      return new Date(b.date).valueOf() - new Date(a.date).valueOf()
    })
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string[] }
}): Promise<Metadata | undefined> {
  const slug = decodeURI(params.slug.join('/'))
  const post = allBlogs.find((entry) => entry.slug === slug || entry.path === `blog/${slug}`)
  if (!post) {
    return
  }

  const authorList = ['default']
  const authorDetails = authorList.map((author) => {
    const authorResults = allAuthors.find((p) => p.slug === author)
    return coreContent(authorResults as Authors)
  })

  const publishedAt = new Date(post.date).toISOString()
  const modifiedAt = new Date(post.lastmod || post.date).toISOString()
  const authors = authorDetails.map((author) => author.name)
  let imageList = [siteMetadata.socialBanner]
  if (post.images) {
    imageList = typeof post.images === 'string' ? [post.images] : post.images
  }
  const ogImages = imageList.map((img) => {
    return {
      url: img.includes('http') ? img : siteMetadata.siteUrl + img,
    }
  })

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      siteName: siteMetadata.title,
      locale: 'en_US',
      type: 'article',
      publishedTime: publishedAt,
      modifiedTime: modifiedAt,
      url: './',
      images: ogImages,
      authors: authors.length > 0 ? authors : [siteMetadata.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
      images: imageList,
    },
  }
}

export default async function Page({ params }: { params: { slug: string[] } }) {
  const slug = decodeURI(params.slug.join('/'))
  const post = allBlogs.find((entry) => entry.slug === slug || entry.path === `blog/${slug}`)
  if (!post) {
    notFound()
  }

  const sortedPosts = getSortedPosts(allBlogs)
  const currentIndex = sortedPosts.findIndex(
    (entry) => entry.slug === slug || entry.path === `blog/${slug}`
  )

  const prev =
    currentIndex > 0
      ? {
          path: `blog/${sortedPosts[currentIndex - 1].slug}`,
          title: `Previous - ${sortedPosts[currentIndex - 1].title}`,
        }
      : undefined

  const next =
    currentIndex >= 0 && currentIndex < sortedPosts.length - 1
      ? {
          path: `blog/${sortedPosts[currentIndex + 1].slug}`,
          title: `Next - ${sortedPosts[currentIndex + 1].title}`,
        }
      : undefined

  const authorList = ['default']
  const authorDetails = authorList.map((author) => {
    const authorResults = allAuthors.find((p) => p.slug === author)
    return coreContent(authorResults as Authors)
  })
  const toc = Array.isArray(post.toc)
    ? (post.toc as Array<{ value: string; url: string; depth: number }>)
    : []

  const mainContent = {
    filepath: post.filePath,
    path: post.path,
    slug: post.slug,
    createDate: post.date,
    title: post.title,
    tags: post.tags,
    toc,
  }
  const jsonLd = post.structuredData as Record<string, unknown>
  if (jsonLd) {
    jsonLd.author = authorDetails.map((author) => ({
      '@type': 'Person',
      name: author.name,
    }))
  }

  const Layout = layouts[defaultLayout]
  return (
    <>
      {isProduction && post && post.draft === true ? (
        <div className="mt-24 text-center">
          <PageTitle>
            Under Construction{' '}
            <span role="img" aria-label="roadwork sign">
              🚧
            </span>
          </PageTitle>
        </div>
      ) : (
        <>
          <script type="application/ld+json" suppressHydrationWarning>
            {JSON.stringify(jsonLd)}
          </script>
          <Layout content={mainContent} authorDetails={authorDetails} next={next} prev={prev}>
            <MDXLayoutRenderer code={post.body.code} components={mdxComponents} />
          </Layout>
        </>
      )}
    </>
  )
}
