const express = require("express");
const app = express();

app.use(express.json());

// 📌 In-memory array (data store)
let items = [
  { id: 1, name: "Item 1" },
  { id: 2, name: "Item 2" }
];

let nextId = 3;

// ✅ CREATE (POST)
app.post("/items", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  const newItem = { id: nextId++, name };
  items.push(newItem);

  res.status(201).json(newItem);
});

// ✅ READ ALL (GET)
app.get("/items", (req, res) => {
  res.json(items);
});

// ✅ READ ONE (GET by ID)
app.get("/items/:id", (req, res) => {
  const item = items.find(i => i.id == req.params.id);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  res.json(item);
});

// ✅ UPDATE (PUT)
app.put("/items/:id", (req, res) => {
  const item = items.find(i => i.id == req.params.id);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  const { name } = req.body;
  if (name) item.name = name;

  res.json({ message: "Item updated", item });
});

// ✅ DELETE (DELETE)
app.delete("/items/:id", (req, res) => {
  const index = items.findIndex(i => i.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Item not found" });
  }

  items.splice(index, 1);

  res.json({ message: "Item deleted" });
});

// 🚀 Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});