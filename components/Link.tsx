/* eslint-disable jsx-a11y/anchor-has-content */
import NextLink from 'next/link'
import type { LinkProps } from 'next/link'
import { AnchorHTMLAttributes, MouseEvent } from 'react'

const hrefToString = (href: LinkProps['href']) => {
  if (typeof href === 'string') {
    return href
  }

  if (href && typeof href === 'object') {
    const pathname = href.pathname ?? ''
    const search = href.query
      ? `?${new URLSearchParams(
          Object.entries(href.query).reduce<Record<string, string>>((acc, [key, value]) => {
            if (value !== undefined) {
              acc[key] = String(value)
            }
            return acc
          }, {})
        ).toString()}`
      : ''
    const hash = href.hash ? `#${href.hash}` : ''

    return `${pathname}${search}${hash}`
  }

  return ''
}

const CustomLink = ({
  href,
  onClick,
  target,
  ...rest
}: LinkProps & AnchorHTMLAttributes<HTMLAnchorElement>) => {
  const hrefString = hrefToString(href)
  const isInternalLink = hrefString.startsWith('/')
  const isAnchorLink = hrefString.startsWith('#')

  if (isInternalLink) {
    return <NextLink href={href} target={target} onClick={onClick} {...rest} />
  }

  if (isAnchorLink) {
    return <a href={hrefString} onClick={onClick} target={target} {...rest} />
  }

  return (
    <a target="_blank" rel="noopener noreferrer" href={hrefString} onClick={onClick} {...rest} />
  )
}

export default CustomLink
