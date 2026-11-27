# Elite — Error Handling

## Overview

Every API error follows a single consistent shape. Clients can rely on `error.code` for programmatic handling and `error.message` for human display. No raw stack traces are ever returned in production.

---

## Standard Error Response

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "assetCode is required",
    "field": "assetCode",
    "requestId": "req_8f3a2c1b"
  }
}

Field	Required	Notes
code	yes	Machine-readable enum
message	yes	Human-readable, safe to show
field	no	Only for validation errors
requestId	yes	For support and log correlation
requestId is generated per request and also returned in the X-Request-Id response header.

Error Codes
Code	HTTP Status	Meaning	Retryable
VALIDATION_ERROR	400	Invalid or missing input	No
UNAUTHORIZED	401	Missing or invalid JWT	No
FORBIDDEN	403	Role not allowed for this action	No
NOT_FOUND	404	Resource does not exist	No
CONFLICT	409	Duplicate asset_code or invalid state	No
RATE_LIMITED	429	Too many requests	Yes, after Retry-After
INTERNAL_ERROR	500	Unexpected server error	Yes, with backoff
SERVICE_UNAVAILABLE	503	Database or dependency down	Yes, with backoff
Validation Errors
Multiple field errors are returned together so the client can highlight every problem at once.

json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Multiple fields are invalid",
    "fields": [
      { "field": "assetCode", "message": "must match AST-YYYY-NNN" },
      { "field": "geoTag.lat", "message": "must be between -90 and 90" }
    ],
    "requestId": "req_8f3a2c1b"
  }
}
Conflict Errors
Returned when a unique constraint or state transition is violated.

Duplicate asset code:

json
{
  "error": {
    "code": "CONFLICT",
    "message": "assetCode AST-2026-001 already exists",
    "field": "assetCode",
    "requestId": "req_9a1b2c3d"
  }
}
Invalid state transition (e.g. completing a cancelled task):

json
{
  "error": {
    "code": "CONFLICT",
    "message": "Cannot complete a task with status 'Cancelled'",
    "requestId": "req_7c4d5e6f"
  }
}
Authorization Errors
Missing token:

json
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Authorization header is missing",
    "requestId": "req_1a2b3c4d"
  }
}
Insufficient role:

json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "Role 'field_worker' cannot create assets",
    "requestId": "req_5e6f7a8b"
  }
}
Rate Limiting
http
HTTP/1.1 429 Too Many Requests
Retry-After: 30
X-RateLimit-Limit: 120
X-RateLimit-Remaining: 0
json
{
  "error": {
    "code": "RATE_LIMITED",
    "message": "Rate limit exceeded. Retry after 30 seconds.",
    "requestId": "req_2b3c4d5e"
  }
}
Internal Errors
Stack traces and SQL errors are logged server-side only. The client receives a generic message plus the requestId.

json
{
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "Something went wrong. Contact support with requestId.",
    "requestId": "req_3c4d5e6f"
  }
}
Server log (never sent to client):

text
ERROR req_3c4d5e6f: connection pool exhausted
  at db.rs:142
  at handler.rs:88
Client Handling Guide
Status	Client action
400	Show field errors next to inputs
401	Redirect to login, clear token
403	Show "not allowed" message, hide action
404	Show empty state or "not found" page
409	Show specific conflict message
429	Disable button, countdown from Retry-After
500 / 503	Show generic error, offer retry button
Retry policy: retry only 429, 500, 503. Use exponential backoff (1s, 2s, 4s), max 3 attempts.

Logging and Correlation
Every request gets a requestId (UUIDv7).

Logs include requestId, userId, role, route, status, duration_ms.

Support flow: user shares requestId → search logs by it → find the exact failing request.

Error Handling in Code (Phase 2)
Rust (Axum) sketch:

rust
#[derive(Serialize)]
struct ApiError {
    code: &'static str,
    message: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    field: Option<String>,
    request_id: String,
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        let status = match self.code {
            "VALIDATION_ERROR" => StatusCode::BAD_REQUEST,
            "UNAUTHORIZED" => StatusCode::UNAUTHORIZED,
            "FORBIDDEN" => StatusCode::FORBIDDEN,
            "NOT_FOUND" => StatusCode::NOT_FOUND,
            "CONFLICT" => StatusCode::CONFLICT,
            "RATE_LIMITED" => StatusCode::TOO_MANY_REQUESTS,
            _ => StatusCode::INTERNAL_SERVER_ERROR,
        };
        (status, Json(json!({ "error": self }))).into_response()
    }
}
Go (Fiber) sketch:

go
type ApiError struct {
    Code      string `json:"code"`
    Message   string `json:"message"`
    Field     string `json:"field,omitempty"`
    RequestID string `json:"requestId"`
}

func (e ApiError) Status() int {
    switch e.Code {
    case "VALIDATION_ERROR": return 400
    case "UNAUTHORIZED":     return 401
    case "FORBIDDEN":        return 403
    case "NOT_FOUND":        return 404
    case "CONFLICT":         return 409
    case "RATE_LIMITED":     return 429
    default:                 return 500
    }
}
