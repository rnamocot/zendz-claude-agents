---
name: database-design
description: Database schema, query and migration standards for PostgreSQL/MySQL/SQLite with Drizzle, Prisma, Eloquent or SQLAlchemy. Use when designing tables, writing migrations, adding queries, fixing slow queries or planning data for a feature.
---

# Database Design

## Schema
- Every table: `id` (uuid v7 / cuid2), `created_at`, `updated_at` (UTC `timestamptz`). Add `deleted_at` only when soft delete is truly needed.
- `snake_case` table and column names, plural tables.
- Foreign keys with explicit `ON DELETE` behavior. `NOT NULL` by default; nullable only with a reason.
- Enums as text + check constraint or native enum. Money as integer cents + currency code. Never floats for money.
- Unique constraints for business rules (for example `unique(org_id, slug)`), not just app checks.
- Multi-tenant apps: `org_id` on every tenant table, every query scoped by it (or Postgres RLS).

## Indexes
- Index every foreign key and every column used in `WHERE`, `ORDER BY` or joins on hot paths.
- Composite index order: equality columns first, then range/sort.
- Check with `EXPLAIN ANALYZE` before and after for slow queries.

## Queries
- No N+1: use joins, `include`/`with`, or batched `IN` queries.
- Select only needed columns on list views. Always paginate (cursor based for large tables).
- Transactions for multi-step writes. Keep them short; no network calls inside.
- Parameterized queries only.

## Migrations
- Generated and committed (`drizzle-kit generate`, `prisma migrate dev`, `php artisan make:migration`).
- Backward compatible deploys: add column nullable, backfill, then add constraint; never rename/drop in the same deploy as the code change.
- Never edit an applied migration. Seed scripts for local dev data.

## Operations
- Connection pooling for serverless (Neon pooler, PgBouncer, Prisma Accelerate).
- Automated daily backups + tested restore. Point-in-time recovery for production.
- Separate DB users for app (least privilege) and migrations.
