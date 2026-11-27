# Elite — Database Schema (Phase 2 — PostgreSQL)

## Overview

Phase 2 replaces mock JSON with a PostgreSQL database. PostGIS is used for geo-spatial queries. The schema is designed for data integrity, auditability, and spatial indexing.

---

## Tables

### `assets`

Stores every government asset with a unique code, geo-tag, and lifecycle status.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | uuid | PRIMARY KEY, DEFAULT gen_random_uuid() | Internal ID |
| asset_code | text | UNIQUE, NOT NULL | e.g. AST-2026-001 |
| name | text | NOT NULL | Asset name |
| type | text | NOT NULL | Building / Equipment / Infrastructure / Kiosk |
| location | text | NOT NULL | Human-readable address |
| geo_tag | geography(Point, 4326) | NULL | PostGIS coordinates (lat, lng) |
| condition | text | NOT NULL, DEFAULT 'Good' | Good / Fair / Poor / Non-Functional |
| purchase_date | date | NULL | Date of procurement |
| purchase_cost | numeric(14,2) | NULL | Cost in local currency |
| status | text | NOT NULL, DEFAULT 'Active' | Active / Needs Repair / Disposed |
| department | text | NULL | Owning department (Phase 4) |
| created_at | timestamptz | DEFAULT now() | Auto |
| updated_at | timestamptz | DEFAULT now() | Updated by trigger |

**Indexes:**
- `idx_assets_asset_code` on `asset_code`
- `idx_assets_type` on `type`
- `idx_assets_condition` on `condition`
- `idx_assets_geo` GIST on `geo_tag`

---

### `maintenance`

Stores scheduled and completed maintenance tasks.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | uuid | PRIMARY KEY | Internal ID |
| asset_id | uuid | FOREIGN KEY → assets(id) ON DELETE CASCADE | Linked asset |
| type | text | NOT NULL | Routine / Repair / Inspection |
| priority | text | NOT NULL, DEFAULT 'Medium' | Low / Medium / High |
| scheduled_date | date | NOT NULL | When it should happen |
| completed_date | date | NULL | When it actually happened |
| status | text | NOT NULL, DEFAULT 'Scheduled' | Scheduled / Pending / Overdue / Completed |
| estimated_cost | numeric(12,2) | NULL | Budgeted cost |
| actual_cost | numeric(12,2) | NULL | Final cost |
| notes | text | NULL | Free-text notes |
| created_at | timestamptz | DEFAULT now() | Auto |

**Indexes:**
- `idx_maintenance_asset` on `asset_id`
- `idx_maintenance_status` on `status`
- `idx_maintenance_due` on `scheduled_date` WHERE `status IN ('Scheduled','Pending','Overdue')`

---

### `audit_log`

Append-only log of every change to assets and maintenance. No UPDATE or DELETE allowed.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | bigserial | PRIMARY KEY | Auto-increment |
| table_name | text | NOT NULL | 'assets' or 'maintenance' |
| record_id | uuid | NOT NULL | Row that changed |
| action | text | NOT NULL | INSERT / UPDATE / DELETE |
| changed_by | text | NOT NULL | User email or system |
| changed_at | timestamptz | DEFAULT now() | When |
| old_value | jsonb | NULL | Previous row (for UPDATE/DELETE) |
| new_value | jsonb | NULL | New row (for INSERT/UPDATE) |

**Indexes:**
- `idx_audit_record` on `(table_name, record_id)`
- `idx_audit_changed_at` on `changed_at`

**Rules:**
- No UPDATE or DELETE grants on this table.
- Trigger functions populate it automatically on asset/maintenance changes.

---

## Relationships
assets (1) ──── (many) maintenance
assets (1) ──── (many) audit_log (via record_id)
maintenance (1) ──── (many) audit_log (via record_id)

- `maintenance.asset_id → assets.id` — One asset has many maintenance tasks.
- `audit_log` references any table via `(table_name, record_id)`.

---

## Triggers

### `set_updated_at`

```sql
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_assets_updated_at
BEFORE UPDATE ON assets
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

log_audit
CREATE OR REPLACE FUNCTION log_audit()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO audit_log (table_name, record_id, action, changed_by, old_value, new_value)
  VALUES (
    TG_TABLE_NAME,
    COALESCE(NEW.id, OLD.id),
    TG_OP,
    current_setting('app.current_user', true),
    CASE WHEN TG_OP IN ('UPDATE','DELETE') THEN to_jsonb(OLD) END,
    CASE WHEN TG_OP IN ('INSERT','UPDATE') THEN to_jsonb(NEW) END
  );
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_assets_audit
AFTER INSERT OR UPDATE OR DELETE ON assets
FOR EACH ROW EXECUTE FUNCTION log_audit();

CREATE TRIGGER trg_maintenance_audit
AFTER INSERT OR UPDATE OR DELETE ON maintenance
FOR EACH ROW EXECUTE FUNCTION log_audit();

Sample Queries
Assets with overdue maintenance
SELECT a.asset_code, a.name, m.scheduled_date, m.priority
FROM assets a
JOIN maintenance m ON m.asset_id = a.id
WHERE m.status IN ('Scheduled','Pending','Overdue')
  AND m.scheduled_date < CURRENT_DATE
ORDER BY m.scheduled_date ASC;



Assets near a coordinate (within 5 km)
SELECT asset_code, name, ST_Distance(geo_tag, ST_MakePoint(72.8777, 19.0760)::geography) AS distance_m
FROM assets
WHERE ST_DWithin(geo_tag, ST_MakePoint(72.8777, 19.0760)::geography, 5000)
ORDER BY distance_m ASC;


Condition breakdown
SELECT condition, COUNT(*) AS total
FROM assets
GROUP BY condition
ORDER BY total DESC;

Migration Strategy (Phase 1 → Phase 2)
Create the schema above in PostgreSQL.

Write a one-time script to insert src/data/assets.json into assets.

Write a one-time script to insert src/data/maintenance.json into maintenance.

Replace frontend JSON imports with API calls (/api/assets, /api/maintenance).

Verify totals match between JSON and database.
