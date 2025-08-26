// 2025-08-26
import * as components from './packages/index.js'
import './styles/index.css'

export * from './packages/index.js'

export default {
  install(app) {
    Object.values(components).forEach((component) => {
      if (!component) return
      const tag = component.name || 'anonymous'
      app.component(tag, component)
    })
  }
}


