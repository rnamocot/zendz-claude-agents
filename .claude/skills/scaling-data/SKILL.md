---
name: scaling-data
description: Scaling the data layer for large apps: connection pooling, read replicas, partitioning, zero-downtime migrations on large tables, batch backfills, full-text search engines, analytics/OLAP separation, object storage and data archiving. Use when tables grow past millions of rows, the database is the bottleneck, migrations are risky, or search and reporting get slow.
---

# Scaling the Data Layer

Follow `database-design` first. This skill is for when the data or traffic is large.

## Diagnose before scaling
- `pg_stat_statements` top queries by total time, `EXPLAIN (ANALYZE, BUFFERS)`, missing index and sequential scan checks, lock waits, connection count, cache hit ratio (aim > 99%).
- Fix queries and indexes before adding hardware or replicas.

## Connections
- Pooling with PgBouncer (transaction mode) or provider pooler. Budget: `max_connections` split across web, workers, migrations, admin.
- Serverless functions always go through a pooler or HTTP driver.

## Read replicas
- Route heavy reads (reports, lists, search fallbacks) to replicas; writes and read-your-own-writes to primary.
- Handle replication lag: after a write, read from primary for that user for a few seconds, or use a version check.

## Large tables
- **Partitioning** (Postgres declarative) by time for events/logs/audit (monthly), or by tenant hash for huge multi-tenant tables. Drop old partitions instead of `DELETE`.
- **Archiving**: move cold data to cheaper storage (archive tables, Parquet in object storage).
- **Sharding** only as a last resort (Citus, Vitess, PlanetScale, or tenant-per-database routing).

## Zero-downtime migrations
- Expand, migrate, contract: add new column/table (nullable), dual-write, backfill in batches, switch reads, remove old column in a later deploy.
- `CREATE INDEX CONCURRENTLY`; add constraints as `NOT VALID` then `VALIDATE CONSTRAINT`.
- Set `lock_timeout` and `statement_timeout` for migrations; never hold long locks on hot tables.
- Backfills: batches of 1,000 to 10,000 rows by primary key cursor, throttled, resumable, run as a background job, with progress logging.
- Tools: `pgroll`, `squawk` (migration linter), `gh-ost`/`pt-online-schema-change` for MySQL.

## Search
- Postgres full-text (`tsvector` + GIN) or `pg_trgm` up to moderate scale.
- Dedicated engine when you need typo tolerance, facets, ranking or large volume: Meilisearch, Typesense, OpenSearch/Elasticsearch, Algolia.
- Sync via outbox events or CDC; index includes tenant ID and permission filters; reindex job with alias swap for zero downtime.

## Analytics and reporting
- Do not run heavy reports on the primary OLTP DB. Use a replica, materialized views refreshed on schedule, or an OLAP store (ClickHouse, BigQuery, DuckDB/MotherDuck, Tinybird).
- Events pipeline: app -> queue -> warehouse. Keep event schemas versioned.

## Files and blobs
Never store files in the DB. Object storage (S3, R2, GCS) with tenant-prefixed keys, lifecycle rules (to cold storage, expiry), served via CDN with signed URLs for private files.

## Backups and DR
Point-in-time recovery, daily snapshots, cross-region copy, documented RPO/RTO, restore drill every quarter.
