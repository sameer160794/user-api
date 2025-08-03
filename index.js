const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json()); // Parse JSON bodies

// Custom middleware for logging
app.use((req, res, next) => {
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} - ${res.statusCode}`);
  });
  next();
});

// In-memory user data
let users = [
  {
    id: "1",
    firstName: "John",
    lastName: "Wick",
    hobby: "Martial Arts"
  }
];

// Middleware to validate user input for POST and PUT
function validateUser(req, res, next) {
  const { firstName, lastName, hobby } = req.body;
  if (!firstName || !lastName || !hobby) {
    return res.status(400).json({ error: "Missing required fields: firstName, lastName, hobby" });
  }
  next();
}

// Routes

// GET /users – Get all users
app.get('/users', (req, res) => {
  res.status(200).json(users);
});

// GET /users/:id – Get a user by ID
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.status(200).json(user);
});

// POST /user – Add a new user
app.post('/user', validateUser, (req, res) => {
  const { firstName, lastName, hobby } = req.body;
  const newUser = {
    id: (users.length + 1).toString(),
    firstName,
    lastName,
    hobby
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT /user/:id – Update a user
app.put('/user/:id', validateUser, (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  const { firstName, lastName, hobby } = req.body;
  user.firstName = firstName;
  user.lastName = lastName;
  user.hobby = hobby;
  res.status(200).json(user);
});

// DELETE /user/:id – Delete a user
app.delete('/user/:id', (req, res) => {
  const index = users.findIndex(u => u.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }
  const deletedUser = users.splice(index, 1);
  res.status(200).json({ message: "User deleted", user: deletedUser[0] });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
