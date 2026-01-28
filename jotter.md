Co-pilot

Hi I want you create a ai prompt for me.
The task is I want you to build me the backend side of a mern stack register and login.
I have setup mongodb and 
I have already setup my project folder and installed dependencies (as you will see in my package.json) file and I have the following files in my folder structure 
node_modules 
.env file. 
package.json
package-lock.json

For registartion we are going to need the following:
Fullname
Username
Email
Password
Reapeat Password

For login
Email
Password

I can provide any file you need access to
Include comment for clearity

Note: I have already built out the frontend and dont need your help with that at moment


URL: {{BASE_URL}}/api/auth/register (http://localhost:5000/api/auth/register)

Test Registration
Body (JSON):
{
    "fullname": "Test User",
    "username": "testuser1",
    "email": "test1@example.com",
    "password": "pass123",
    "repeatPassword": "pass123"
}

Response: 

💥New user: 
Status: 201
JSON: contains message, user (id, fullname, username, email) and token
Login user — POST /api/auth/login 🔑
URL: {{BASE_URL}}/api/auth/login
Body (JSON):
{
    "email": "test1@example.com",
    "password": "pass123"
}

💥 Existing user:
Status: 400 Bad Request
JSON:
{
  "message": "Email already in use"
}




Test Login (url: /login)
Body (JSON):
{
    "email": "test2@example.com",
    "password": "pass1234"
}

Response:
Status: 200 OK
JSON
{
  "message": "Authentication successful",
  "user": {
    "id": "695bcc53fd5a66e630b07dd9",
    "fullname": "Test User 2",
    "username": "testuser2",
    "email": "test2@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NWJjYzUzZmQ1YTY2ZTYzMGIwN2RkOSIsImlhdCI6MTc2ODgxMjI4MiwiZXhwIjoxNzY4ODk4NjgyfQ.RQy8NJWXZcpk09dHPoC-AskFelS3qjM1cmuynY8UKow"
}

Test Authorization:
Request: GET
Click "Auth" tab
Select Type: Bearer
Token: paste-your-token-here


The task is I want you to build me the backend side of a mern stack register and login.
I have setup mongodb

For registartion we are going to need the following:
Fullname
Username
Email
Password
Reapeat Password

For login
Email
Password

I can provide any file you need access to
Include comment for clearity

Note: I have already built out the frontend and dont need your help with that at moment and also the .env with the 
MONGO_URI
PORT=5000
JWT_SECRET

My current folder structure is server/.env



The login and signup is done and are working perfectly.
The task is for you to to return the user details from the backend which will be used in the user dashboard. We start with the backend logic implementations.

The task is for you to generate me a prompt for co-pilot codding agent to return the user details from the backend into the user dashboard
So what is involved, how do I go about it? I have included my backend files below starting from package.json the file paths are also included






