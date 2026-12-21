import './styles/main.scss'

export default ({ setHead }) => setHead(vm => ({
  htmlAttrs: { lang: 'en' },
  link: [
    { rel: 'icon', href: '/favicon.svg' },
    { rel: 'alternate', href: '/feed/atom.xml', type: 'application/atom+xml', title: 'CCC' }
  ]
}))
