/**
 * Proxy toutes les requêtes API vers le backend (localhost:3001)
 * Permet au frontend de continuer d'appeler fetch('/api/...') sans changer le code.
 */
module.exports = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:3001/api/:path*',
      },
      // cas au cas où certaines routes utilisent '/notifications' sans le préfixe '/api'
      {
        source: '/notifications/:path*',
        destination: 'http://localhost:3001/notifications/:path*',
      },
    ];
  },
};
