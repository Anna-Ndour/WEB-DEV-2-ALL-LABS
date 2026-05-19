# Backend Basics — Node.js & Express

A simple REST API built with Express, covering HTTP routing, middleware, and basic authentication logic.

## How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start
# or
node server.js
```

The server starts on **http://localhost:3000**

---

## Available Endpoints

| Method | Route        | Description                              |
|--------|--------------|------------------------------------------|
| GET    | `/`          | Returns a welcome message                |
| GET    | `/about`     | Returns a short description of the app   |
| GET    | `/api/users` | Returns a JSON list of users             |
| POST   | `/api/login` | Authenticates a user (see body below)    |

---

### POST `/api/login`

**Request body:**
```json
{
  "email": "admin@test.com",
  "password": "admin123"
}
```

**Responses:**

| Scenario                        | Status | Body                                      |
|---------------------------------|--------|-------------------------------------------|
| Missing email or password       | 400    | `{ "message": "Email and password are required" }` |
| Wrong email or password         | 401    | `{ "message": "Invalid credentials" }`    |
| Correct credentials             | 200    | `{ "message": "Login successful" }`       |

---

## Testing with curl

```bash
# GET routes
curl http://localhost:3000/
curl http://localhost:3000/about
curl http://localhost:3000/api/users

# Successful login
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com","password":"admin123"}'

# Wrong password → 401
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com","password":"wrong"}'

# Missing field → 400
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com"}'
```