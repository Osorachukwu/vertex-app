<!-- Co-pilot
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


URL: {{BASE_URL}}/api/auth/register
Body (JSON):
{
"fullname": "Test User",
"username": "testuser1",
"email": "test1@example.com",
"password": "pass123",
"repeatPassword": "pass123"
}
Expected:
Status: 201
JSON: contains message, user (id, fullname, username, email) and token
Login user — POST /api/auth/login 🔑
URL: {{BASE_URL}}/api/auth/login
Body (JSON):
{
"email": "test1@example.com",
"password": "pass123"
} -->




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



The login and signup is done and are working perfectly
The task is for you to generate me a prompt for co-pilot codding agent to return the user details from the backend into the user dashboard
So what is involved, how do I go about it? I have included my backend files below starting from package.json the file paths are also included

server/package.json
{
  "name": "mern-login-register-server",
  "version": "1.0.0",
  "description": "Backend for MERN auth (register & login)",
  "main": "src/server.js",
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js",
    "test": "echo \"No tests\" && exit 0"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "bcrypt": "^5.1.0",
    "dotenv": "^17.2.3",
    "express": "^5.2.1",
    "jsonwebtoken": "^9.0.3",
    "mongoose": "^9.1.1"
  },
  "devDependencies": {
    "nodemon": "^3.1.11"
  }
}
server/src






