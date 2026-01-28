## Promote First Admin Endpoint

### Purpose
A one-time bootstrap endpoint to create the first admin user through the API instead of direct database manipulation.

### Endpoint
**POST** `/api/auth/promote-first-admin`

### Request Body
```json
{
  "userId": "507f1f77bcf86cd799439011"
}
```

### How It Works
1. Accepts a `userId` in the request body
2. Checks if any admin already exists in the database
3. If no admin exists, promotes the specified user to admin role
4. If admin exists, rejects the request (one-time use only)
5. Returns the updated user details

### Response
**Success (200):**
```json
{
  "message": "User promoted to admin",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "fullname": "John Doe",
    "email": "john@example.com",
    "role": "admin"
  }
}
```

**Error (400):** `{ "message": "Admin already exists" }`
**Error (404):** `{ "message": "User not found" }`
**Error (500):** `{ "message": "Server error" }`

### Security Considerations
⚠️ **IMPORTANT:** This endpoint is currently unprotected. Consider:
- Adding a secret key requirement from environment variables
- Disabling in production after first use
- Removing the route after creating your first admin

### Usage Flow
1. Register a normal user account via signup
2. Get the user's ID from the database or signup response
3. Call this endpoint with that userId
4. User is now promoted to admin
5. Endpoint becomes permanently disabled (won't create more admins)