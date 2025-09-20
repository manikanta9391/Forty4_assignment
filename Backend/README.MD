# User Management Backend

This is a Node.js + Express + MongoDB backend for managing users, including operations like creating, reading, updating, and deleting users. The project uses Mongoose for MongoDB interaction and supports server-side validation.

---

## 🚀 Setup

1. Clone the repository:
   git clone (https://github.com/manikanta9391/Forty4_assignment.git)
   cd Backend

2. Install dependencies:
   npm install

3. Create a `.env` file in the root folder with the following content:
   PORTNO=5000
   MONGO_URL=mongodb+srv://<username>:<password>@cluster0.mongodb.net/<dbname>?retryWrites=true&w=majority

4. Start the server:
   node server.js

5. You should see:
   server running on the port no 5000

---

## ⚙️ Environment Variables

- PORTNO → Port number for the server (default: 3000)
- MONGO_URL → MongoDB connection string

---

## 📂 Project Structure
Backend/
│
├─ dbCon/
│   └─ dbCon.js              # MongoDB connection
│
├─ Models/
│   └─ userModel.js          # Mongoose schema for users
│
├─ Routes/
│   └─ userRoutes.js         # User API routes
│
├─ Controllers/
│   └─ userController.js     # Functions to handle requests
│
├─ Views/
│   └─ userViews.js          # CRUD methods using Mongoose
│
├─ .env                      # Environment variables
├─ server.js                 # Main server file
├─ package.json
└─ README.md


---

## 📌 Backend Routes

Base path: /user

1. GET /getAllUsers
   - Returns all users.
   - Success response:
     {
       "status": "success",
       "users": [...]
     }
   - If no users found:
     {
       "status": "fail",
       "message": "No users found"
     }

2. GET /userById/:id
   - Returns a single user by MongoDB _id.
   - Success response:
     {
       "status": "success",
       "user": { ... }
     }
   - If not found:
     {
       "status": "fail",
       "message": "No user found"
     }

3. POST /createNewUser
   - Creates a new user.
   - Request body:
     {
       "name": "Alice Johnson",
       "email": "alice@example.com",
       "phone": "+91 9876543210",
       "company": "Tech Solutions Inc.",
       "address": {
         "street": "123 Elm Street",
         "city": "San Francisco",
         "zipcode": "94101",
         "geo": { "lat": 37.7749, "lng": -122.4194 }
       }
     }
   - Success response:
     {
       "status": "success",
       "user": { ... }
     }
   - Validation error:
     {
       "message": "Name, email, and phone are required."
     }

4. PUT /update/:id
   - Updates a user by ID.
   - Request body:
     {
       "name": "Alice Johnson Updated",
       "phone": "+91 9123456789"
     }
   - Success response:
     {
       "status": "success",
       "user": { ... }
     }
   - If not found:
     {
       "status": "fail",
       "message": "No user found"
     }

5. DELETE /deleteUser/:id
   - Deletes a user by ID.
   - Success response:
     {
       "status": "success",
       "message": "User deleted successfully"
     }
   - If not found:
     {
       "status": "fail",
       "message": "No user found"
     }

6. Error Handling
   - 500 Internal Server Error:
     {
       "message": "Internal server error"
     }

---

## 📝 Notes

- All string fields are trimmed to remove leading/trailing spaces.    
- Email is validated for proper format.  
- Address supports street, city, zipcode, and geo coordinates (lat & lng).  
