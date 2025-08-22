
---

###  **Backend Repo **
```markdown
# Wellness Session Platform - Backend

This is the backend of the **Wellness Session Platform**, built with Node.js, Express, and MongoDB.  
It handles authentication, session management, and API endpoints.

## 🚀 Live API

The backend API is deployed and live at:

🌐 [https://wellness-session-platform-qt7o.onrender.com](https://wellness-session-platform-qt7o.onrender.com)

You can use this endpoint to test your frontend or API tools like Postman.


## 🛠 Tech Stack
- Node.js + Express
- MongoDB (Mongoose)
- JWT Authentication
- CORS + Sessions
- Render for deployment

## 📦 Setup Instructions

git clone https://github.com/Ayushpandey2026/Wellness_Session_Platform_Backend
cd Wellness_Session_Platform_Backend
npm install
npm run dev

---

🔑 Environment Variables

Create a .env file with:

PORT=5000
MONGO_URI=<your-mongo-uri>
JWT_SECRET=<your-secret>
CORS_ORIGIN=http://localhost:5173,https://wellness-session-platform-eta.vercel.app
TOKEN_TTL=7d

---
📂 Project Structure

/config → Database config

/routes → Auth & Session routes

/controllers → Logic for handling requests

/models → Mongoose schemas

📡 API Routes
Auth

POST /signup → Create new user

POST /login → Login user

POST /logout → Logout user

Sessions

GET /sessions → Get all sessions

POST /sessions → Create session

PUT /sessions/:id → Update session

DELETE /sessions/:id → Delete session

---
## 👨‍💻 Author
- [Ayush Pandey](https://github.com/Ayushpandey2026)

## 📬 Contact

For any questions or suggestions, feel free to reach out:  
📧 ayushpandey02003@gmail.com 

