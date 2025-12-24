📗 BACKEND README.md (Content)

This goes into your backend repository.

📗 User Management System – Backend

This is the backend for the User Management System built using Node.js, Express, and MongoDB.

It exposes REST APIs to manage user data.


🧰 Tech Stack Used

Node.js

Express.js

MongoDB

Mongoose

CORS

dotenv


✨ Features

RESTful APIs

Create, read, update, delete users

MongoDB data storage

Input validation

Proper error handling


⚙️ Setup Instructions (Backend)
1️⃣ Clone Repository
git clone <backend-repo-url>
cd backend

2️⃣ Install Dependencies
npm install

3️⃣ Environment Variables

Create a .env file:

PORT=4000
MONGO_URI=your_mongodb_connection_string

4️⃣ Run Server
npm run dev


Server runs at:

http://localhost:4000

📂 API Endpoints
Method	Endpoint	Description
GET	/allUsers	Get all users
GET	/userDetails/:id	Get user by ID
POST	/addUser	Create user
PATCH	/userUpdate/:id	Update user
DELETE	/deleteUser/:id	Delete user
📍 Geo-Location Handling (Backend)

Backend stores latitude and longitude

Coordinates are received from frontend

Backend does not expect user to enter geo manually

🧠 What I Learned

REST API design

MongoDB schema modeling

Validation using Mongoose

Error handling in Express

Backend-frontend integration