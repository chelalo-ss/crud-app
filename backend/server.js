const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "crud_db",
});

db.connect((err) => {
  if (err) {
    console.log("Error de conexión");
  } else {
    console.log("MySQL conectado");
  }
});

// GET
app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// POST
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  db.query(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
    (err, result) => {
      if (err) throw err;
      res.json({
        message: "Usuario agregado",
      });
    }
  );
});

// PUT
app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  db.query(
    "UPDATE users SET name=?, email=? WHERE id=?",
    [name, email, id],
    (err, result) => {
      if (err) throw err;
      res.json({
        message: "Usuario actualizado",
      });
    }
  );
});

// DELETE
app.delete("/users/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM users WHERE id=?",
    [id],
    (err, result) => {
      if (err) throw err;
      res.json({
        message: "Usuario eliminado",
      });
    }
  );
});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});