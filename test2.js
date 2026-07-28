const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [
  { id: 1, name: "A", email: "a@gmail.com", phone: "111" },
  { id: 2, name: "B", email: "b@gmail.com", phone: "222" }
];

// GET
app.get("/users", (req, res) => {
  res.json(users);
});

// POST
app.post("/users", (req, res) => {
  users.push(req.body);
  res.json({ message: "User added" });
});

// PUT
app.put("/users/:id", (req, res) => {
  const id = req.params.id;
  users[id - 1] = req.body;
  res.json({ message: "User updated" });
});

// DELETE
app.delete("/users/:id", (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.json({ message: "User deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});