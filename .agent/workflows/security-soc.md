---
description: Audit security posture and SOC II compliance for any project before deployment. Includes base TOS template.
---

# Security & SOC II Compliance Workflow

Run this workflow when:
- Starting a new project that will go to production
- Before deploying major changes
- During periodic security reviews
- Onboarding a project to SOC II compliance

---

## Phase 1: Security Audit Checklist

Audit the project against each control. Mark as ✅ (done), ⚠️ (partial), or ❌ (missing).

### 1.1 Transport & Headers

| Control | What to Check | How to Implement |
|---------|--------------|------------------|
| **HTTPS Only** | All traffic forced to HTTPS | Hosting provider config (Vercel/Cloudflare auto-handles) |
| **HSTS** | `Strict-Transport-Security` header present | `next.config.ts` headers, or middleware |
| **CSP** | `Content-Security-Policy` header restricts sources | `next.config.ts` headers — whitelist only needed origins |
| **X-Frame-Options** | Prevent clickjacking | `DENY` or `SAMEORIGIN` in response headers |
| **X-Content-Type-Options** | Prevent MIME sniffing | `nosniff` in response headers |

### 1.2 Authentication & Sessions

| Control | What to Check | How to Implement |
|---------|--------------|------------------|
| **Auth provider** | Using a managed provider (Firebase, Auth0, Clerk, etc.) | Never roll your own auth |
| **Session expiry** | Idle timeout ≤ 24 hours | Cookie `maxAge` or session config |
| **Hard session max** | Absolute session lifetime ≤ 14 days | JWT expiry or server-side session check |
| **Sliding window** | Session refreshes on activity | Reset cookie/token on each authenticated request |
| **Secure cookies** | `httpOnly`, `secure`, `sameSite` flags set | Session cookie configuration |
| **Domain restriction** | Login limited to authorized email domains | Auth provider config or server-side check |
| **New user flow** | New users default to a restricted role (e.g., `pending`) | Role assignment on first login |

### 1.3 CSRF Protection

| Control | What to Check | How to Implement |
|---------|--------------|------------------|
| **Origin validation** | Mutating requests (POST/PUT/DELETE/PATCH) validate `Origin` or `Referer` header | Middleware — reject if origin ≠ app domain |
| **SameSite cookies** | Session cookie has `SameSite=Lax` or `Strict` | Cookie configuration |

### 1.4 Rate Limiting

| Control | What to Check | How to Implement |
|---------|--------------|------------------|
| **Auth routes** | Login/session endpoints rate-limited (≤ 10 req/min per IP) | Middleware with in-memory or Redis counter |
| **API routes** | General API rate-limited (≤ 60 req/min per IP) | Middleware |
| **429 response** | Returns proper `429 Too Many Requests` with `Retry-After` | Rate limiter response handler |

### 1.5 Input Validation

| Control | What to Check | How to Implement |
|---------|--------------|------------------|
| **Schema validation** | All mutating API routes validate request bodies | Zod schemas + `validateBody()` helper |
| **Parameterized queries** | No raw string interpolation in SQL | Use ORM or tagged template literals (`prisma.$queryRaw`) |
| **File upload limits** | Upload size restricted, file types validated | Middleware or API route config |

### 1.6 Error Handling & Information Leakage

| Control | What to Check | How to Implement |
|---------|--------------|------------------|
| **Generic errors in prod** | Error responses don't leak `error.message` or stack traces | `safeError()` helper — generic message in prod, details in dev |
| **No secrets in client** | API keys, connection strings never in client bundles | `NEXT_PUBLIC_` only for non-sensitive values |
| **Console cleanup** | No sensitive data logged to browser console in prod | Conditional logging |

### 1.7 Audit Trail & Non-Repudiation

| Control | What to Check | How to Implement |
|---------|--------------|------------------|
| **Audit logging** | All state-changing operations logged | `writeAuditLog()` or equivalent on every mutating route |
| **Identity fields** | Logs include `userEmail`, `ipAddress`, `userAgent` | Extract from request in audit helper |
| **Login tracking** | Auth attempts (success/fail) logged | Auth route logging |
| **Admin actions** | Role changes, user management logged | Admin route audit calls |

### 1.8 Terms of Service

| Control | What to Check | How to Implement |
|---------|--------------|------------------|
| **TOS acceptance** | Users must accept TOS before using the app | TOS acceptance flow with DB tracking |
| **Versioned TOS** | TOS version tracked; bumping forces re-acceptance | `TosContent` table with auto-versioning (editable via admin GUI) |
| **Editable TOS** | Admins can edit TOS text without code changes | Admin settings → TOS editor with preview + publish |
| **TOS audit** | Acceptance logged with timestamp and user identity | Audit log entry on acceptance |
| **Admin management** | Admins can view acceptances, reset users, publish new versions | Admin settings page with editor + acceptance table |

### 1.9 Access Control

| Control | What to Check | How to Implement |
|---------|--------------|------------------|
| **Role-based access** | Admin routes protected by role check | `requireAdmin()` or equivalent middleware |
| **Least privilege** | New users get minimum permissions | Default to `viewer` or `pending` role |
| **Super admin protection** | Super admin accounts can't be modified by regular admins | Server-side check in admin routes |
| **UI gating** | Admin-only UI hidden from non-admin users | Conditional rendering based on role |

---

## Phase 2: Generate Gap Report

After auditing, create a gap report documenting:

