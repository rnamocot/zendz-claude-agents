---
name: authz-multitenancy
description: Authorization, roles and permissions, multi-tenant data isolation, audit logs and enterprise SSO/SCIM. Use when building B2B or team-based apps, adding roles, invites, organizations/workspaces, admin panels, permission checks, audit trails or enterprise login.
---

# Authorization and Multi-Tenancy

Authentication says who you are. Authorization decides what you can do. Most data leaks in SaaS are missing authorization checks, not broken logins.

## Tenancy model
- **Default: shared database, `org_id` on every tenant-owned table**, composite indexes starting with `org_id`.
- Enforce isolation in one place: a tenant-scoped query helper or repository that always adds `org_id`, plus **Postgres Row Level Security** as a safety net for high-risk data.
- Separate schema or database per tenant only for strict compliance or very large enterprise tenants.
- Tenant comes from the authenticated session/membership, never from a client-supplied ID alone.
- Cache keys, file storage paths, search indexes and job payloads all include the tenant.

## Roles and permissions
- Model permissions as actions (`project:read`, `project:update`, `billing:manage`, `member:invite`). Roles are named bundles of permissions (`owner`, `admin`, `member`, `viewer`).
- Check permissions, not role names, in code: `can(user, 'project:update', project)`.
- Central policy module (CASL, Oso, Permit.io, or a typed `policies.ts`). One function per resource that handles ownership and role.
- Check on the **server** for every read and write. UI hiding is only for convenience.
- Return 404 (not 403) for resources in other tenants so IDs cannot be probed.
- Resource-level sharing (guests, per-project roles) only when needed; then use relationship-based checks (OpenFGA/SpiceDB at large scale).

## Membership flows
Invites with expiring single-use tokens, email verification, owner transfer, last-owner protection, removing a member revokes sessions and API keys tied to that org.

## Audit logs
- Append-only `audit_events`: `id, org_id, actor_id, actor_type, action, target_type, target_id, metadata (no secrets), ip, user_agent, created_at`.
- Log: sign-ins, role changes, invites, permission changes, data exports, deletes, billing changes, API key creation, settings changes.
- Visible to org admins with filters and export. Retention per plan.

## API keys and service accounts
Scoped to org + permissions, shown once, stored hashed, prefix for identification (`sk_live_abc...`), last-used timestamp, rotation and revocation.

## Enterprise
- SSO via SAML/OIDC (WorkOS, Auth0, Clerk, BoxyHQ), domain verification, enforce SSO per org.
- SCIM for user provisioning/deprovisioning.
- Session policies: timeout, MFA enforcement, IP allow-lists.

## Tests
For every resource: user from another org gets 404, viewer cannot write, removed member loses access immediately.
