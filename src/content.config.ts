import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { autoSidebarLoader } from 'starlight-auto-sidebar/loader';
import { autoSidebarSchema } from 'starlight-auto-sidebar/schema';
import { glob } from 'astro/loaders';
import { paragraphLoader } from './lib/updates/loader';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				gallery: z.string().optional(),
				// Set to false to hide the page actions bar (src/overrides/PageTitle.astro).
				pageActions: z.boolean().optional(),
				// Portfolio entries (src/content/docs/portfolio/). See AGENTS.md "Portfolio".
				client: z.string().optional(),
				year: z.string().optional(),
				role: z.array(z.string()).optional(),
				// Service slugs shared with bread.coop/services (breadcoop-landing src/data/services.ts)
				services: z
					.array(
						z.enum([
							'smart-contract-development',
							'stablecoins-community-finance',
							'web3-app-design-frontend',
							'messaging-bots-ai-assistants',
							'workshops-technical-writing',
						])
					)
					.optional(),
				status: z.enum(['active', 'completed', 'archived']).optional(),
				links: z.array(z.object({ label: z.string(), url: z.string().url() })).optional(),
				// Social card (Open Graph image) fields. See src/lib/og/.
				og: z
					.object({
						// Card headline when the page title doesn't suit the card.
						title: z.string().optional(),
						// One short sentence printed on the card. Separate from `description`,
						// which is the page lede / meta description and is usually too long.
						description: z.string().optional(),
						// Hand-made card in public/og/custom/ replacing the generated one.
						image: z.string().optional(),
						alt: z.string().optional(),
					})
					.optional(),
			}),
		}),
	}),
	// Updates section: posts imported from Paragraph at build time (src/lib/updates/)
	updates: defineCollection({
		loader: paragraphLoader({ publication: 'breadcoop', basePath: '/updates/' }),
	}),
	autoSidebar: defineCollection({
		loader: autoSidebarLoader(),
		schema: autoSidebarSchema(),
	}),
	projects: defineCollection({
		loader: glob({
			base: './src/content/projects',
			pattern: '**/*.{md,mdx}',
		}),
		schema: z.object({
			title: z.string(),
			description: z.string().optional(),
			status: z.enum(['active', 'archived']).optional(),
			// Classification booleans — entries can have multiple flags
			isMemberProject: z.boolean().default(false),
			isAngelMinter: z.boolean().default(false),
			isFriendOfBread: z.boolean().default(false),
			isContributingProject: z.boolean().default(false),
			// Angel minter contribution description (e.g. "~200,000 BREAD minted")
			amountContributed: z.string().optional(),
			// Shared metadata
			url: z.string().optional(),
			image: z.string().optional(),
			'Project Lead': z.string().optional(),
			Email: z.string().optional(),
			Treasury: z.string().optional(),
		}),
	}),
};
