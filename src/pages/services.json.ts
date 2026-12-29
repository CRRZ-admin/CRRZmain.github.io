import type { APIRoute } from 'astro';
import { LANGS, SITE, EMAIL, LINKEDIN, offerings, servicePath, servicesIndexPath, localePath, langNames } from '../data/offerings';

export const GET: APIRoute = () => {
  const data = {
    provider: {
      name: 'CRRZ d.o.o.',
      url: `${SITE}/`,
      email: EMAIL,
      linkedin: LINKEDIN,
      country: 'SI',
      languages: LANGS,
    },
    languages: LANGS.map((l) => ({ code: l, name: langNames[l], home: `${SITE}${l === 'en' ? '/' : '/' + l + '/'}`, services: `${SITE}${servicesIndexPath(l)}` })),
    services: offerings.map((o) => ({
      id: o.slug,
      name: Object.fromEntries(LANGS.map((l) => [l, o.text[l].name])),
      description: Object.fromEntries(LANGS.map((l) => [l, o.text[l].metaDescription])),
      url: `${SITE}${servicePath('en', o.slug)}`,
      urls: Object.fromEntries(LANGS.map((l) => [l, `${SITE}${servicePath(l, o.slug)}`])),
      markdown: Object.fromEntries(LANGS.map((l) => [l, `${SITE}${localePath(l, '/services/')}${o.slug}.md`])),
      languages: LANGS,
      ...(o.demoUrl ? { demo: o.demoUrl } : {}),
      contact: { email: EMAIL },
    })),
    contact: { email: EMAIL, linkedin: LINKEDIN },
    updated: new Date().toISOString().slice(0, 10),
  };
  return new Response(JSON.stringify(data, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
