const siteUrl = process.env.SITE_URL || 'http://localhost:3000'
const basePath = new URL(siteUrl).pathname.replace(/\/$/, '')

module.exports = {
  theme: './theme/src',
  themeConfig: {
    header: { logo_url: '/', nav: [{ name: 'Blog', path: '/blog/' }] },
    footer: {}
  },
  build: { extractCSS: true, publicUrl: `${basePath}/` },
  siteConfig: {
    title: 'CCC',
    author: 'CCC',
    description: 'An independent blog built with Saber.',
    lang: 'en',
    url: siteUrl,
    basePath
  },
  permalinks: { post: '/blog/:slug/', page: '/:slug/' },
  plugins: [
    { resolve: '@alterjs/saber-plugin-feed', options: { atomFeed: '/feed/atom.xml' } },
    { resolve: '@alterjs/saber-plugin-query-posts' }
  ]
}
