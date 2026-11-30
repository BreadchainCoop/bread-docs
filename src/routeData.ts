/**
 * Starlight route middleware: points each page's Open Graph / Twitter image at
 * its generated card (src/pages/og/[...slug].png.ts), or at the custom image a
 * page sets with `og.image` in frontmatter.
 * https://starlight.astro.build/guides/route-data/
 */
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import type { CollectionEntry } from 'astro:content';
import { cardFor, cardPath, homeCard } from './lib/og/content';
import { loadFonts } from './lib/og/render';
import { taglineLines, type CardContent } from './lib/og/template';

export const onRequest = defineRouteMiddleware(async (context) => {
	const route = context.locals.starlightRoute;
	const og = route.entry.data.og;
	const image = new URL(og?.image || cardPath(route.id), context.site);
	const alt = og?.alt || (await cardAlt(route.id ? await cardFor(route.entry as CollectionEntry<'docs'>) : homeCard()));

	// Generated and custom cards are PNG; Updates use a JPEG crop from the image CDN (fm=jpg)
	const type = image.pathname.endsWith('.png') ? 'image/png' : image.searchParams.get('fm') === 'jpg' ? 'image/jpeg' : undefined;

	route.head.push(
		{ tag: 'meta', attrs: { property: 'og:image', content: image.href } },
		...(type ? [{ tag: 'meta' as const, attrs: { property: 'og:image:type', content: type } }] : []),
		{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
		{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
		{ tag: 'meta', attrs: { property: 'og:image:alt', content: alt } },
		{ tag: 'meta', attrs: { name: 'twitter:image', content: image.href } },
		{ tag: 'meta', attrs: { name: 'twitter:image:alt', content: alt } }
	);

	// Portfolio entries: schema.org CreativeWork, credited to the same
	// Organization (@id) that bread.coop declares.
	if (route.id.startsWith('portfolio/')) {
		route.head.push({
			tag: 'script',
			attrs: { type: 'application/ld+json' },
			content: JSON.stringify(portfolioLd(route.entry.data, new URL(`/${route.id}/`, context.site).href)),
		});
	}
});

// Service categories on bread.coop/services/<slug>. Each category page
// declares a schema.org Service with the @id below, so portfolio entries
// point at the services they are evidence of.
const SERVICE_NAMES: Record<string, string> = {
	'software-smart-contracts': 'Software & Smart Contract Development',
	'community-finance': 'Community Finance Infrastructure',
	'websites-apps-content': 'Websites, Mobile Apps & Content',
	'advisory-education-support': 'Advisory, Education & Support',
};

const serviceRef = (slug: string) => ({
	'@type': 'Service',
	'@id': `https://bread.coop/services/${slug}#service`,
	name: SERVICE_NAMES[slug] ?? slug,
	url: `https://bread.coop/services/${slug}`,
});

function portfolioLd(data: CollectionEntry<'docs'>['data'], url: string) {
	return {
		'@context': 'https://schema.org',
		'@type': 'CreativeWork',
		name: data.title,
		description: data.description,
		url,
		creator: { '@type': 'Organization', '@id': 'https://bread.coop/#organization', name: 'Bread Cooperative', url: 'https://bread.coop' },
		...(data.client ? { funder: { '@type': 'Organization', name: data.client } } : {}),
		...(data.year ? { temporalCoverage: data.year.replace(/\s*[–-]\s*/, '/') } : {}),
		...(data.services?.length
			? { about: data.services.map(serviceRef), keywords: data.services.map((s) => SERVICE_NAMES[s] ?? s) }
			: {}),
		...(data.links?.length ? { sameAs: data.links.map((l) => l.url) } : {}),
	};
}

/** Alt text that reads the card as rendered, e.g. "Our Manifesto. What drives our Cooperative." */
async function cardAlt(card: CardContent) {
	const shownLine = taglineLines(await loadFonts(), card).join(' ');
	return [card.title, shownLine].filter(Boolean).join('. ');
}
