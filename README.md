# Praktek Railway - Catatan Sederhana + MySQL (Pertemuan 6)

Aplikasi catatan (Express) + database **MySQL**, deploy ke Railway pakai **Railway CLI**.

Live demo: https://api-production-d2b8.up.railway.app

## Endpoint

| Method | Path      | Fungsi                              |
|--------|-----------|-------------------------------------|
| GET    | `/`       | Frontend web catatan (UI)           |
| GET    | `/api`    | Cek service hidup (JSON)            |
| GET    | `/health` | Cek koneksi database                |
| GET    | `/notes`  | List catatan                        |
| POST   | `/notes`  | Tambah catatan `{ "text": "..." }`  |

## Jalankan Lokal

```bash
npm install
cp .env.example .env      # isi MYSQL_URL
npm start
```

## Deploy ke Railway (CLI) — Langkah yang Dipakai

Asumsi sudah `railway login`.

1. Buat project:
   ```bash
   railway init --name projek-railway
   ```
2. Tambah database MySQL (pilih Database > MySQL):
   ```bash
   railway add
   ```
3. Buat service backend bernama `api`:
   ```bash
   railway add --service api
   ```
4. Sambungkan `MYSQL_URL` backend ke database (reference variable):
   ```bash
   railway variables --service api --set 'MYSQL_URL=${{MySQL.MYSQL_URL}}'
   ```
5. Deploy kode:
   ```bash
   railway up --service api
   ```
6. Buat domain publik. PENTING: target port harus sama dengan port app.
   Railway inject `PORT` (biasanya `8080`), jadi pakai `--port 8080`:
   ```bash
   railway domain --service api --port 8080
   ```
7. Pantau log:
   ```bash
   railway logs --service api
   ```

## Uji Endpoint

```bash
URL=https://<domain>.up.railway.app
curl $URL/health
curl -X POST $URL/notes -H "Content-Type: application/json" -d '{"text":"halo cloud"}'
curl $URL/notes
```

## Catatan Sering Gagal Deploy

- Port **wajib** baca `process.env.PORT` (sudah di `index.js`). Jika app listen 8080, domain juga harus target port 8080 — kalau beda hasilnya `502`.
- `MYSQL_URL` belum di-referensikan ke service backend.
- Start command salah — di sini pakai `npm start`.
- Lupa buat tabel di db cloud (di sini auto lewat `init()`).
- Free plan punya limit resource — jangan buat service/DB dobel.
- Jangan commit `.env` / secret ke repo publik.
