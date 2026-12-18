import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MYJT — Panel Server Node.js & Python Self-Host',
    short_name: 'MYJT',
    description:
      'Kelola, pantau, dan jalankan server Node.js serta Python secara real-time secara self-host.',
    start_url: '/',
    display: 'standalone',
    background_color: '#07040F',
    theme_color: '#07040F',
    lang: 'id',
    icons: [{ src: '/myjt-logo.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
  };
}
