# Elite — Row-Level Security (RLS) Policies

## Overview

Phase 2 uses PostgreSQL Row-Level Security to enforce access control at the database layer. Every table has RLS enabled. No row is visible or modifiable unless a policy explicitly allows it.

## Roles

| Role | Description | Access Level |
|------|-------------|--------------|
| `admin` | Department admin | Full access to all assets and maintenance |
| `field_worker` | On-ground staff | Read-only access to assets; can update maintenance status |
| `auditor` | Read-only auditor | Read-only access to all tables including audit_log |

Roles are derived from the JWT claim `role` set by the authentication layer.

---

## Enable RLS

```sql
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;

Policies — assets
Admin: full access
sql
CREATE POLICY "assets_admin_all" ON assets
  FOR ALL
  TO authenticated
  USING (auth.jwt() ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() ->> 'role' = 'admin');
Field worker: read-only
sql
CREATE POLICY "assets_field_read" ON assets
  FOR SELECT
  TO authenticated
  USING (auth.jwt() ->> 'role' IN ('admin', 'field_worker', 'auditor'));
Auditor: read-only
sql
CREATE POLICY "assets_auditor_read" ON assets
  FOR SELECT
  TO authenticated
  USING (auth.jwt() ->> 'role' = 'auditor');
Policies — maintenance
Admin: full access
sql
CREATE POLICY "maintenance_admin_all" ON maintenance
  FOR ALL
  TO authenticated
  USING (auth.jwt() ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() ->> 'role' = 'admin');
Field worker: read + update status
sql
CREATE POLICY "maintenance_field_read" ON maintenance
  FOR SELECT
  TO authenticated
  USING (auth.jwt() ->> 'role' IN ('admin', 'field_worker', 'auditor'));

CREATE POLICY "maintenance_field_update" ON maintenance
  FOR UPDATE
  TO authenticated
  USING (auth.jwt() ->> 'role' = 'field_worker')
  WITH CHECK (
    auth.jwt() ->> 'role' = 'field_worker'
    AND status IN ('Pending', 'Completed')
  );
Field workers can only move a task to Pending or Completed. They cannot change estimated_cost or priority. Enforce this with a column-level trigger if needed.

Auditor: read-only
sql
CREATE POLICY "maintenance_auditor_read" ON maintenance
  FOR SELECT
  TO authenticated
  USING (auth.jwt() ->> 'role' = 'auditor');
Policies — audit_log
Admin and auditor: read-only
sql
CREATE POLICY "audit_read" ON audit_log
  FOR SELECT
  TO authenticated
  USING (auth.jwt() ->> 'role' IN ('admin', 'auditor'));
No INSERT, UPDATE, DELETE from any role
sql
-- Explicitly deny all write operations from the API role.
-- Only trigger functions (SECURITY DEFINER) can insert.
REVOKE INSERT, UPDATE, DELETE ON audit_log FROM authenticated;
The log_audit() trigger runs as SECURITY DEFINER, so it can insert even when the calling role cannot. This makes the audit log truly append-only.

Bypass for Migrations
Migrations run as the database owner (postgres), which bypasses RLS by default. No extra policy is needed.

sql
-- Verify RLS is active for a non-owner role
SET ROLE authenticated;
SELECT * FROM assets;  -- Returns only rows allowed by policy
RESET ROLE;
Testing Policies
Test 1: Field worker sees assets but cannot delete
sql
SET ROLE authenticated;
SET request.jwt.claims = '{"role":"field_worker","sub":"user-1"}';

SELECT count(*) FROM assets;         -- Should return rows
DELETE FROM assets WHERE id = '...'; -- Should fail
Test 2: Auditor cannot see maintenance write
sql
SET request.jwt.claims = '{"role":"auditor","sub":"user-2"}';

UPDATE maintenance SET status = 'Completed' WHERE id = '...'; -- Should fail
Test 3: Audit log is append-only
sql
SET request.jwt.claims = '{"role":"admin","sub":"admin-1"}';

DELETE FROM audit_log WHERE id = 1;  -- Should fail (no grant)
Policy Summary
Table	Admin	Field Worker	Auditor
assets	SELECT, INSERT, UPDATE, DELETE	SELECT	SELECT
maintenance	SELECT, INSERT, UPDATE, DELETE	SELECT, UPDATE (status only)	SELECT
audit_log	SELECT	—	SELECT
Notes
auth.jwt() is a Supabase-style helper. On plain PostgreSQL, replace it with current_setting('request.jwt.claims', true)::jsonb ->> 'role'.

Always test policies with SET ROLE before deploying.

Keep SECURITY DEFINER functions minimal and audited.
