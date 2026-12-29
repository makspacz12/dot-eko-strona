// Short index for AI assistants and agents (the llms.txt convention).
import type { APIRoute } from 'astro';
import { indexMarkdown, markdown } from '../lib/markdown';

export const GET: APIRoute = ({ site }) => markdown(indexMarkdown(site), 'text/plain');
