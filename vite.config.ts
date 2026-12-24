import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { handleContactSubmission, type ContactEnv } from './api/contact-handler'

const MAX_BODY_BYTES = 20_000

function json(res: import('node:http').ServerResponse, status: number, body: Record<string, unknown>) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json')
  res.end(JSON.stringify(body))
}

function contactApiDevPlugin(env: ContactEnv): Plugin {
  return {
    name: 'contact-api-dev',
    configureServer(server) {
      server.middlewares.use('/api', (req, res) => {
        const path = (req.url ?? '').split('?')[0]
        if (req.method !== 'POST' || path !== '/contact') {
          json(res, 404, { ok: false, error: 'Not found' })
          return
        }
        if (Number(req.headers['content-length'] ?? 0) > MAX_BODY_BYTES) {
          json(res, 413, { ok: false, error: 'Payload too large' })
          return
        }
        let raw = ''
        req.on('data', (chunk) => {
          raw += chunk
        })
        req.on('end', async () => {
          let input: unknown = {}
          try {
            input = JSON.parse(raw)
          } catch {
            // invalid JSON is handled by the shared handler
          }
          const result = await handleContactSubmission(input, env)
          json(res, result.status, result.body)
        })
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '') as ContactEnv
  return {
    plugins: [react(), contactApiDevPlugin(env)],
    build: {
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks: {
            motion: ['framer-motion'],
            icons: ['lucide-react'],
          },
        },
      },
    },
  }
})
