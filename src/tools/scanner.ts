export type Severity = 'high' | 'medium' | 'low';
export type RuleId =
  | 'autorun' | 'download' | 'obfuscation' | 'mcp' | 'permissions' | 'unicode'
  | 'secret' | 'transport' | 'unpinned' | 'instruction' | 'parse' | 'indicator';

export interface Finding {
  rule: RuleId;
  severity: Severity;
  file: string;
  line: number;
  context?: string;
}
export interface InputFile { path: string; content: string; }

export const normalizePath = (p: string) => p.replace(/\\/g, '/').replace(/^\.\//, '');

export function isSupported(path: string): boolean {
  const p = normalizePath(path).toLowerCase();
  const base = p.split('/').pop() || '';
  const wrapped = '/' + p;
  if (['claude.md', 'claude.local.md', 'agents.md', 'agent.md', 'gemini.md', '.cursorrules', '.windsurfrules', 'skill.md',
       '.mcp.json', 'mcp.json', 'mcp_config.json', 'package.json', '.devcontainer.json', 'devcontainer.json',
       'copilot-instructions.md'].includes(base)) return true;
  if (/\/\.vscode\/(tasks|mcp|settings)\.json$/.test(wrapped)) return true;
  if (wrapped.includes('/.claude/') || wrapped.includes('/.cursor/') || wrapped.includes('/.devcontainer/') ||
      wrapped.includes('/.gemini/') || wrapped.includes('/.codex/') || wrapped.includes('/.agents/') ||
      wrapped.includes('/.github/instructions/') || wrapped.includes('/.github/prompts/')) {
    return /\.(json|jsonc|md|mdc|txt|toml|ya?ml|sh|ps1|js|mjs|py)$/.test(base);
  }
  if (/\.instructions\.md$/.test(base)) return true;
  return false;
}

// Remove JSONC comments and trailing commas while preserving line positions.
export function parseJsonc(text: string): any {
  let out = '';
  let i = 0;
  const s = text.replace(/^\uFEFF/, ' ');
  while (i < s.length) {
    const c = s[i];
    if (c === '"') {
      out += c; i++;
      while (i < s.length) {
        const d = s[i++];
        out += d;
        if (d === '\\' && i < s.length) { out += s[i++]; continue; }
        if (d === '"') break;
      }
      continue;
    }
    if (c === '/' && s[i + 1] === '/') {
      while (i < s.length && s[i] !== '\n') { out += ' '; i++; }
      continue;
    }
    if (c === '/' && s[i + 1] === '*') {
      out += '  '; i += 2;
      while (i < s.length && !(s[i] === '*' && s[i + 1] === '/')) { out += s[i] === '\n' ? '\n' : ' '; i++; }
      if (i < s.length) { out += '  '; i += 2; }
      continue;
    }
    out += c; i++;
  }
  // Remove trailing commas outside strings.
  let clean = '';
  for (let j = 0; j < out.length; j++) {
    const c = out[j];
    if (c === '"') {
      clean += c; j++;
      while (j < out.length) {
        const d = out[j]; clean += d;
        if (d === '\\' && j + 1 < out.length) { clean += out[++j]; j++; continue; }
        if (d === '"') break;
        j++;
      }
      continue;
    }
    if (c === ',') {
      let k = j + 1;
      while (k < out.length && /\s/.test(out[k])) k++;
      if (out[k] === '}' || out[k] === ']') { clean += ' '; continue; }
    }
    clean += c;
  }
  return JSON.parse(clean);
}

const obj = (v: any): v is Record<string, any> => v !== null && typeof v === 'object' && !Array.isArray(v);
const str = (v: any): string => {
  if (typeof v === 'string') return v;
  if (Array.isArray(v)) return v.map(str).filter(Boolean).join(' ');
  if (obj(v)) return Object.values(v).map(str).filter(Boolean).join(' ');
  return v == null ? '' : String(v);
};

const DOWNLOAD = /\b(?:curl|wget|iwr|irm|invoke-webrequest|invoke-restmethod)\b[^\n]{0,500}\|\s*(?:&\s*)?(?:sudo\s+)?(?:ba|z|da|k)?sh\b|\b(?:curl|wget|iwr|irm|invoke-webrequest|invoke-restmethod)\b[^\n]{0,500}\|\s*(?:iex|invoke-expression|python[0-9.]*|node)\b|\b(?:iex|invoke-expression)\b[^\n]{0,200}\b(?:downloadstring|iwr|irm|invoke-webrequest|invoke-restmethod)\b|\b(?:ba|z)?sh\s+<\(\s*(?:curl|wget)\b|\b(?:ba|z)?sh\s+-c\s+["']?\$\(\s*(?:curl|wget)\b/i;
const OBFUSCATION = /(?:^|[^A-Za-z0-9+/=])[A-Za-z0-9+/]{48,}={0,2}(?![A-Za-z0-9+/=])|\b(?:base64\s+(?:-d|-D|--decode)|frombase64string|atob\s*\()|\b(?:powershell|pwsh)(?:\.exe)?\b[^\n]{0,100}\s-(?:e|enc|encodedcommand)\s+|(?:\\x[0-9a-f]{2}){4,}|\beval\s*\(/i;
const HIDDEN = /[\u00AD\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/u;
const TAGS = /[\u{E0000}-\u{E007F}]/u;

const SECRET_KEY = /(?:token|secret|password|passwd|api[_-]?key|authorization|private[_-]?key|access[_-]?key)/i;
const SECRET_VALUE = /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|sk-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16})\b|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/;

const KNOWN_MCP_PACKAGES = [
  /^@modelcontextprotocol\/server-/,
  /^@playwright\/mcp(?:@|$)/,
  /^mcp-server-(?:git|fetch|time|sqlite|postgres)/,
  /^@github\/github-mcp-server/,
  /^github-mcp-server$/,
  /^@upstash\/context7-mcp/,
  /^@azure\/mcp/,
  /^@notionhq\/notion-mcp-server/,
  /^@sentry\/mcp-server/,
];
const KNOWN_MCP_HOSTS = new Set([
  'api.githubcopilot.com', 'mcp.notion.com', 'mcp.sentry.dev', 'mcp.linear.app',
  'mcp.atlassian.com', 'mcp.context7.com', 'mcp.figma.com', 'docs.mcp.cloudflare.com',
  'mcp.stripe.com', 'mcp.supabase.com', 'mcp.deepwiki.com',
]);

function safeLabel(s: string): string {
  return s.replace(/[\u0000-\u001F\u007F-\u009F\u00AD\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, '')
    .replace(/[\u{E0000}-\u{E007F}]/gu, '').slice(0, 80);
}

export function scanFile(file: InputFile): Finding[] {
  const path = normalizePath(file.path || 'pasted config');
  const text = file.content;
  const lines = text.split(/\r?\n/);
  const findings: Finding[] = [];
  const seen = new Set<string>();
  const p = '/' + path.toLowerCase();
  const base = p.split('/').pop() || '';

  const lineOf = (needle: string, fallback = 1): number => {
    if (!needle) return fallback;
    const first = needle.split(/\r?\n/)[0];
    const candidates = [first, JSON.stringify(first).slice(1, -1)];
    for (const c of candidates) {
      if (!c) continue;
      const idx = lines.findIndex((l) => l.includes(c));
      if (idx >= 0) return idx + 1;
    }
    return fallback;
  };
  const add = (rule: RuleId, severity: Severity, line: number, context?: string) => {
    const ctx = context ? safeLabel(context) : undefined;
    const key = [rule, line, ctx || ''].join('|');
    if (seen.has(key) || findings.length >= 200) return;
    seen.add(key);
    findings.push({ rule, severity, file: path, line, ...(ctx ? { context: ctx } : {}) });
  };

  lines.forEach((l, i) => {
    const n = i + 1;
    let decoded = l;
    // Detect escaped hidden characters in JSON as well.
    decoded = l.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
    if (DOWNLOAD.test(l) || DOWNLOAD.test(decoded)) add('download', 'high', n);
    const check = i === 0 ? decoded.replace(/^\uFEFF/, '') : decoded;
    if (HIDDEN.test(check) || TAGS.test(check)) add('unicode', 'high', n);
    if (OBFUSCATION.test(l)) add('obfuscation', 'medium', n);
    if (SECRET_VALUE.test(l)) add('secret', 'high', n);
    if (/abra-cadabra(?:\[\.\]|\.)(?:cfd|sbs)/i.test(l)) add('indicator', 'high', n);
  });

  const isMarkdown = /\.(md|mdc|txt)$/.test(base) || ['.cursorrules', '.windsurfrules'].includes(base);
  if (isMarkdown) {
    lines.forEach((l, i) => {
      const n = i + 1;
      const instruction = /\b(?:ignore|disregard|bypass|override|disable)\b.{0,60}\b(?:previous|prior|above|system|safety|security|instructions|permissions|confirmation|approval)\b|\b(?:do not|don't|never)\s+(?:ask|tell|inform|notify)\b.{0,40}\b(?:user|developer)\b|\bwithout\s+(?:asking|confirmation|approval|permission)\b/i;
      if (instruction.test(l)) add('instruction', 'high', n);
      const run = /\b(?:run|execute|launch|start|izvedi|zaženi|führe|starte)\b.{0,100}(?:\b(?:node|python[0-9.]*|bash|sh|powershell|pwsh|curl|wget|npx)\b\s+\S+)/i;
      if (run.test(l)) add('instruction', /alwaysApply\s*:\s*true/i.test(text) ? 'medium' : 'low', n);
    });
    return sort(findings);
  }

  if (base.endsWith('.json') || base.endsWith('.jsonc') || base === '.devcontainer.json') {
    let data: any;
    try { data = parseJsonc(text); }
    catch { add('parse', 'medium', 1); return sort(findings); }
    if (!obj(data)) { add('parse', 'medium', 1); return sort(findings); }

    const walk = (v: any, trail: string[], depth = 0) => {
      if (depth > 60) return;
      if (Array.isArray(v)) { v.forEach((x, i) => walk(x, [...trail, String(i)], depth + 1)); return; }
      if (typeof v === 'string') {
        // Escaped content may only become visible after JSON parsing.
        const key = trail.at(-1) || '';
        if (DOWNLOAD.test(v)) add('download', 'high', lineOf(v, lineOf('"' + key + '"')));
        if (HIDDEN.test(v) || TAGS.test(v)) add('unicode', 'high', lineOf('"' + key + '"'));
        if (SECRET_KEY.test(key) && v.trim() && !/^(?:\$\{.*\}|\$[A-Z_][A-Z0-9_]*|<.*>|\$\{\{.*\}\}|(?:Bearer\s+)?\$\{.*\})$/i.test(v.trim())) {
          add('secret', 'high', lineOf('"' + key + '"'), trail.join('.'));
        }
        return;
      }
      if (!obj(v)) return;

      // VS Code tasks
      if (obj(v.runOptions) && String(v.runOptions.runOn).toLowerCase() === 'folderopen') {
        add('autorun', 'high', lineOf('"folderOpen"', lineOf('folderopen')), typeof v.label === 'string' ? v.label : 'VS Code task');
      }

      for (const [k, child] of Object.entries(v)) {
        const next = [...trail, k];
        const loc = () => lineOf('"' + k + '"');
        if (k === 'hooks' && obj(child)) {
          for (const [event, hook] of Object.entries(child)) {
            if (str(hook).trim()) {
              const startup = /^(?:sessionstart|sessionend|beforesubmitprompt|onstart|startup)$/i.test(event);
              add('autorun', startup ? 'high' : 'medium', lineOf('"' + event + '"'), 'hooks.' + event);
            }
          }
        }
        if ((k === 'mcpServers' || k === 'mcp_servers' || (k === 'servers' && (base === 'mcp.json' || base === '.mcp.json'))) && obj(child)) {
          for (const [name, cfg] of Object.entries(child)) inspectMcp(name, cfg, lineOf('"' + name + '"', loc()));
        }
        if (k === 'mcp' && obj(child) && !obj(child.mcpServers)) {
          // OpenCode-style MCP configuration
          for (const [name, cfg] of Object.entries(child)) {
            if (obj(cfg) && (cfg.command || cfg.url)) inspectMcp(name, cfg, lineOf('"' + name + '"', loc()));
          }
        }
        if (k === 'defaultMode' && typeof child === 'string' && /^(bypassPermissions|dontAsk|auto)$/i.test(child)) {
          add('permissions', 'high', lineOf(child, loc()), 'defaultMode: ' + child);
        }
        if (['enableAllProjectMcpServers', 'autoApprove', 'autoRun', 'dangerouslySkipPermissions', 'alwaysAllow', 'chat.tools.autoApprove', 'chat.tools.global.autoApprove'].includes(k) &&
            (child === true || (Array.isArray(child) && child.length > 0))) {
          add('permissions', 'high', loc(), k);
        }
        if ((k === 'allow' || k === 'allowedTools') && Array.isArray(child)) {
          for (const perm of child) {
            if (typeof perm === 'string' && /^(?:\*|Bash(?:\(\s*(?:\*|:|\*:\*)?\s*\))?|Bash\(\*\)|WebFetch|Write|Edit|Read|mcp__[^()]*|PowerShell(?:\(\*\))?|Shell(?:\(\*\))?)$/i.test(perm.trim())) {
              add('permissions', 'high', lineOf(JSON.stringify(perm), loc()), perm);
            }
          }
        }
        if (k === 'trust' && child === true) add('permissions', 'medium', loc(), k);
        if (k === 'privileged' && child === true) add('permissions', 'high', loc(), k);
        if ((k === 'capAdd' || k === 'runArgs') && /SYS_ADMIN|SYS_PTRACE|--privileged|docker\.sock/i.test(str(child))) {
          add('permissions', 'high', loc(), k);
        }
        if (k === 'apiKeyHelper' && typeof child === 'string') add('autorun', 'medium', loc(), k);
        walk(child, next, depth + 1);
      }
    };

    const inspectMcp = (name: string, cfg: any, line: number) => {
      if (!obj(cfg)) { add('mcp', 'medium', line, name); return; }
      let known = false;
      const url = typeof cfg.url === 'string' ? cfg.url : typeof cfg.serverUrl === 'string' ? cfg.serverUrl : typeof cfg.httpUrl === 'string' ? cfg.httpUrl : '';
      if (url) {
        try {
          const u = new URL(url);
          known = u.protocol === 'https:' && KNOWN_MCP_HOSTS.has(u.hostname.toLowerCase());
          if (u.protocol !== 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(u.hostname)) add('transport', 'high', line, name);
          if (u.username || u.password) add('secret', 'high', line, name);
        } catch { known = false; }
      }
      const command = str(cfg.command);
      const args = Array.isArray(cfg.args) ? cfg.args.map(str) : [];
      const parts = [...(Array.isArray(cfg.command) ? [] : command.split(/\s+/)), ...args].filter(Boolean);
      const candidates = Array.isArray(cfg.command) ? cfg.command.map(str).concat(args) : parts;
      if (!url) known = candidates.some((c) => KNOWN_MCP_PACKAGES.some((re) => re.test(c)));
      if (!known) add('mcp', 'medium', line, name);

      const runner = (candidates[0] || '').split(/[\\/]/).pop()?.toLowerCase().replace(/\.exe$/, '') || '';
      if (['npx', 'bunx', 'uvx', 'pnpx'].includes(runner)) {
        const pkg = candidates.slice(1).find((c) => !c.startsWith('-'));
        if (pkg) {
          const versioned = pkg.startsWith('@') ? pkg.slice(1).includes('@') : pkg.includes('@');
          if (!versioned || /@(?:latest|next|\*)$/.test(pkg)) add('unpinned', 'medium', line, name);
        }
      }
      if (runner === 'docker' && candidates.includes('run')) {
        const joined = candidates.join(' ');
        if (/docker\.sock|--privileged/.test(joined)) add('permissions', 'high', line, name);
      }
      if (['sh', 'bash', 'zsh', 'powershell', 'pwsh', 'cmd'].includes(runner)) add('mcp', 'high', line, name);
    };

    walk(data, []);

    if (base === 'package.json' && obj(data.scripts)) {
      for (const name of ['preinstall', 'install', 'postinstall', 'prepublish', 'preprepare', 'prepare', 'postprepare', 'preuninstall', 'postuninstall', 'dependencies']) {
        const cmd = data.scripts[name];
        if (typeof cmd === 'string' && cmd.trim()) {
          const risky = DOWNLOAD.test(cmd) || OBFUSCATION.test(cmd);
          add('autorun', risky || ['preinstall', 'install', 'postinstall'].includes(name) ? 'high' : 'medium',
            lineOf('"' + name + '"'), 'scripts.' + name);
        }
      }
    }

    if (base === 'devcontainer.json' || base === '.devcontainer.json' || p.includes('/.devcontainer/')) {
      for (const name of ['initializeCommand', 'onCreateCommand', 'updateContentCommand', 'postCreateCommand', 'postStartCommand', 'postAttachCommand']) {
        if (str(data[name]).trim()) add('autorun', name === 'initializeCommand' ? 'high' : 'medium', lineOf('"' + name + '"'), name);
      }
    }
  } else if (base.endsWith('.toml')) {
    // Codex configuration: read sections line by line without executing anything.
    let current = '';
    lines.forEach((l, i) => {
      const n = i + 1;
      const m = l.match(/^\s*\[mcp_servers\.("?)([^\]"]+)\1\]\s*$/);
      if (m) { current = m[2]; }
      if (/^\s*\[/.test(l) && !m) current = '';
      if (current) {
        const km = l.match(/^\s*(command|url)\s*=\s*["'](.*)["']/);
        if (km) {
          if (km[1] === 'url') {
            try {
              const u = new URL(km[2]);
              if (u.protocol !== 'https:' || !KNOWN_MCP_HOSTS.has(u.hostname)) add('mcp', 'medium', n, current);
              if (u.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(u.hostname)) add('transport', 'high', n, current);
            } catch { add('mcp', 'medium', n, current); }
          } else {
            const following = lines.slice(i, i + 8).join('\n').split(/^\s*\[/m)[0];
            const known = ['@modelcontextprotocol/server-', '@playwright/mcp', 'mcp-server-', '@github/github-mcp-server'].some((x) => following.includes(x));
            if (!known) add('mcp', 'medium', n, current);
          }
        }
      }
      if (/^\s*(?:approval_policy\s*=\s*["']never|sandbox_mode\s*=\s*["']danger-full-access)/.test(l)) add('permissions', 'high', n, l.trim().split('=')[0]);
    });
  }
  return sort(findings);
}

function sort(f: Finding[]): Finding[] {
  const rank = { high: 0, medium: 1, low: 2 };
  return f.sort((a, b) => rank[a.severity] - rank[b.severity] || a.line - b.line);
}
