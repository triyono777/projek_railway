const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

// Railway inject PORT & DATABASE_URL lewat env. WAJIB baca dari env.
const port = process.env.PORT || 3000;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Buat tabel saat start (praktek sederhana; produksi pakai migrasi)
async function init() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS notes (
      id SERIAL PRIMARY KEY,
      text TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT now()
    )
  `);
}

app.get("/", (_req, res) => {
  res.json({ ok: true, service: "railway-praktek" });
});

// Health + cek koneksi DB
app.get("/health", async (_req, res) => {
  try {
    const r = await pool.query("SELECT now()");
    res.json({ ok: true, db_time: r.rows[0].now });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get("/notes", async (_req, res) => {
  const r = await pool.query("SELECT * FROM notes ORDER BY id DESC");
  res.json(r.rows);
});

app.post("/notes", async (req, res) => {
  const text = (req.body?.text || "").trim();
  if (!text) return res.status(400).json({ error: "field 'text' wajib" });
  const r = await pool.query(
    "INSERT INTO notes (text) VALUES ($1) RETURNING *",
    [text]
  );
  res.status(201).json(r.rows[0]);
});

init()
  .then(() => app.listen(port, () => console.log(`listening on ${port}`)))
  .catch((err) => {
    console.error("init gagal:", err.message);
    process.exit(1);
  });