```markdown
# Security Gap Analysis — [Project Name]
Date: [YYYY-MM-DD]

## Summary
- ✅ X controls passing
- ⚠️ X controls partial
- ❌ X controls missing

## High Priority (must fix before deploy)
1. [Control] — [current state] → [needed action]

## Medium Priority (fix within 30 days)
1. [Control] — [current state] → [needed action]

## Low Priority / Backlog
1. [Control] — [current state] → [needed action]
```

Priority classification:
- **High**: Auth, session, CSRF, error leakage, SQL injection risk
- **Medium**: Rate limiting, audit logging, input validation, TOS
- **Low**: Documentation, dependency scanning, headers fine-tuning

---

## Phase 3: Implement Fixes

For each gap, implement in this order:
1. Transport & headers (quick config changes)
2. Auth & session hardening
3. CSRF protection
4. Error sanitization
5. Input validation (Zod schemas)
6. Audit trail enrichment
7. Rate limiting
8. TOS acceptance flow
9. Access control review

---

## Phase 4: Backlog Items (Post-Deploy)

These are nice-to-have for SOC II but not blockers:
- [ ] **Dependabot / npm audit** — automated dependency scanning in CI
- [ ] **Data classification** — document PII/confidential fields
- [ ] **Backup documentation** — document PITR, RTO/RPO targets
- [ ] **Penetration testing** — external engagement
- [ ] **Incident response plan** — written policy and runbook

---

## Reusable Code Patterns

These files from the Quoting KPI project can be adapted for any Next.js project:

### Audit Helper (`src/lib/audit.ts`)
```typescript
// writeAuditLog(opts) — auto-extracts email, IP, user-agent from request
// safeError(error, fallback) — generic message in prod, detail in dev
// getClientIp(req) / getUserAgent(req) — header extraction
```

### Validation Helper (`src/lib/validations.ts`)
```typescript
// validateBody(schema, body) — returns { success, data } or { success: false, error }
// Define Zod schemas for every mutating route
```

### Rate Limiter (`src/lib/rateLimit.ts`)
```typescript
// rateLimit(key, limit, windowMs) — in-memory sliding window
// Returns { success: boolean, remaining: number }
```

### Middleware (`src/middleware.ts`)
```typescript
// 1. Skip static assets
// 2. Rate limit auth routes (10/min) and API routes (30/min)
// 3. CSRF check — validate Origin/Referer on POST/PUT/DELETE/PATCH
// 4. Continue to route handler
```

### TOS Config Helper (`src/lib/tosConfig.ts`)
```typescript
// getActiveTosVersion() — reads active version from TosContent table (1-min cache)
// getActiveTosContent() — returns { version, content } for /terms page
// invalidateTosCache() — call after publishing new version
```

---

## Base TOS Template

Use this as the starting point for any internal business application. Edit the bracketed sections for your app.

```
Terms & Conditions of Use

By accessing and using [APP NAME] ("the Application"), you agree to be bound by these Terms & Conditions. If you do not agree, you must not use this Application.

1. PURPOSE
This Application is an internal business tool provided by your organization for [PURPOSE DESCRIPTION — e.g., "managing product launch readiness, onboarding workflows, and cross-functional coordination"].

2. AUTHORIZED USE
Access is restricted to authorized employees and contractors. You must use the Application only for legitimate business purposes and in compliance with your organization's policies.

3. ACCOUNT SECURITY
You are responsible for maintaining the confidentiality of your login credentials. You must not share your account or allow unauthorized access. Multi-factor authentication (MFA) may be required by your administrator.

4. DATA HANDLING
All data entered into the Application is owned by your organization. You must not export, share, or distribute confidential product information outside of authorized channels. You agree to follow your organization's data classification and handling guidelines.

5. ACCEPTABLE USE
You agree NOT to:
- Use the Application for personal, non-business purposes
- Attempt to access data or features beyond your authorization level
- Circumvent security controls or authentication mechanisms
- Upload malicious files, scripts, or content
- Share screenshots or exports of the Application with unauthorized parties

6. MONITORING & AUDIT
Your use of this Application may be monitored and logged for security, compliance, and operational purposes. Activity logs may include your identity, IP address, timestamps, and actions taken. These logs may be reviewed during security audits.

7. AVAILABILITY
The Application is provided on an "as-is" basis. While we strive for high uptime, we do not guarantee uninterrupted service. Scheduled maintenance will be communicated in advance when possible.

8. MODIFICATIONS
These Terms may be updated at any time. Continued use of the Application after changes constitutes acceptance of the new Terms. You will be prompted to re-accept if the Terms are materially updated.

9. TERMINATION
Your access may be suspended or terminated at any time by your administrator without prior notice. Upon termination, your ability to access the Application and its data will cease immediately.

10. CONTACT
For questions about these Terms, contact your system administrator or IT department.
```

### TOS Implementation Checklist
1. Create `TosAcceptance` table (userEmail, tosVersion, acceptedAt, ipAddress)
2. Create `TosContent` table (version, content, createdBy, createdAt, isActive)
3. Create `/api/auth/tos` endpoint (GET: check status + return content, POST: record acceptance)
4. Create `src/lib/tosConfig.ts` helper (getActiveTosVersion, getActiveTosContent, invalidateTosCache)
5. Create `/terms` page that dynamically renders content from API
6. Add redirect logic in AuthProvider — check TOS before granting access
7. Create `/api/admin/tos-config` (GET: active + history, PUT: publish new version with auto-increment)
8. Add admin TOS editor in settings (edit, preview, publish, version history)
9. Seed `TosContent` with base TOS template as v1.0
