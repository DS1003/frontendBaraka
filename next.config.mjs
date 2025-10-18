/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Proxy toutes les requêtes API vers le backend (localhost:3001)
  // Permet au frontend de continuer d'appeler fetch('/api/...') sans changer le code.
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:3001/api/:path*',
      },
      // cas où certaines routes utilisent '/notifications' sans le préfixe '/api'
      {
        source: '/notifications/:path*',
        destination: 'http://localhost:3001/notifications/:path*',
      },
    ];
  },
}

export default nextConfig
