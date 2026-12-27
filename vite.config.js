import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { networkInterfaces } from 'node:os'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mkcert from 'vite-plugin-mkcert'
import purgeCss from '@fullhuman/postcss-purgecss'

const projectRoot = dirname(fileURLToPath(import.meta.url))
const freebiePdfSrc = resolve(projectRoot, 'src/assets/pdfs/freebie.pdf')
const freebiePdfDest = resolve(projectRoot, 'dist/assets/pdfs/freebie.pdf')

function copyFreebiePdf() {
	if (!existsSync(freebiePdfSrc)) {
		console.warn('[copy-freebie-pdf] Missing src/assets/pdfs/freebie.pdf')
		return
	}
	mkdirSync(dirname(freebiePdfDest), { recursive: true })
	cpSync(freebiePdfSrc, freebiePdfDest)
}

// Link previews (iMessage, WhatsApp, etc.) read the HTML without running React,
// so these pages get their own copy of index.html with their own preview.
// Cloudflare Pages serves e.g. resources.html at /resources.
const SITE_URL = 'https://leverageyouradhd.com'
const PAGE_PREVIEWS = [
	{
		page: 'group-coaching',
		title: 'Thriving with ADHD | Group Coaching',
		description:
			'A six-week group coaching cohort for South Asian young professionals with ADHD, led by Sudhita Kasturi.',
		alt: 'Thriving with ADHD: group coaching for South Asian young professionals',
	},
	{
		page: 'resources',
		title: 'ADHD Resources | Leverage Your ADHD',
		description:
			'Where to go for reliable information about ADHD: books, podcasts, videos and organizations, plus talks by Sudhita Kasturi.',
		alt: 'ADHD Resources: reliable books, podcasts, videos and more',
	},
]

function writePreviewPages(outDir) {
	const indexHtml = readFileSync(resolve(outDir, 'index.html'), 'utf8')
	for (const { page, title, description, alt } of PAGE_PREVIEWS) {
		const image = `${SITE_URL}/og-${page}.jpg`
		let html = indexHtml.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
		const meta = {
			description,
			'og:url': `${SITE_URL}/${page}`,
			'og:title': title,
			'og:description': description,
			'og:image': image,
			'og:image:alt': alt,
			'twitter:title': title,
			'twitter:description': description,
			'twitter:image': image,
		}
		for (const [key, value] of Object.entries(meta)) {
			const pattern = new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`)
			if (!pattern.test(html)) throw new Error(`[page-previews] Missing ${key} in index.html`)
			html = html.replace(pattern, `$1${value}$2`)
		}
		writeFileSync(resolve(outDir, `${page}.html`), html)
	}
}

function getDevHosts() {
	const hosts = new Set(['localhost', '127.0.0.1'])
	for (const ifaces of Object.values(networkInterfaces())) {
		for (const iface of ifaces ?? []) {
			if (iface.family === 'IPv4' && !iface.internal) {
				hosts.add(iface.address)
			}
		}
	}
	return [...hosts]
}

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
	plugins: [
		react(),
		mkcert({ hosts: getDevHosts() }),
		{
			name: 'copy-freebie-pdf',
			closeBundle: copyFreebiePdf,
		},
		{
			name: 'page-previews',
			apply: 'build',
			writeBundle: (options) => writePreviewPages(options.dir),
		},
	],
	css: {
		postcss: {
			plugins:
				command === 'build'
					? [
							// Strip unused CSS (full Bootstrap + the Aximo template ship
							// ~430 KB of render-blocking CSS; only a fraction is used).
							purgeCss({
								content: [
									'./index.html',
									'./src/**/*.{js,jsx}',
									'./public/**/*.html',
								],
								defaultExtractor: (content) =>
									content.match(/[A-Za-z0-9-_:/%.]+/g) || [],
								safelist: {
									standard: [
										'html',
										'body',
										'light',
										'active',
										'show',
										'open',
										'collapsed',
										'collapsing',
										'shape-none',
									],
									// Classes added at runtime by third-party embeds or JS.
									greedy: [
										/^lya-/,
										/^calendly/,
										/^grecaptcha/,
										/^recaptcha/,
										/^freebie-popup/,
										/^sub-menu/,
										/data-cta-color-variant/,
									],
								},
							}),
						]
					: [],
		},
	},
	build: {
		target: 'es2020',
		cssMinify: true,
		sourcemap: true,
		rollupOptions: {
			output: {
				// The "r2-" prefix gives every file a new URL, so browsers that
				// cached index.html in place of an asset stop using that copy.
				entryFileNames: 'assets/r2-[name]-[hash].js',
				chunkFileNames: 'assets/r2-[name]-[hash].js',
				assetFileNames: 'assets/r2-[name]-[hash][extname]',
				manualChunks(id) {
					if (!id.includes('node_modules')) return
					if (id.includes('framer-motion')) return 'motion'
					if (id.includes('react-calendly')) return 'calendly'
					if (
						id.includes('react-dom') ||
						id.includes('react-router') ||
						id.includes('/react/')
					) {
						return 'react-vendor'
					}
				},
			},
		},
	},
	server: {
		host: '0.0.0.0',
		port: 5173,
		strictPort: false,
	},
}))
