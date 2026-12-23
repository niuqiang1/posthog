import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'fs'
import { dirname, join, resolve } from 'path'
import type { Plugin } from 'vite'

function copyFile(from: string, to: string): void {
    try {
        // Ensure target directory exists
        const toDir = dirname(to)
        if (!existsSync(toDir)) {
            mkdirSync(toDir, { recursive: true })
        }

        // Copy the file
        const fileContent = readFileSync(from)
        writeFileSync(to, fileContent)
    } catch (error) {
        // Silently fail if file doesn't exist (matches copy-posthog-js script behavior)
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
            console.warn(`❌ Could not copy ${from} to ${to}:`, error)
        }
    }
}

function copyPostHogJsFiles(): void {
    const localPostHogJs = resolve('.', 'vendor/posthog-js/dist')
    const distDir = resolve('.', 'dist')

    // Ensure dist directory exists
    if (!existsSync(distDir)) {
        mkdirSync(distDir, { recursive: true })
    }

    // Copy the local SDK artifacts matching frontend/bin/copy-posthog-js
    try {
        const files = readdirSync(localPostHogJs)
        files.forEach((file: string) => {
            if (file.endsWith('.js') || file.endsWith('.js.map')) {
                const from = join(localPostHogJs, file)
                const to = join(distDir, file)
                copyFile(from, to)
            }
        })
    } catch (error) {
        console.warn(`❌ Could not copy local posthog-js files:`, error)
    }

    console.info('✅ Copied local posthog-js files to dist/')
}

export function posthogJsPlugin(): Plugin {
    return {
        name: 'posthog-js-copy',
        configureServer() {
            // Copy posthog-js files when dev server starts
            copyPostHogJsFiles()
        },
        buildStart() {
            // Also copy when building
            copyPostHogJsFiles()
        },
    }
}
