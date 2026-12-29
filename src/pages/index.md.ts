// Markdown version of the home page. On Apache it is also served to clients that ask for text/markdown.
import type { APIRoute } from 'astro';
import { homeMarkdown, markdown } from '../lib/markdown';

export const GET: APIRoute = ({ site }) => markdown(homeMarkdown(site));
