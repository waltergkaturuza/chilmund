import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

import { resolveSiteURL } from './src/utilities/getURL'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

// '/website' in prod, undefined (i.e. no prefix) if unset
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || undefined

const redirects: NextConfig['redirects'] = async () => {
  const prefix = BASE_PATH ?? ''
  const internetExplorerRedirect = {
    destination: `${prefix}/ie-incompatible.html`,
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)',
      },
    ],
    permanent: false,
    source: `${prefix}/:path((?!ie-incompatible.html$).*)`,
  }

  return [internetExplorerRedirect]
}

const NEXT_PUBLIC_SERVER_URL = resolveSiteURL()

const nextConfig: NextConfig = {
  // Only include the key when actually set, avoids basePath: '' edge cases
  ...(BASE_PATH ? { basePath: BASE_PATH } : {}),
  images: {
    qualities: [75, 85, 100],
    remotePatterns: [
      ...[NEXT_PUBLIC_SERVER_URL].map((item) => {
        const url = new URL(item)

        return {
          hostname: url.hostname,
          protocol: url.protocol.replace(':', '') as 'http' | 'https',
        }
      }),
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  reactStrictMode: true,
  redirects,
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })