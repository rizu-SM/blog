'use client'

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

// ─── Types ────────────────────────────────────────────────────────────────────

interface LightboxImage {
  src: string
  alt?: string
}

interface LightboxContextValue {
  openLightbox: (images: LightboxImage[], index: number) => void
}

// ─── Context ──────────────────────────────────────────────────────────────────

const LightboxContext = createContext<LightboxContextValue>({
  openLightbox: () => {},
})

export function useLightbox() {
  return useContext(LightboxContext)
}

// ─── Modal ────────────────────────────────────────────────────────────────────

interface ModalProps {
  images: LightboxImage[]
  index: number
  onClose: () => void
  onNavigate: (next: number) => void
}

function LightboxModal({ images, index, onClose, onNavigate }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [animating, setAnimating] = useState(false)
  const [slideDir, setSlideDir] = useState<'left' | 'right' | null>(null)
  const [visible, setVisible] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const touchStartY = useRef<number | null>(null)
  const hasPrev = index > 0
  const hasNext = index < images.length - 1
  const showNav = images.length > 1
  const current = images[index]

  // Enter animation
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true))
    })
    return () => cancelAnimationFrame(raf)
  }, [])

  // Body scroll lock
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  // Focus close button on open
  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  // Keyboard navigation
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') handleClose()
      if (e.key === 'ArrowRight' && hasNext && !animating) navigate('right')
      if (e.key === 'ArrowLeft' && hasPrev && !animating) navigate('left')
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [index, hasNext, hasPrev, animating]) // eslint-disable-line react-hooks/exhaustive-deps

  // Focus trap
  useEffect(() => {
    function handleFocusTrap(e: KeyboardEvent) {
      if (e.key !== 'Tab' || !overlayRef.current) return
      const focusable = overlayRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, [tabindex]:not([tabindex="-1"])'
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
        e.preventDefault()
        ;(e.shiftKey ? last : first).focus()
      }
    }
    document.addEventListener('keydown', handleFocusTrap)
    return () => document.removeEventListener('keydown', handleFocusTrap)
  }, [])

  function handleClose() {
    setVisible(false)
    setTimeout(onClose, 260)
  }

  function navigate(dir: 'left' | 'right') {
    if (animating) return
    setAnimating(true)
    setSlideDir(dir)
    setTimeout(() => {
      onNavigate(dir === 'right' ? index + 1 : index - 1)
      setSlideDir(null)
      setAnimating(false)
    }, 220)
  }

  // Touch swipe
  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null || touchStartY.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    const dy = e.changedTouches[0].clientY - touchStartY.current
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      if (dx < 0 && hasNext && !animating) navigate('right')
      if (dx > 0 && hasPrev && !animating) navigate('left')
    }
    touchStartX.current = null
    touchStartY.current = null
  }

  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) handleClose()
  }

  function handleOverlayKeyDown(e: React.KeyboardEvent) {
    if (e.target === overlayRef.current && (e.key === 'Escape' || e.key === 'Enter')) {
      handleClose()
    }
  }

  const imgSlideStyle: React.CSSProperties =
    slideDir === 'right'
      ? { opacity: 0, transform: 'translateX(-24px) scale(0.97)' }
      : slideDir === 'left'
        ? { opacity: 0, transform: 'translateX(24px) scale(0.97)' }
        : {}

  return createPortal(
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <div
      ref={overlayRef}
      className="lightbox-overlay"
      style={{ opacity: visible ? 1 : 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || 'Image viewer'}
      tabIndex={-1}
      onClick={handleOverlayClick}
      onKeyDown={handleOverlayKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close button */}
      <button
        ref={closeButtonRef}
        className="lightbox-close"
        onClick={handleClose}
        aria-label="Close image viewer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* Counter */}
      {showNav && (
        <div className="lightbox-counter" aria-live="polite">
          {index + 1} / {images.length}
        </div>
      )}

      {/* Image */}
      <div
        className="lightbox-img-wrap"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'scale(1)' : 'scale(0.92)',
          ...imgSlideStyle,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={current.src} alt={current.alt || ''} className="lightbox-img" draggable={false} />
        {current.alt && <p className="lightbox-caption">{current.alt}</p>}
      </div>

      {/* Prev button */}
      {showNav && hasPrev && (
        <button
          className="lightbox-nav lightbox-nav-prev"
          onClick={(e) => {
            e.stopPropagation()
            navigate('left')
          }}
          aria-label="Previous image"
          disabled={animating}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      )}

      {/* Next button */}
      {showNav && hasNext && (
        <button
          className="lightbox-nav lightbox-nav-next"
          onClick={(e) => {
            e.stopPropagation()
            navigate('right')
          }}
          aria-label="Next image"
          disabled={animating}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      )}
    </div>,
    document.body
  )
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const [images, setImages] = useState<LightboxImage[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => setMounted(true), [])

  const openLightbox = useCallback((imgs: LightboxImage[], index: number) => {
    setImages(imgs)
    setCurrentIndex(index)
    setOpen(true)
  }, [])

  const closeLightbox = useCallback(() => {
    setOpen(false)
  }, [])

  const navigate = useCallback((nextIndex: number) => {
    setCurrentIndex(nextIndex)
  }, [])

  return (
    <LightboxContext.Provider value={{ openLightbox }}>
      {children}
      {mounted && open && (
        <LightboxModal
          images={images}
          index={currentIndex}
          onClose={closeLightbox}
          onNavigate={navigate}
        />
      )}
    </LightboxContext.Provider>
  )
}
