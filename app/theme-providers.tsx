'use client'

import { ThemeProvider } from 'next-themes'
import siteMetadata from '@/data/siteMetadata'
import { LightboxProvider } from '@/components/Lightbox'

export function ThemeProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme={siteMetadata.theme} enableSystem>
      <LightboxProvider>{children}</LightboxProvider>
    </ThemeProvider>
  )
}

