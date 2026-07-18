const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Railway inject PORT & MYSQL_URL lewat env. WAJIB baca dari env.
const port = process.env.PORT || 3000;
const dbUrl = process.env.MYSQL_URL || process.env.DATABASE_URL;

const pool = mysql.createPool(dbUrl);

// Buat tabel saat start (praktek sederhana; produksi pakai migrasi)
async function init() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS notes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      text TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

app.get("/api", (_req, res) => {
  res.json({ ok: true, service: "railway-praktek", db: "mysql" });
});

// Health + cek koneksi DB
app.get("/health", async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT NOW() AS now");
    res.json({ ok: true, db_time: rows[0].now });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get("/notes", async (_req, res) => {
  const [rows] = await pool.query("SELECT * FROM notes ORDER BY id DESC");
  res.json(rows);
});

app.post("/notes", async (req, res) => {
  const text = (req.body?.text || "").trim();
  if (!text) return res.status(400).json({ error: "field 'text' wajib" });
  const [result] = await pool.query(
    "INSERT INTO notes (text) VALUES (?)",
    [text]
  );
  const [rows] = await pool.query("SELECT * FROM notes WHERE id = ?", [result.insertId]);
  res.status(201).json(rows[0]);
});

init()
  .then(() => app.listen(port, () => console.log(`listening on ${port}`)))
  .catch((err) => {
    console.error("init gagal:", err.message);
    process.exit(1);
  });
