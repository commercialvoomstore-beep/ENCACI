/** @type {import('next').NextConfig} */
const nextConfig = {
  // Image Docker autonome (Coolify) : le serveur est copié avec ses seules dépendances.
  output: 'standalone',
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      { source: '/services/amenagement-terrain-terrassement', destination: '/services/gros-oeuvre/terrassement', permanent: true },
      { source: '/services/amenagement-et-decoration', destination: '/services/finitions', permanent: true },
    ];
  },
  async headers() {
    return [
      { source: '/assets/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
};

export default nextConfig;
