const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

const db = new sqlite3.Database('./database.sqlite', (err) => {
  if (err) console.error(err.message);
  else console.log('Connected to SQLite database.');
});

db.run(`CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,
  description TEXT,
  category TEXT,
  amount REAL NOT NULL
)`);

db.run(`CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('income','expense'))
)`);


app.get('/categories', (req, res) => {
  db.all(`SELECT * FROM categories`, [], (err, rows) => {
    if (err) res.status(400).json({ error: err.message });
    else res.json(rows);
  });
});

app.post('/categories', (req, res) => {
  const { name, type } = req.body;
  if (!['income','expense'].includes(type)) return res.status(400).json({ error: 'Invalid type' });

  db.run(`INSERT INTO categories (name, type) VALUES (?, ?)`, [name, type], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ id: this.lastID, name, type });
  });
});


app.delete('/categories/:id', (req, res) => {
  db.run(`DELETE FROM categories WHERE id = ?`, [req.params.id], function(err) {
    if (err) res.status(400).json({ error: err.message });
    else res.json({ deleted: this.changes });
  });
});

app.get('/transactions', (req, res) => {
  const { category, startDate, endDate } = req.query;
  let query = `SELECT * FROM transactions WHERE 1=1`;
  const params = [];

  if (category) {
    query += ` AND category = ?`;
    params.push(category);
  }
  if (startDate) {
    query += ` AND date >= ?`;
    params.push(startDate);
  }
  if (endDate) {
    query += ` AND date <= ?`;
    params.push(endDate);
  }

  db.all(query, params, (err, rows) => {
    if (err) res.status(400).json({ error: err.message });
    else res.json(rows);
  });
});

app.post('/transactions', (req, res) => {
  const { date, description, category, amount } = req.body;

  db.get(`SELECT type FROM categories WHERE name = ?`, [category], (err, row) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!row) return res.status(400).json({ error: 'Category not found' });

    const finalAmount = row.type === 'expense' ? -Math.abs(amount) : Math.abs(amount);

    const query = `INSERT INTO transactions (date, description, category, amount) VALUES (?, ?, ?, ?)`;
    db.run(query, [date, description, category, finalAmount], function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ id: this.lastID, amount: finalAmount });
    });
  });
});


app.delete('/transactions/:id', (req, res) => {
  const { id } = req.params;
  db.run(`DELETE FROM transactions WHERE id = ?`, [id], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});


app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
