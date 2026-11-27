# Elite — API Design (Phase 2 — Rust/Go)

## Overview

Phase 2 exposes a REST API built with either Rust (Axum) or Go (Fiber). The API replaces mock JSON. All endpoints return JSON and require a JWT in the `Authorization` header.

**Base URL:** `/api`

**Auth header:**
Authorization: Bearer <jwt>

## Assets

| Method | Endpoint | Description | Roles |
|--------|----------|-------------|-------|
| GET | `/api/assets` | List assets (paginated) | admin, field_worker, auditor |
| GET | `/api/assets/:id` | Get one asset | admin, field_worker, auditor |
| POST | `/api/assets` | Create asset | admin |
| PATCH | `/api/assets/:id` | Update asset | admin |
| DELETE | `/api/assets/:id` | Soft delete asset | admin |

### GET `/api/assets`

**Query params:**

| Param | Type | Default | Notes |
|-------|------|---------|-------|
| page | int | 1 | Page number |
| limit | int | 20 | Max 100 |
| q | string | — | Search by name or asset_code |
| type | string | — | Filter by type |
| condition | string | — | Filter by condition |
| status | string | — | Filter by status |
| sort | string | name | name, purchase_date, condition |
| order | string | asc | asc, desc |

**Response `200`:**
```json
{
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "assetCode": "AST-2026-001",
      "name": "Gordon Plaza Building",
      "type": "Building",
      "location": "Mumbai, Sector 4",
      "geoTag": { "lat": 19.0760, "lng": 72.8777 },
      "condition": "Good",
      "purchaseDate": "2019-03-15",
      "purchaseCost": 4500000,
      "status": "Active"
    }
  ],
  "meta": { "total": 6, "page": 1, "limit": 20, "pages": 1 }
}
POST /api/assets
Body:

json
{
  "assetCode": "AST-2026-007",
  "name": "Water Tank",
  "type": "Infrastructure",
  "location": "Pune, Sector 9",
  "geoTag": { "lat": 18.5204, "lng": 73.8567 },
  "condition": "Good",
  "purchaseDate": "2023-01-10",
  "purchaseCost": 250000,
  "status": "Active"
}
Response 201: Created asset object.

Errors: 400 validation, 409 duplicate asset_code.

Maintenance
Method	Endpoint	Description	Roles
GET	/api/maintenance	List maintenance tasks	admin, field_worker, auditor
GET	/api/maintenance/due	Due or overdue tasks	admin, field_worker, auditor
GET	/api/maintenance/:id	Get one task	admin, field_worker, auditor
POST	/api/maintenance	Schedule task	admin
PATCH	/api/maintenance/:id	Update task	admin, field_worker
DELETE	/api/maintenance/:id	Cancel task	admin
GET /api/maintenance/due
Response 200:

json
{
  "data": [
    {
      "id": "660e8400-e29b-41d4-a716-446655440001",
      "assetId": "550e8400-e29b-41d4-a716-446655440000",
      "assetName": "X-Ray Machine Unit 1",
      "type": "Repair",
      "priority": "High",
      "scheduledDate": "2026-01-15",
      "status": "Overdue",
      "estimatedCost": 45000
    }
  ]
}
PATCH /api/maintenance/:id
Field workers can only update status to Pending or Completed.

Body:

json
{ "status": "Completed", "completedDate": "2026-01-20", "actualCost": 42000 }
Response 200: Updated task.

Errors: 403 if field worker tries to change other fields.

Dashboard
Method	Endpoint	Description	Roles
GET	/api/dashboard/stats	Aggregate counts	admin, field_worker, auditor
Response 200:

json
{
  "totalAssets": 6,
  "byCondition": { "Good": 2, "Fair": 2, "Poor": 1, "Non-Functional": 1 },
  "byType": { "Building": 2, "Equipment": 1, "Kiosk": 1, "Infrastructure": 2 },
  "maintenanceDue": 1,
  "maintenanceOverdue": 1,
  "totalPurchaseValue": 13960300
}
Audit
Method	Endpoint	Description	Roles
GET	/api/audit/:table/:recordId	Audit trail for a record	admin, auditor
GET	/api/audit	Recent audit entries	admin, auditor
Response 200:

json
{
  "data": [
    {
      "id": 1024,
      "tableName": "assets",
      "recordId": "550e8400-e29b-41d4-a716-446655440000",
      "action": "UPDATE",
      "changedBy": "admin@elite.gov",
      "changedAt": "2026-02-10T09:30:00Z",
      "oldValue": { "condition": "Fair" },
      "newValue": { "condition": "Good" }
    }
  ]
}
Common Response Envelope
Every response follows one of two shapes.

Success:

json
{ "data": { ... }, "meta": { ... } }
Error:

json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "assetCode is required",
    "field": "assetCode"
  }
}
Rate Limits
Role	Requests per minute
admin	300
field_worker	120
auditor	60
Exceeding returns 429 Too Many Requests with a Retry-After header.

Pagination
All list endpoints accept page and limit. Responses always include meta:

json
"meta": { "total": 250, "page": 3, "limit": 20, "pages": 13 }
Versioning
Phase 2 is v1. URL prefix stays /api for now. If breaking changes are needed, move to /api/v2.



