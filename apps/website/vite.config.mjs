import { readFileSync } from 'node:fs'

const notices = [
  'react',
  'react-dom',
  'scheduler',
  'lucide-react',
  'prismjs',
  '@fontsource-variable/manrope'
]
  .map((name) => name + '/LICENSE')
  .concat([
    '@zoooo/react/dist/extensions/optics/LICENSE',
    '@zoooo/react/dist/extensions/optics/THREE-LICENSE'
  ])
const licenseText = [
  'Zoooo UI',
  readFileSync('LICENSE', 'utf8'),
  ...notices.flatMap((name) => [name, readFileSync('node_modules/' + name, 'utf8')])
].join('\n\n')

export default {
  base: './',
  build: { target: 'es2022' },
  plugins: [
    {
      name: 'zoooo-license-notices',
      configureServer(server) {
        server.middlewares.use('/licenses.txt', (_, res) => {
          res.setHeader('Content-Type', 'text/plain;charset=utf-8')
          res.end(licenseText)
        })
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: licenseText })
        this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' })
      }
    }
  ]
}
