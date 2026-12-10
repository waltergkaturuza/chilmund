'use client'

import React, { useEffect, useRef, useState } from 'react'

import { withBasePath } from '@/components/MediaImage'
import { getMediaUrl } from '@/utilities/getMediaUrl'

/** Minimal shape of a Payload media resource (video). */
type VideoResource = {
  filename?: string | null
  url?: string | null
}

export type MediaVideoProps = {
  /** Static video source (public path or absolute URL). Prefer `resource` for CMS media. */
  src?: string | null
  /** CMS media resource — resolved to a URL and normalized for basePath. */
  resource?: VideoResource | null
  className?: string
  'aria-label'?: string
  /** Native controls (pause, fullscreen, timeline). Default `false`. */
  controls?: boolean
  /** Start playback automatically. Default `false`. Requires `muted` for browser policy. */
  autoPlay?: boolean
  /** Loop playback. Default `true`. */
  loop?: boolean
  /** Mute audio. Default `true` (also required for reliable autoplay). */
  muted?: boolean
  /** Inline playback on mobile. Default `true`. */
  playsInline?: boolean
  /** How much to fetch up front. Default `'none'` (defer until near viewport). */
  preload?: 'auto' | 'metadata' | 'none'
  /** Poster image shown before playback (basePath-normalized). */
  poster?: string
  /** CSS object-fit for the video frame. */
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down'
  /** CSS object-position, e.g. `'top center'`. */
  objectPosition?: string
  /**
   * Eager-load: attach the source immediately instead of waiting until the element is
   * near the viewport. Use for above-the-fold/hero video. Default `false`.
   */
  priority?: boolean
  onClick?: () => void
  onLoadedData?: () => void
}

/**
 * Uniform, basePath-aware video component for the whole project.
 *
 * All behavioural differences are expressed as props (autoplay, controls, loop, fit,
 * lazy vs priority) rather than separate implementations. By default the video is lazy
 * (`preload="none"`, source attached only near the viewport) and does not autoplay, so
 * text and layout can paint first on slow networks.
 */
export function MediaVideo({
  src,
  resource,
  className,
  'aria-label': ariaLabel,
  controls = false,
  autoPlay = false,
  loop = true,
  muted = true,
  playsInline = true,
  preload = 'none',
  poster,
  objectFit,
  objectPosition,
  priority = false,
  onClick,
  onLoadedData,
}: MediaVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const userPausedRef = useRef(false)

  // Resolve the raw source, then make it basePath-aware (handles static paths,
  // same-origin absolute URLs, and leaves external CDN/Blob URLs untouched).
  const rawSrc =
    src ??
    (resource && typeof resource === 'object'
      ? getMediaUrl(resource.url || `/media/${resource.filename ?? ''}`)
      : undefined)
  const resolvedSrc = rawSrc ? withBasePath(rawSrc) : undefined
  const resolvedPoster = poster ? withBasePath(poster) : undefined
  const posterSrc = typeof resolvedPoster === 'string' ? resolvedPoster : undefined
  const sourceSrc = typeof resolvedSrc === 'string' ? resolvedSrc : undefined

  // Defer attaching the source until the element is near the viewport (unless priority).
  const [shouldLoad, setShouldLoad] = useState(priority)

  useEffect(() => {
    if (shouldLoad) return
    const node = videoRef.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [shouldLoad])

  // Autoplay handling: only when requested, loaded, visible, and motion is allowed.
  useEffect(() => {
    const video = videoRef.current
    if (!video || !shouldLoad) return

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!autoPlay || reducedMotion) {
      video.removeAttribute('autoplay')
      video.pause()
      return
    }

    const tryPlay = () => {
      if (userPausedRef.current) return
      void video.play().catch(() => {
        /* Blocked or not ready; a later canplay / visibility event may succeed. */
      })
    }
    const onPlay = () => {
      userPausedRef.current = false
    }
    const onPause = () => {
      userPausedRef.current = true
    }

    if (controls) {
      video.addEventListener('play', onPlay)
      video.addEventListener('pause', onPause)
    }

    tryPlay()
    video.addEventListener('canplay', tryPlay, { once: true })
    video.addEventListener('loadeddata', tryPlay, { once: true })

    const onVisible = () => {
      if (document.visibilityState === 'visible') tryPlay()
    }
    document.addEventListener('visibilitychange', onVisible)

    return () => {
      if (controls) {
        video.removeEventListener('play', onPlay)
        video.removeEventListener('pause', onPause)
      }
      video.removeEventListener('canplay', tryPlay)
      video.removeEventListener('loadeddata', tryPlay)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [autoPlay, controls, shouldLoad, resolvedSrc])

  const handleClick = () => {
    onClick?.()
    if (controls) return

    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      userPausedRef.current = false
      void video.play().catch(() => {
        /* Ignore blocked play attempts; user can click again. */
      })
      return
    }

    userPausedRef.current = true
    video.pause()
  }

  const style: React.CSSProperties = {
    ...(objectFit ? { objectFit } : {}),
    ...(objectPosition ? { objectPosition } : {}),
  }

  return (
    <video
      ref={videoRef}
      className={controls ? (className ?? '') : `cursor-pointer ${className ?? ''}`}
      autoPlay={autoPlay && shouldLoad}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      controls={controls || undefined}
      preload={preload}
      poster={posterSrc}
      style={style}
      aria-label={ariaLabel}
      onClick={handleClick}
      onLoadedData={onLoadedData}
      title={controls ? undefined : 'Click to pause or play'}
    >
      {shouldLoad && sourceSrc ? <source src={sourceSrc} type="video/mp4" /> : null}
    </video>
  )
}