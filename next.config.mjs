/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true
  },
  async rewrites() {
    return [
      {
        source: '/admin',
        destination: '/admin/index.html',
      },
      {
        source: '/admin/',
        destination: '/admin/index.html',
      },
      {
        source: '/admin/reset-password',
        destination: '/admin/reset-password.html',
      },
      {
        source: '/admin/reset-password/',
        destination: '/admin/reset-password.html',
      },
      {
        source: '/admin.css',
        destination: '/admin/admin.css',
      },
      {
        source: '/admin.js',
        destination: '/admin/admin.js',
      },
      {
        source: '/cards',
        destination: '/cards/index.html',
      },
      {
        source: '/cards/',
        destination: '/cards/index.html',
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'ambrosstudio.space',
          },
        ],
        destination: 'https://ambrosstudio.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.ambrosstudio.space',
          },
        ],
        destination: 'https://ambrosstudio.com/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    // These templates also serve public slug links. Only target the
    // design picker previews and the admin's explicit preview URLs.
    const noIndex = [{ key: 'X-Robots-Tag', value: 'noindex' }];
    return [
      {
        source: '/cards/preview.html',
        missing: [{ type: 'query', key: 'slug' }],
        headers: noIndex,
      },
      {
        source: '/cards/preview.html',
        has: [{ type: 'query', key: 'slug' }, { type: 'query', key: 'id' }],
        headers: noIndex,
      },
      {
        source: '/cards/:design(design-1|design-2)/index.html',
        has: [{ type: 'query', key: 'preview', value: 'true' }],
        headers: noIndex,
      },
      {
        source: '/assets/brochures/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'Accept-Ranges',
            value: 'bytes',
          },
        ],
      },
      {
        source: '/cards/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
