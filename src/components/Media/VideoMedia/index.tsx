'use client'

import React from 'react'

import { MediaVideo } from '@/components/MediaVideo'

import type { Props as MediaProps } from '../types'

/**
 * CMS video entry point. Delegates to the shared {@link MediaVideo} so basePath handling,
 * lazy loading, and autoplay behaviour stay uniform with the rest of the project.
 * CMS videos keep autoplay (opted in here) to preserve existing behaviour.
 */
export const VideoMedia: React.FC<MediaProps> = (props) => {
  const { onClick, resource, videoClassName } = props

  if (resource && typeof resource === 'object') {
    return (
      <MediaVideo
        resource={resource}
        className={videoClassName}
        onClick={onClick}
        autoPlay
        loop
        muted
        playsInline
      />
    )
  }

  return null
}