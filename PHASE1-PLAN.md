# Phase 1 — Entrypoint alignment plan

## The problem

Production runs `server/handler-cloudflare.mjs` (Cloudflare Pages), while `vercel.json`/`api/gateway.js` → `server/handler.mjs` (Vercel) is the documented cutover target per AGENTS.md (`deploy-vercel` uploads `Web/`). They are **divergent forks** with incompatible auth:

| Concern | `handler.mjs` (Node/Vercel — cutover target) | `handler-cloudflare.mjs` (Cloudflare = current production) |
|---|---|---|
| `di_session` cookie | Raw opaque token, SHA-256 hashed vs `portal_sessions` | Supabase JWT, verified via `verifyUser()` → `auth.getUser()` |
| Login | Verify `passwordHash`, mint session token | Supabase `signInWithPassword`, JWT in cookie |
| Admin gate | `portal_sessions` → `clientId` → role === "admin" | Supabase JWT → `user.id` → client role === "admin" |
| Data layer | `sbFetch` (store.mjs) with JSONL fallback | `cfSbFetch` / `supabaseAdmin` — Supabase only |
| Security headers | Permissive CSP (Tailwind, GTM, analytics) | `default-src 'none'` on API responses |

Consequence: a session minted on one fork won't validate on the other. MFA, audit trails, and granular permissions (Phase 3) cannot be implemented once — they'd need to work in both, or the forks must be unified.

## Recommended decision

**Make the Vercel fork canonical** (`handler.mjs`), since AGENTS.md designates Vercel as the production target (`deploy-vercel` → `Web/`). Align it to production behavior, then cut over.

- Vercel is the documented production target; Cloudflare Pages is the current live host until DNS cutover.
- `handler.mjs` uses `node:fs` in `serveStatic` — only called in local dev; on Vercel static files are served directly, so no production impact.
- The Cloudflare fork already uses Supabase exclusively; the Vercel fork's `sbFetch` supports both Supabase and JSONL fallback.

## Alignment work

1. **Unify auth on Supabase JWT** (`di_session` = JWT everywhere). Node fork (`portal.mjs`) adopts `verifyUser()`/`getAccessToken()` pattern from `portal-cloudflare.mjs`.
2. **Unify data layer**: `sbFetch` in `store.mjs` already handles Supabase; keep the JSONL fallback for local dev only, but ensure every code path that touches production data goes through Supabase.
3. **Align security headers**: `SECURITY_HEADERS` in `handler.mjs` already mirrors `vercel.json`; make it match `public/_headers` too (Cloudflare).
4. **Single source of truth for shared modules**: `payments.mjs`, `ask-duta.mjs`, `health.mjs`, `calculator.mjs`, `compliance.mjs`, `catalog.mjs` are already shared — keep it that way; no new `-cloudflare.mjs` copies.
5. **Tests walk both entrypoints**: `server/schema.test.mjs` already walks both `handler.mjs` and `handler-cloudflare.mjs` — extend any new auth/audit/MFA tests to both.

## After alignment

- Phase 3 (MFA, audit trails, granular permissions) can be implemented once and reach production on both entrypoints.
- Vercel cutover (custom domains, DNS, CI to `vercel --prod`) becomes safe.
