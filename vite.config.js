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
// so /group-coaching gets its own copy of index.html with its own preview.
// Cloudflare Pages serves group-coaching.html at /group-coaching.
const COHORT_PREVIEW = {
	title: 'Thriving with ADHD | Group Coaching',
	description:
		'A six-week group coaching cohort for South Asian young professionals with ADHD, led by Sudhita Kasturi.',
	url: 'https://leverageyouradhd.com/group-coaching',
	image: 'https://leverageyouradhd.com/og-group-coaching.jpg',
	alt: 'Thriving with ADHD: group coaching for South Asian young professionals',
}

function writeCohortPreviewPage(outDir) {
	let html = readFileSync(resolve(outDir, 'index.html'), 'utf8')
	const setMeta = (key, value) => {
		const pattern = new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`)
		if (!pattern.test(html)) throw new Error(`[cohort-preview] Missing ${key} in index.html`)
		html = html.replace(pattern, `$1${value}$2`)
	}
	const { title, description, url, image, alt } = COHORT_PREVIEW
	html = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
	setMeta('description', description)
	setMeta('og:url', url)
	setMeta('og:title', title)
	setMeta('og:description', description)
	setMeta('og:image', image)
	setMeta('og:image:alt', alt)
	setMeta('twitter:title', title)
	setMeta('twitter:description', description)
	setMeta('twitter:image', image)
	writeFileSync(resolve(outDir, 'group-coaching.html'), html)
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
			name: 'cohort-preview-page',
			apply: 'build',
			writeBundle: (options) => writeCohortPreviewPage(options.dir),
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
