// The whole site as one text file for AI assistants and agents.
import type { APIRoute } from 'astro';
import { fullMarkdown, markdown } from '../lib/markdown';

export const GET: APIRoute = ({ site }) => markdown(fullMarkdown(site), 'text/plain');
