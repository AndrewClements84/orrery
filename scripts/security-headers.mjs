import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// A static export cannot issue per-request nonces. Hash Next's inline bootstrap
// scripts after every build; never permit arbitrary inline script execution.
function htmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = join(directory, entry.name);
    return entry.isDirectory()
      ? htmlFiles(file)
      : file.endsWith('.html')
        ? [file]
        : [];
  });
}
const hashes = new Set();
for (const file of htmlFiles('out')) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
  )) {
    if (/\bsrc\s*=/i.test(match[1]) || !match[2].trim()) continue;
    hashes.add(
      `'sha256-${createHash('sha256').update(match[2]).digest('base64')}'`,
    );
  }
}
const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].join(' ')}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');
const headers = {
  'Content-Security-Policy': csp,
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
};
writeFileSync(
  'out/_headers',
  `/*\n${Object.entries(headers)
    .map(([key, value]) => `  ${key}: ${value}`)
    .join(
      '\n',
    )}\n\n/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable\n`,
);
// Vercel reads its project configuration, while Cloudflare Pages / Netlify read
// the exported _headers. Other hosts must apply this policy explicitly.
writeFileSync(
  'vercel.json',
  JSON.stringify(
    {
      headers: [
        {
          source: '/(.*)',
          headers: Object.entries(headers).map(([key, value]) => ({
            key,
            value,
          })),
        },
      ],
    },
    null,
    2,
  ) + '\n',
);
console.log(
  `Generated static security headers for ${hashes.size} inline bootstrap scripts.`,
);
