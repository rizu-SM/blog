import React from 'react'
import TOCInline from 'pliny/ui/TOCInline'
import Pre from 'pliny/ui/Pre'
import type { MDXComponents } from 'mdx/types'
import CustomLink from './Link'
import BlogImage from './BlogImage'

export const components: MDXComponents = {
  // Local images processed by remarkImgToJsx → <Image src alt width height />
  Image: BlogImage as React.ComponentType<Record<string, unknown>>,
  // Remote / unresolved images → raw <img>
  img: BlogImage as React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement>>,
  TOCInline,
  a: CustomLink,
  pre: ({ children, ...rest }: React.ComponentPropsWithoutRef<'pre'>) => (
    <div className="overflow-x-auto min-w-0 max-w-full">
      <Pre {...rest}>{children}</Pre>
    </div>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto min-w-0 max-w-full">
      <table>{children}</table>
    </div>
  ),
}
