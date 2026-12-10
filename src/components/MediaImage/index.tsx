import NextImage, { type ImageProps } from 'next/image'
import React from 'react'

import { getClientSideURL } from '@/utilities/getURL'

/**
 * Configured subpath prefix — `NEXT_PUBLIC_BASE_PATH` (e.g. `/website`) in production,
 * empty string locally. Kept in sync with `next.config.ts` (`basePath`).
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''

/**
 * Prepend the configured `basePath` to a media `src` so the same component code renders
 * correctly in every environment (no prefix locally, `/website` under a subpath in prod).
 *
 * Why this is needed: Next.js does **not** apply `basePath` to `next/image`'s `src` — it
 * only rewrites the optimizer endpoint (`/_next/image`). So relative public paths and
 * same-origin absolute URLs (e.g. Payload local-storage media) must be normalized here.
 *
 * Rules:
 *   - `StaticImageData` / empty / `data:` / `blob:`  → returned unchanged
 *   - relative `/path` (public asset)                → `${BASE_PATH}/path`
 *   - absolute URL on the site's own origin          → `basePath` inserted into the pathname
 *   - absolute URL on an external host (Vercel Blob / CDN) → returned unchanged
 *
 * Idempotent: an already-prefixed `src` is never double-prefixed.
 */
export function withBasePath(src: ImageProps['src']): ImageProps['src'] {
  if (!src || typeof src !== 'string') return src
  if (src.startsWith('data:') || src.startsWith('blob:')) return src
  // Protocol-relative URLs (//host/...) are left untouched.
  if (src.startsWith('//')) return src

  const hasBasePath = (path: string): boolean =>
    Boolean(BASE_PATH) && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))

  // Already prefixed — avoid doubling.
  if (hasBasePath(src)) return src

  // Relative public asset.
  if (src.startsWith('/')) return `${BASE_PATH}${src}`

  // Absolute URL — only same-origin URLs get the prefix; external CDNs are untouched.
  if (src.startsWith('http://') || src.startsWith('https://')) {
    try {
      const url = new URL(src)
      const siteOrigin = new URL(getClientSideURL()).origin
      if (url.origin === siteOrigin && !hasBasePath(url.pathname)) {
        url.pathname = `${BASE_PATH}${url.pathname}`
        return url.toString()
      }
    } catch {
      /* malformed URL — fall through and return as-is */
    }
  }

  return src
}

/**
 * Drop-in replacement for `next/image` that makes media `basePath`-aware.
 *
 * Usage: `import { MediaImage as Image } from '@/components/MediaImage'` and keep the
 * rest of your `<Image ... />` JSX unchanged. All `next/image` props are supported.
 */
export const MediaImage: React.FC<ImageProps> = ({ src, ...rest }) => (
  <NextImage src={withBasePath(src)} {...rest} />
)