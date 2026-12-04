import type * as Preset from '@docusaurus/preset-classic'
import { readFileSync } from 'node:fs'
import type { Config } from '@docusaurus/types'
import {
	footerAbout,
	footerCopyright,
	GITHUB_PROFILE,
	projectFamilyItems,
	versionChip,
} from '@rtorcato/shared-docs'
import { themes as prismThemes } from 'prism-react-renderer'

// The @rtorcato family, from the shared single source of truth
// (@rtorcato/shared-docs). Surfaced as a navbar "Projects" dropdown and in the
// footer, so a change to the family list lands on every site's next build.
const PROJECT_FAMILY = projectFamilyItems()

// The released version (Changesets bumps the root package.json alongside the
// git tag), for the navbar chip and the intro's meta pills.
const { version: PACKAGE_VERSION } = JSON.parse(
	readFileSync(new URL('../../package.json', import.meta.url), 'utf8')
) as { version: string }

// The html-valued helpers (version chip, footer about) bypass Docusaurus's link
// rewriting, so they need the base URL spelled out.
const BASE_URL = '/swift-common/'

const TAGLINE =
	'Cross-platform Swift utilities for Apple platforms — Foundation Core + SwiftUI UI, from a single SwiftPM package.'

const config: Config = {
	title: 'swift-common',
	tagline: TAGLINE,
	favicon: 'img/favicon.svg',

	url: 'https://docs.torcato.dev',
	baseUrl: BASE_URL,

	organizationName: 'rtorcato',
	projectName: 'swift-common',

	customFields: {
		version: PACKAGE_VERSION,
	},

	onBrokenLinks: 'warn',

	markdown: {
		format: 'detect',
		hooks: {
			onBrokenMarkdownLinks: 'warn',
		},
	},

	i18n: {
		defaultLocale: 'en',
		locales: ['en'],
	},

	headTags: [
		{
			tagName: 'link',
			attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
		},
		{
			tagName: 'link',
			attributes: {
				rel: 'preconnect',
				href: 'https://fonts.gstatic.com',
				crossorigin: 'anonymous',
			},
		},
		{
			tagName: 'link',
			attributes: {
				rel: 'stylesheet',
				href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500;600;700&display=swap',
			},
		},
	],

	presets: [
		[
			'classic',
			{
				docs: {
					sidebarPath: './sidebars.ts',
					// Marketing landing (src/pages/index.tsx) owns '/'; docs are at '/docs'.
					routeBasePath: '/docs',
					showLastUpdateTime: true,
					editUrl: 'https://github.com/rtorcato/swift-common/edit/main/apps/docs/',
				},
				blog: false,
				theme: {
					customCss: './src/css/custom.css',
				},
			} satisfies Preset.Options,
		],
	],

	plugins: [
		// `torcato.dev /` navbar breadcrumb + `← torcato.dev` drawer row. The footer
		// row comes from footerCopyright() below.
		'@rtorcato/shared-docs/docusaurus',
		[
			'@easyops-cn/docusaurus-search-local',
			{
				hashed: true,
				indexDocs: true,
				indexBlog: false,
				docsRouteBasePath: '/docs',
				highlightSearchTermsOnTargetPage: true,
				searchBarShortcutHint: false,
			},
		],
	],

	themeConfig: {
		image: 'img/social-card.png',
		colorMode: {
			defaultMode: 'dark',
			respectPrefersColorScheme: true,
		},
		navbar: {
			title: 'swift-common',
			logo: {
				alt: 'swift-common',
				src: 'img/logo.svg',
				srcDark: 'img/logo-dark.svg',
				width: 26,
				height: 26,
			},
			items: [
				{ to: '/docs', position: 'left', label: 'Docs' },
				{ to: '/docs/api/core', position: 'left', label: 'API' },
				{
					type: 'dropdown',
					label: 'Projects',
					position: 'left',
					items: [{ label: 'All on GitHub →', href: GITHUB_PROFILE }, ...PROJECT_FAMILY],
				},
				{
					type: 'html',
					position: 'right',
					value: versionChip(PACKAGE_VERSION, `${BASE_URL}docs/changelog`),
				},
				{
					href: 'https://github.com/rtorcato/swift-common',
					label: 'GitHub',
					position: 'right',
				},
			],
		},
		footer: {
			style: 'dark',
			links: [
				{
					className: 'jt-footer-about',
					items: [
						{
							html: footerAbout({
								name: 'swift-common',
								description: TAGLINE,
								logo: `${BASE_URL}img/logo-dark.svg`,
							}),
						},
					],
				},
				{
					title: 'Documentation',
					items: [
						{ label: 'Installation', to: '/docs/guides/installation' },
						{ label: 'Conventions', to: '/docs/guides/conventions' },
						{ label: 'Platform support', to: '/docs/guides/platforms' },
						{ label: 'API reference', to: '/docs/api/core' },
					],
				},
				{
					title: 'Resources',
					items: [
						{ label: 'GitHub', href: 'https://github.com/rtorcato/swift-common' },
						{ label: 'Issues', href: 'https://github.com/rtorcato/swift-common/issues' },
						{ label: 'Changelog', to: '/docs/changelog' },
						{ label: '@rtorcato', href: GITHUB_PROFILE },
						{
							label: 'License (Apache-2.0)',
							href: 'https://github.com/rtorcato/swift-common/blob/main/LICENSE',
						},
					],
				},
				{
					title: 'Projects',
					className: 'jt-footer-projects',
					items: PROJECT_FAMILY,
				},
			],
			copyright: footerCopyright(),
		},
		prism: {
			theme: prismThemes.github,
			darkTheme: prismThemes.vsDark,
			additionalLanguages: ['bash', 'json', 'swift'],
		},
	} satisfies Preset.ThemeConfig,
}

export default config
