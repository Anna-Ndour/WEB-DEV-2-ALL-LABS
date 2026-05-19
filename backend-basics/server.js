const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json()); 

const registeredUser = {
  email: "admin@test.com",
  password: "admin123",
};

const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

app.get("/", (req, res) => {
  res.send("Hello from the backend!");
});

app.get("/about", (req, res) => {
  res.send("This is a basic REST API built with Node.js and Express.");
});

app.get("/api/users", (req, res) => {
  res.json(users);
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  if (email === registeredUser.email && password === registeredUser.password) {
    return res.status(200).json({ message: "Login successful" });
  }

  return res.status(401).json({ message: "Invalid credentials" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});