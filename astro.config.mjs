// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';

const site = 'https://kehet.github.io';
const base = '/imagick-layout-engine-docs';

// https://astro.build/config
export default defineConfig({
    site,
    base,
	integrations: [
		starlight({
			title: 'kehet/imagick-layout-engine',
            logo: {
                src: './public/logo.svg',
                replacesTitle: true,
            },
			social: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/Kehet/imagick-layout-engine' },
                { icon: 'github', label: 'GitHub Docs', href: 'https://github.com/Kehet/imagick-layout-engine-docs' },
            ],
			plugins: [starlightLlmsTxt()],
			components: {
				Footer: './src/components/Footer.astro',
			},
			head: [
				{
					tag: 'link',
					attrs: {
						rel: 'alternate',
						type: 'text/markdown',
						title: 'llms.txt',
						href: `${base}/llms.txt`,
					},
				},
			],
			sidebar: [
				{
					label: 'Examples',
                    items: [{ autogenerate: { directory: 'guides' } }],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});
