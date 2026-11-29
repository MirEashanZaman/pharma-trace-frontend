import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PharmaTrace Enterprise Provenance Suite',
    short_name: 'PharmaTrace',
    description: 'Enterprise pharmaceutical supply chain traceability, tamper-evident GS1 digital twins, and cold-chain compliance',
    start_url: '/',
    id: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#0b0d14',
    theme_color: '#0b0d14',
    categories: ['medical', 'business', 'utilities'],
    shortcuts: [
      {
        name: 'Verify Digital Twin',
        short_name: 'Verify',
        description: 'Verify pharmaceutical barcode authenticity on Ethereum',
        url: '/verify',
        icons: [{ src: '/icon.svg', sizes: 'any' }],
      },
      {
        name: 'Operations Console',
        short_name: 'Console',
        description: 'Multi-stakeholder pharmaceutical operations dashboard',
        url: '/dashboard',
        icons: [{ src: '/icon.svg', sizes: 'any' }],
      },
      {
        name: 'Cryptographic Ledger',
        short_name: 'Ledger',
        description: 'Inspect immutable hash-chain event audit trail',
        url: '/ledger',
        icons: [{ src: '/icon.svg', sizes: 'any' }],
      },
    ],
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/favicon.ico',
        sizes: '48x48 32x32 16x16',
        type: 'image/x-icon',
      },
    ],
  };
}
