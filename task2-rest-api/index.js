const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
let users = [
  { id: 1, name: "Haneen", Email: "drhaneenahmed6@gemail.com" },
  { id: 2, name: "Ahmed", Email: "ahmed6@gemail.com" },
];

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ massage: "User not found" });
  res.json(user);
});

app.post("/users", (req, res) => {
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
  if (!user) return res.status(404).json({ massage: "User not found" });
  user.name = req.body.name || user.name;
  user.Email = req.body.Email || user.Email;
  res.json(users);
});

app.delete("/users/:id", (req, res) => {
  users = users.filter((u) => u.id !== parseInt(req.params.id));
  res.json({ massage: "User deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
