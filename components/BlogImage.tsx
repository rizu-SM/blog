'use client'

import React, { useRef } from 'react'
import NextImage from 'next/image'
import { useLightbox } from './Lightbox'

interface BlogImageProps {
  src?: string
  alt?: string
  width?: number | string
  height?: number | string
  className?: string
  [key: string]: unknown
}

/**
 * BlogImage — used as both the `Image` and `img` MDX component.
 *
 * When `remarkImgToJsx` processes a local image it emits:
 *   <Image src alt width height />
 * which maps to the `Image` key in MDXComponents.
 *
 * For remote/unknown images it falls back to a raw <img>, which maps to `img`.
 *
 * Both paths land here and get the lightbox treatment.
 */
export default function BlogImage({ src, alt, width, height, className, ...rest }: BlogImageProps) {
  const { openLightbox } = useLightbox()
  const wrapperRef = useRef<HTMLSpanElement>(null)

  if (!src) return null

  function handleClick() {
    // Walk up to find the nearest article / prose container
    const container =
      wrapperRef.current?.closest('article') ||
      wrapperRef.current?.closest('.prose') ||
      document.body

    // Collect all clickable blog images in the container (exclude lightbox itself)
    const allWrappers = Array.from(container.querySelectorAll<HTMLSpanElement>('.blog-img-wrapper'))
    const images = allWrappers
      .map((wrapper) => {
        const img = wrapper.querySelector('img')
        return { src: img?.src ?? '', alt: img?.alt ?? undefined }
      })
      .filter((img) => img.src)

    // Find index of the clicked image
    const clickedWrapper = wrapperRef.current
    const wrapperIndex = allWrappers.findIndex((w) => w === clickedWrapper)
    const index = Math.max(0, wrapperIndex)

    openLightbox(images, index)
  }

  const hasSize = width && height

  return (
    <span
      ref={wrapperRef}
      className="blog-img-wrapper"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleClick()
      }}
      onClick={handleClick}
    >
      {hasSize ? (
        <NextImage
          src={src}
          alt={alt ?? ''}
          width={Number(width)}
          height={Number(height)}
          className={`blog-img ${className ?? ''}`}
          {...(rest as Record<string, unknown>)}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt ?? ''}
          className={`blog-img ${className ?? ''}`}
          loading="lazy"
          {...(rest as React.ImgHTMLAttributes<HTMLImageElement>)}
        />
      )}
      <span className="blog-img-hint" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <line x1="11" y1="8" x2="11" y2="14" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
        <span>Click to enlarge</span>
      </span>
    </span>
  )
}
