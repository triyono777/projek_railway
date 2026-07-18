# Praktek Railway - Deploy Backend + Postgres (Pertemuan 6)

Backend Express sederhana + database Postgres, deploy ke Railway pakai **Railway CLI**.

## Endpoint

| Method | Path      | Fungsi                       |
|--------|-----------|------------------------------|
| GET    | `/`       | Cek service hidup            |
| GET    | `/health` | Cek koneksi database         |
| GET    | `/notes`  | List catatan                 |
| POST   | `/notes`  | Tambah catatan `{ "text": "..." }` |

## Jalankan Lokal

```bash
npm install
cp .env.example .env      # isi DATABASE_URL
npm start
```

## Deploy ke Railway (CLI)

1. Install & login:
   ```bash
   npm i -g @railway/cli
   railway login
   ```
2. Init project di folder ini:
   ```bash
   railway init
   ```
3. Tambah database Postgres:
   ```bash
   railway add          # pilih PostgreSQL
   ```
4. Sambungkan `DATABASE_URL` (Railway sediakan variabelnya otomatis dari service Postgres). Cek:
   ```bash
   railway variables
   ```
5. Deploy:
   ```bash
   railway up
   ```
6. Buat domain publik & uji:
   ```bash
   railway domain
   railway logs         # pantau log
   ```

## Uji Endpoint

```bash
curl https://<domain>.up.railway.app/health
curl -X POST https://<domain>.up.railway.app/notes \
  -H "Content-Type: application/json" -d '{"text":"halo cloud"}'
curl https://<domain>.up.railway.app/notes
```

## Catatan Sering Gagal Deploy

- Port **wajib** baca `process.env.PORT` (sudah di `index.js`).
- `DATABASE_URL` belum di-set di service.
- Start command salah — sini pakai `npm start`.
- Lupa buat tabel di db cloud (di sini auto lewat `init()`).
- Jangan commit `.env` / secret ke repo publik.
