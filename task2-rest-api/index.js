const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
let users = [
  { id: 1, name: "Haneen", email: "drhaneenahmed6@gemail.com" },
  { id: 2, name: "Ahmed", email: "ahmed6@gemail.com" },
];

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

app.post("/users", (req, res) => {
  if (!req.body.name || !req.body.email) {return res.status(400).json({message: "Name and email are required" });
  }
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email,
  };
  users.push(newUser);
  res.status(201).json(newUser);
});
app.put("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;
  res.json(user);
});

app.delete("/users/:id", (req, res) => {
  const user = users.find(
    (u) => u.id === parseInt(req.params.id));
  if (!user) {return res.status(404).json({ message: "User not found" });
  }
  users = users.filter((u) => u.id !== parseInt(req.params.id));
  res.json({message: "User deleted successfully" });
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
