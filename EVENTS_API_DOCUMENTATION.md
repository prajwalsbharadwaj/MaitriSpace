# Events API Documentation

Complete CRUD API for event management with year-based limit validation.

## API Endpoints

### GET /api/events
Get all events (public or filtered by authentication)

**Query Parameters:**
- `year` (optional): Filter by year (e.g., `?year=2024`)
- `visible` (optional): Filter by visibility (e.g., `?visible=true`)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "event-id",
      "title": "Event Title",
      "description": "Event description",
      "date": "2024-06-15T10:00:00.000Z",
      "year": 2024,
      "visible": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "createdBy": {
        "id": "user-id",
        "name": "User Name",
        "email": "user@example.com"
      },
      "_count": {
        "registrations": 10,
        "media": 5
      }
    }
  ]
}
```

**Access:**
- Public users: Only see visible events
- Authenticated users: Can filter by visibility

---

### GET /api/events/[id]
Get a specific event by ID

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "event-id",
    "title": "Event Title",
    "description": "Event description",
    "date": "2024-06-15T10:00:00.000Z",
    "year": 2024,
    "visible": true,
    "createdBy": { ... },
    "_count": { ... }
  }
}
```

**Access:**
- Public users: Only see visible events
- Authenticated users: Can see all events

---

### POST /api/events
Create a new event

**Authentication:** Required (ADMIN or ORGANIZER only)

**Request Body:**
```json
{
  "title": "Event Title",
  "description": "Event description (optional)",
  "date": "2024-06-15T10:00:00.000Z",
  "visible": true
}
```

**Validation:**
- Title is required
- Date is required and must be valid
- Maximum 3 events per year (enforced)
  - If creating visible event: counts all events in that year
  - If creating non-visible event: counts only visible events in that year

**Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Event created successfully"
}
```

**Error Responses:**
- `400`: Validation error or year limit exceeded
- `401`: Unauthorized
- `403`: Insufficient permissions

**Year Limit Error:**
```json
{
  "success": false,
  "error": "Maximum 3 events allowed per year (2024). Currently have 3 event(s). Please archive or delete an existing event first."
}
```

---

### PATCH /api/events/[id]
Update an event

**Authentication:** Required (ADMIN or ORGANIZER only)

**Request Body:**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "date": "2024-06-15T10:00:00.000Z",
  "visible": false
}
```

All fields are optional. Only provided fields will be updated.

**Validation:**
- If updating date or visibility, year limit is re-checked
- Title cannot be empty if provided

**Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Event updated successfully"
}
```

---

### DELETE /api/events/[id]
Delete an event

**Authentication:** Required (ADMIN or ORGANIZER only)

**Response:**
```json
{
  "success": true,
  "message": "Event deleted successfully"
}
```

**Note:** Deletion cascades to related registrations (media is preserved with `onDelete: SetNull`)

---

## Year Limit Logic

The system enforces a maximum of 3 events per year with the following rules:

1. **Creating a visible event:**
   - Counts ALL events (visible + hidden) in that year
   - If count >= 3, creation is blocked

2. **Creating a non-visible event:**
   - Counts only VISIBLE events in that year
   - If visible count >= 3, creation is blocked

3. **Updating an event:**
   - If changing year or visibility, limit is re-checked
   - Current event is excluded from count

**Example Scenarios:**

- Year 2024 has 2 visible events → Can create 1 more visible OR unlimited hidden
- Year 2024 has 3 visible events → Cannot create visible, can create hidden
- Year 2024 has 3 total events (2 visible, 1 hidden) → Cannot create visible, can create hidden

---

## Frontend Pages

### Public Pages

**GET /events**
- Public listing of all visible events
- Server-side rendered
- Shows event cards with title, date, description, counts

### Dashboard Pages (Authenticated)

**GET /dashboard/events**
- List all events (visible and hidden)
- Grouped by year
- Shows year limit status
- Only accessible to ADMIN and ORGANIZER

**GET /dashboard/events/create**
- Create new event form
- Validates year limit client-side
- Only accessible to ADMIN and ORGANIZER

**GET /dashboard/events/[id]/edit**
- Edit event form
- Pre-populated with current data
- Only accessible to ADMIN and ORGANIZER

---

## Usage Examples

### Create Event
```typescript
const response = await fetch('/api/events', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Sciencebition 2024',
    description: 'Annual science exhibition',
    date: '2024-06-15T10:00:00Z',
    visible: true,
  }),
})
```

### Update Event
```typescript
const response = await fetch(`/api/events/${eventId}`, {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    visible: false, // Archive event
  }),
})
```

### Delete Event
```typescript
const response = await fetch(`/api/events/${eventId}`, {
  method: 'DELETE',
})
```

---

## Error Handling

All endpoints return consistent error format:

```json
{
  "success": false,
  "error": "Error message"
}
```

Common errors:
- `400`: Bad request (validation, year limit)
- `401`: Unauthorized (not authenticated)
- `403`: Forbidden (insufficient permissions)
- `404`: Not found (event doesn't exist)
- `500`: Server error

---

## Database Schema

Event model includes:
- `id`: String (cuid)
- `title`: String
- `description`: String? (optional)
- `date`: DateTime
- `year`: Int (extracted from date, indexed)
- `visible`: Boolean (default: true)
- `createdAt`: DateTime
- `createdById`: String (relation to User)

Indexes on: `date`, `year`, `visible`, `createdById`

