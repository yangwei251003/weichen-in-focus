import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
const page=name=>fileURLToPath(new URL(name,import.meta.url))

export default defineConfig({
  build: {
    rollupOptions: {
      input: { portfolio: page('index.html'), resume: page('resume.html') },
      output: {
        // Keep renderer and geometry on the existing lazy portrait path.
        // A change to the character no longer invalidates Three.js caches.
        manualChunks(id){
          if(id.endsWith('/three/build/three.core.js'))return 'three-core'
          if(id.endsWith('/three/build/three.module.js'))return 'three-webgl'
        }
      }
    }
  }
})
