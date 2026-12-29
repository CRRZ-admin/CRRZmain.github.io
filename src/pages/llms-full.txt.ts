import { toolContent, toolIds, toolPath } from '../data/tools';
import type { APIRoute } from 'astro';
import { LANGS, SITE, EMAIL, LINKEDIN, offerings, offeringMarkdown, homePath, servicesIndexPath, langNames } from '../data/offerings';
import { translations } from '../data/translations';
import { services } from '../data/services';
import { projects } from '../data/projects';

export const GET: APIRoute = () => {
  const out: string[] = [];
  out.push('# CRRZ d.o.o. – full site content', '');
  out.push('> CRRZ d.o.o. is a small engineering company in Slovenia (Jan Pavlin) that builds machine learning, data and automation systems, and offers security testing of AI agents, automated order capture and codebase risk and security audits.', '');
  out.push(`Website: ${SITE}/`, `Email: ${EMAIL}`, `LinkedIn: ${LINKEDIN}`, '');
  out.push('Languages: English (https://crrz.org/), Slovenian (https://crrz.org/sl/), German (https://crrz.org/de/).', '');
  out.push('Machine-readable service list: https://crrz.org/services.json', 'Short summary: https://crrz.org/llms.txt', '');

  for (const lang of LANGS) {
    const t = translations[lang];
    out.push('---', '', `# ${langNames[lang]} – ${SITE}${homePath(lang)}`, '');
    out.push(`## ${t.hero.headline}`, '', t.hero.subline, '');
    out.push(`## ${t.process.title}`, '');
    t.process.steps.forEach((s, i) => out.push(`${i + 1}. **${s.title}**: ${s.description}`));
    out.push('', `## ${t.services.title}`, '');
    for (const s of services) {
      const c = s[lang];
      out.push(`### ${c.title}`, '', c.problem, '');
      out.push(...c.deliverables.map((d) => `- ${d}`));
      out.push('', `${c.process} (${c.timeline})`, '');
    }
    out.push(`## ${t.projects.title}`, '');
    for (const p of projects) {
      const c = p[lang];
      out.push(`### ${c.title}`, '', c.description, '');
      if (p.demoUrl) out.push(`Demo: ${p.demoUrl}`, '');
    }
    out.push(`## ${t.about.title}`, '', t.about.paragraph1, '', t.about.paragraph2, '');
    out.push(`## ${t.contact.title}`, '', `${EMAIL}`, '');

    out.push(`# ${langNames[lang]} – services overview: ${SITE}${servicesIndexPath(lang)}`, '');
    for (const o of offerings) {
      out.push(offeringMarkdown(o, lang), '');
    }
    for (const id of toolIds) {
      const c = toolContent[id][lang];
      out.push('# ' + c.name + ': ' + SITE + toolPath(lang, id), '', c.h1, '', c.lead, '');
      for (const sec of c.sections) {
        out.push('## ' + sec.title, '', ...(sec.body || []).flatMap((p) => [p, '']));
        if (sec.items) out.push(...sec.items.map((i) => '- ' + i), '');
        if (sec.link) out.push(sec.link.label + ': ' + sec.link.href, '');
      }
      out.push('## ' + { en: 'Frequently asked questions', sl: 'Pogosta vprašanja', de: 'Häufig gestellte Fragen' }[lang], '');
      for (const f of c.faq) out.push('### ' + f.q, '', f.a, '');
    }
  }
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
