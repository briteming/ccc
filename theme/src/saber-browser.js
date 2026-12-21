import './styles/main.scss'

export default ({ setHead }) => setHead(vm => ({
  htmlAttrs: { lang: 'en' },
  link: [
    { rel: 'icon', href: vm.$siteConfig.basePath + '/favicon.svg' },
    { rel: 'alternate', href: vm.$siteConfig.basePath + '/feed/atom.xml', type: 'application/atom+xml', title: 'CCC' }
  ]
}))
