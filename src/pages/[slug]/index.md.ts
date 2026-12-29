// Markdown version of every subpage.
import type { APIRoute, GetStaticPaths } from 'astro';
import { pages, type Page } from '../../data/pages';
import { markdown, pageMarkdown } from '../../lib/markdown';

export const getStaticPaths = (() => pages.map((page) => ({ params: { slug: page.slug }, props: { page } }))) satisfies GetStaticPaths;
export const GET: APIRoute<{ page: Page }> = ({ site, props }) => markdown(pageMarkdown(props.page, site));
