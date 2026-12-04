# Security

ORRERY is a static, browser-local application. It has no server API, authentication, credentials, uploads, payment processing, or remote user content. Its only persisted data is an allowlisted array of planet identifiers in localStorage. That storage is not a secure place for secrets and must remain limited to non-sensitive preferences.

## Boundaries

- The catalog is trusted, versioned source data. Changes require review and a new build.
- Search text is used only for string matching and rendered through React escaping. The app does not use `dangerouslySetInnerHTML`, `eval`, or string-based code execution.
- Stored collection data is untrusted. Parsing handles malformed JSON, rejects oversized values and unexpected structures, filters unknown identifiers, and removes duplicates.
- Storage failures degrade to an in-memory collection. No user data is sent to a service.
- Outbound reference links use HTTPS and `rel="noreferrer"`.
- Runtime fonts and assets are same-origin. The comparison chunk is loaded from the app's own origin.

## Response headers

`npm run build` hashes the exact inline Next.js bootstrap scripts in the exported HTML and emits the corresponding script allowlist. Arbitrary inline scripts, script evaluation, embedded objects, cross-origin connections, form submission, and framing are disallowed by that policy. Styles allow inline values because the visualization uses dynamic transform and material properties. Camera, microphone, location, and payment permissions are disabled.

The generated policy is configured in `out/_headers` and `vercel.json`. Header enforcement is a property of the deployed host; merely including these files is not proof they are active. After deployment, verify the actual document response contains Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options, and Strict-Transport-Security. Verify the app still hydrates and dynamic imports load without CSP violations.

Serve production over HTTPS. Immutable caching applies only to fingerprinted `/_next/static/` assets. Do not cache document HTML indefinitely, and deploy new HTML and its matching assets atomically. Rebuild before each deployment so script hashes match the shipped document. Authentication wrappers or host-injected scripts may require a reviewed policy adjustment.

## Dependencies and maintenance

Use `npm ci` and the committed lockfile. CI audits production dependencies at the high-severity threshold. Review automated dependency updates rather than accepting breaking updates without checks. A passing audit is a point-in-time dependency check, not a guarantee against vulnerabilities.

The generated security configuration is intended for this static app. Adding live data, user accounts, or a backend changes its threat model and requires server-side validation, authorization, rate limiting, appropriate secret storage, and a revised CSP.

Report suspected vulnerabilities privately to the repository owner. Do not include credentials or personal information in public issues.
