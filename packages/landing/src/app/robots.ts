import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
];

const robots = (): MetadataRoute.Robots => ({
  rules: [
    { userAgent: '*', allow: '/' },
    { userAgent: AI_CRAWLERS, allow: '/' },
  ],
  sitemap: 'https://hieudoanm.github.io/sitemap.xml',
});

export default robots;
