
import {existsSync} from 'node:fs'
import {resolve} from 'node:path'

const tracks = ['aventura-suave', 'exploracion', 'accion', 'final', 'paraiso-lunar', 'mensaje-estrella']
  .filter(k => existsSync('public/assets/audio/' + k + '.mp3'))

export default {
  base: '/project-leo/',
  define: {
    __tracks__: JSON.stringify(tracks)
  },
  resolve: {
    alias: {
      'leo-driver': resolve('src/config/canvas.js')
    }
  }
}
