# Forgot Password Feature - Documentation

## Overview
The forgot password feature has been successfully added to your MERN authentication system. This feature allows users to reset their password via email.

## Changes Made

### 1. **User Model** (`src/models/User.js`)
Added two new fields to store password reset information:
- `passwordResetToken`: Stores the hashed reset token
- `passwordResetExpires`: Stores the expiration time for the reset token (15 minutes)

### 2. **Auth Controller** (`src/controllers/authController.js`)
Added three new functions:
- **`forgotPassword()`**: Handles the initial forgot password request
  - Validates email existence
  - Generates a secure reset token
  - Stores hashed token and expiration time in database
  - Sends password reset email to user

- **`resetPassword()`**: Handles the actual password reset
  - Validates the reset token and expiration
  - Updates user password with new one
  - Clears reset token from database
  - Sends confirmation email

- **Helper functions**:
  - `generateResetToken()`: Creates a cryptographically secure token
  - `transporter`: Nodemailer configuration for sending emails

### 3. **Auth Routes** (`src/routes/authRoutes.js`)
Added two new endpoints:
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password/:token` - Reset password with token

### 4. **Dependencies**
- Installed `nodemailer` for email sending functionality

## API Endpoints

### 1. Forgot Password Request
**Endpoint**: `POST /api/auth/forgot-password`

**Request Body**:
```json
{
  "email": "user@example.com"
}
```

**Response** (Success):
```json
{
  "message": "Password reset link sent to your email"
}
```

**Response** (Error):
```json
{
  "message": "User not found"
}
```

---

### 2. Reset Password
**Endpoint**: `POST /api/auth/reset-password/:token`

**Request Parameters**:
- `token` (URL param): The reset token received in the email

**Request Body**:
```json
{
  "password": "newPassword123",
  "repeatPassword": "newPassword123"
}
```

**Response** (Success):
```json
{
  "message": "Password reset successfully"
}
```

**Response** (Error):
```json
{
  "message": "Invalid or expired reset token"
}
```

## Environment Variables Required

Add these variables to your `.env` file:

```
# Email Configuration (Gmail example)
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=your_email@gmail.com
MAIL_PASSWORD=your_app_password

# Client URL (where password reset link points to)
CLIENT_URL=http://localhost:3000

# Other existing variables
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

### Gmail Setup Instructions:
1. Enable 2-Factor Authentication on your Gmail account
2. Create an [App Password](https://myaccount.google.com/apppasswords)
3. Use the generated 16-character password in `MAIL_PASSWORD`

## Email Templates 
controllers/authController.js
line: 133 or 134 down

### Forgot Password Email
Sends an HTML email with:
- Password reset link
- Expiration notice (15 minutes)
- Warning about ignoring if not requested

### Password Reset Confirmation Email
Sends confirmation that password was successfully changed

## Security Features

✅ **Token Security**:
- Tokens are cryptographically generated using `crypto.randomBytes()`
- Tokens are hashed before storing in database
- Tokens expire after 15 minutes
- Token is only valid once (cleared after successful reset)

✅ **Password Security**:
- New passwords are hashed using bcrypt before storage
- Password confirmation validation before reset
- Original password hashing remains intact

✅ **Email Security**:
- Uses secure SMTP connection (TLS/SSL)
- Credentials stored in environment variables
- Emails contain secure links to client

## Frontend Integration Example

```javascript
// Step 1: Request password reset
const handleForgotPassword = async (email) => {
  const response = await fetch('/api/auth/forgot-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
  const data = await response.json();
  console.log(data.message); // "Password reset link sent to your email"
};

// Step 2: User clicks link in email and navigates to:
// http://localhost:3000/reset-password/[token]

// Step 3: Submit new password
const handleResetPassword = async (token, password, repeatPassword) => {
  const response = await fetch(`/api/auth/reset-password/${token}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password, repeatPassword })
  });
  const data = await response.json();
  console.log(data.message); // "Password reset successfully"
};
```

## Testing the Feature

1. **Start the server**:
   ```bash
   npm run dev
   ```

2. **Test forgot password request**:
   ```bash
   curl -X POST http://localhost:5000/api/auth/forgot-password \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com"}'
   ```

3. **Test password reset**:
   ```bash
   curl -X POST http://localhost:5000/api/auth/reset-password/[token] \
     -H "Content-Type: application/json" \
     -d '{"password":"newPass123","repeatPassword":"newPass123"}'
   ```

## Troubleshooting

### Email not sending?
- Verify `MAIL_USER` and `MAIL_PASSWORD` in .env
- Check internet connection
- For Gmail, ensure App Password is used (not regular password)
- Check firewall/antivirus blocking SMTP port 587

### Token invalid?
- Token expires after 15 minutes
- Token can only be used once
- Ensure token from URL matches the one in request

### Password not updating?
- Verify both passwords match
- Check MongoDB connection
- Ensure user exists in database

## Future Enhancements

- [ ] Implement token resend (if email is lost)
- [ ] Add rate limiting to prevent brute force
- [ ] Add password strength validation
- [ ] Implement refresh tokens for sessions
- [ ] Add OTP as alternative to email tokens
- [ ] Log password reset attempts for security audit
