import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => {
    const isDevelopmentMode = mode === 'development'

    return {
        plugins: [react()],

        resolve: {
            alias: {
                '@app': path.resolve(__dirname, 'src/app'),
                '@pages': path.resolve(__dirname, 'src/pages'),
                '@widgets': path.resolve(__dirname, 'src/widgets'),
                '@features': path.resolve(__dirname, 'src/features'),
                '@entities': path.resolve(__dirname, 'src/entities'),
                '@shared': path.resolve(__dirname, 'src/shared'),
            }
        },

        server: {
            port: 3000,
            open: true,
            proxy: {
                '/api': {
                    target: process.env.SERVER_API_URL || 'http://localhost:8000',
                    changeOrigin: true,
                    secure: false
                }
            }
        },

        define: {
            __DEV__: isDevelopmentMode
        },

        build: {
            outDir: 'dist',
            sourcemap: isDevelopmentMode,

            rollupOptions: {
                output: {
                    manualChunks(id) {
                        if (id.includes('node_modules')) return 'vendor'
                        if (id.includes('src/shared')) return 'shared'
                        if (id.includes('src/entities')) return 'entities'
                        if (id.includes('src/features')) return 'features'
                    }
                }
            }
        },

        optimizeDeps: {
            include: ['react', 'react-dom']
        }
    }
})