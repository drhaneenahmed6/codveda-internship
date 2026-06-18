const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let users = [
  { id: 1, name: "Haneen", email: "drhaneenahmed6@gemail.com" },
  { id: 2, name: "Ahmed", email: "ahmed6@gemail.com" },
];

app.use(express.urlencoded({ extended: true }));

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) {
      return res.status(500).json({ message: "error on database",});
    }
    res.json(results);});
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
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({message: "Invalid user id",});
  }

  db.query(
    "SELECT * FROM users WHERE id = ?",
    [id],
    (err, results) => {
      if (err) {
        return res.status(500).json({message: "error on database",});
      }

      if (results.length === 0) {
        return res.status(404).json({message: "User not found",});
      }

      res.json(results[0]);
    }
  );
});

app.post("/users", (req, res) => {
  const name = req.body.name?.trim();
  const email = req.body.email?.trim().toLowerCase();

  if (!name || !email) {
    return res.status(400).json({message: "Name and email are required",});
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({message: "Invalid email format",});
  }

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, results) => {
      if (err) {
        return res.status(500).json({message: "error on database",});
      }

      if (results.length > 0) {
        return res.status(409).json({ message: "Email already exists",});
      }

      db.query(
        "INSERT INTO users (name, email) VALUES (?, ?)",
        [name, email],
        (err, result) => {
          if (err) {
            return res.status(500).json({message: "error on database",});}
            res.status(201).json({id: result.insertId,name,email,});
        }
      );
    }
  );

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

  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({message: "Invalid user id",});
  }

  const name = req.body.name?.trim();
  const email = req.body.email?.trim().toLowerCase();

  if (!name || !email) {
    return res.status(400).json({message: "Name and email are required",});
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({message: "Invalid email format",});
  }

  db.query(
    "SELECT * FROM users WHERE email = ? AND id != ?",
    [email, id],
    (err, results) => {
      if (err) {
        return res.status(500).json({message: "error on database",});
      }

      if (results.length > 0) {
        return res.status(409).json({message: "This email is already exists",});
      }

      db.query(
        "UPDATE users SET name = ?, email = ? WHERE id = ?",
        [name, email, id],
        (err, result) => {
          if (err) {
            return res.status(500).json({message: "error on database",});
          }

          if (result.affectedRows === 0) {
            return res.status(404).json({message: "User not found",});
          }

          res.json({id,name,email,});
        }
      );
    }
  );
});

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({message: "Invalid user id",});
  }

  db.query(
    "DELETE FROM users WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json({message: "error on database",});
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({message: "User not found",});
      }

      res.json({message: "User deleted successfully",});
    }
  );

});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);});