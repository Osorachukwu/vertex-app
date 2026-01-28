# User Roles Feature - Documentation

## Overview
The user roles feature has been successfully added to your MERN authentication system. This allows you to assign different roles (user, admin) to users and implement role-based access control.

## Changes Made

### 1. **User Model** (`src/models/User.js`)
Added a new field to store user roles:
- `role`: Stores the user's role (enum: 'user', 'admin')
  - Default value: 'user'
  - Each user automatically gets 'user' role on registration

### 2. **Auth Controller** (`src/controllers/authController.js`)
Updated response methods to include role information:
- **`register()`**: Now includes `role` in the response
  - New users are assigned 'user' role by default
- **`login()`**: Now includes `role` in the response
  - Returns the user's assigned role with authentication

### 3. **User Response Structure**
All user responses now include the `role` field:
```json
{
  "id": "userId",
  "fullname": "User Name",
  "username": "username",
  "email": "user@example.com",
  "role": "user"
}
```

## API Endpoints

### 1. Register User
**Endpoint**: `POST /api/auth/register`

**Request Body**:
```json
{
  "fullname": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "repeatPassword": "SecurePass123"
}
```

**Response** (Success):
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "65a3f2c1d5e4b8f9a7c2e1f0",
    "fullname": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "user"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 2. Login User
**Endpoint**: `POST /api/auth/login`

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response** (Success):
```json
{
  "message": "Authentication successful",
  "user": {
    "id": "65a3f2c1d5e4b8f9a7c2e1f0",
    "fullname": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "user"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## Backend Implementation

### Role-Based Authorization Middleware (Next Steps)

To enforce role-based access control, you can create a middleware function:

```javascript
// src/middleware/roleMiddleware.js
const authorizeRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden - Insufficient permissions' });
    }

    next();
  };
};

module.exports = authorizeRole;
```

### Usage Example

```javascript
// Protected admin route
router.delete('/users/:id', protect, authorizeRole('admin'), deleteUser);
```

## Frontend Implementation Guide

### 1. **Store Role in Frontend State**
When a user logs in, store their role in Redux or Context API:

```javascript
// Example with Redux
const loginSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    role: null
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.role = action.payload.user.role; // Store role
    }
  }
});
```

### 2. **Conditional Rendering Based on Role**
Display UI elements based on user role:

```javascript
// Example component
const Dashboard = ({ user, role }) => {
  return (
    <div>
      <h1>Welcome, {user.fullname}</h1>
      
      {role === 'admin' && (
        <AdminPanel>
          <UserManagement />
          <SystemSettings />
        </AdminPanel>
      )}
      
      {role === 'user' && (
        <UserPanel>
          <UserProfile />
          <UserSettings />
        </UserPanel>
      )}
    </div>
  );
};
```

### 3. **Protected Routes Based on Role**
Implement route protection in React Router:

```javascript
// Example with React Router v6
const ProtectedRoute = ({ element, requiredRole, userRole }) => {
  if (!userRole) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/unauthorized" />;
  }

  return element;
};

// Usage in router config
<Routes>
  <Route 
    path="/admin/users" 
    element={<ProtectedRoute 
      element={<UserManagement />} 
      requiredRole="admin" 
      userRole={user.role} 
    />} 
  />
</Routes>
```

### 4. **API Calls with Role-Based Logic**
Handle API requests based on user role:

```javascript
const fetchAdminData = async (token, role) => {
  if (role !== 'admin') {
    throw new Error('Unauthorized access');
  }

  const response = await fetch('/api/admin/data', {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (response.status === 403) {
    // Handle insufficient permissions
    console.log('Insufficient permissions');
  }

  return response.json();
};
```

### 5. **Display User Role in UI**
Show current user's role:

```javascript
// Example user profile component
const UserProfile = ({ user }) => {
  return (
    <div>
      <h2>{user.fullname}</h2>
      <p>Email: {user.email}</p>
      <p>Username: {user.username}</p>
      <p>Role: <span className={`badge badge-${user.role}`}>{user.role}</span></p>
    </div>
  );
};
```

## Future Enhancements

1. **Admin Panel**: Create endpoints to manage user roles (promote/demote users)
2. **Role-Based Permissions**: Implement granular permissions system
3. **Audit Logging**: Track role changes and admin actions
4. **Multi-Role Support**: Allow users to have multiple roles
5. **Dynamic Roles**: Create custom roles from admin panel

## Database Schema
The User model now includes:
```
User {
  _id: ObjectId
  fullname: String
  username: String (unique)
  email: String (unique)
  password: String (hashed)
  role: String (enum: ['user', 'admin'])
  passwordResetToken: String
  passwordResetExpires: Date
  createdAt: Date
  updatedAt: Date
}
```

## Notes
- New users are assigned 'user' role by default
- To create admin users, you'll need to update them directly in the database or create an admin assignment endpoint
- Roles are included in JWT tokens and can be extracted on the frontend for UI logic
- Implement proper authorization checks on the backend for sensitive operations
