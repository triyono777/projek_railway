# Praktek Railway - Catatan Sederhana + MySQL (Pertemuan 6)

Backend Express sederhana (aplikasi catatan) + database **MySQL**, deploy ke Railway pakai **Railway CLI**.

## Endpoint

| Method | Path      | Fungsi                              |
|--------|-----------|-------------------------------------|
| GET    | `/`       | Cek service hidup                   |
| GET    | `/health` | Cek koneksi database                |
| GET    | `/notes`  | List catatan                        |
| POST   | `/notes`  | Tambah catatan `{ "text": "..." }`  |

## Jalankan Lokal

```bash
npm install
cp .env.example .env      # isi MYSQL_URL
npm start
```

## Deploy ke Railway (CLI)

Asumsi sudah `railway login`.

1. Init project di folder ini:
   ```bash
   railway init
   ```
2. Tambah database MySQL:
   ```bash
   railway add --database mysql
   ```
3. Hubungkan service backend ke database. Railway MySQL menyediakan variabel `MYSQL_URL`. Referensikan ke service backend:
   ```bash
   # via dashboard: Variables > Add Reference > MYSQL_URL
   # atau cek variabel yang ada:
   railway variables
   ```
4. Deploy kode:
   ```bash
   railway up
   ```
5. Buat domain publik & pantau log:
   ```bash
   railway domain
   railway logs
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
- `MYSQL_URL` belum di-referensikan ke service backend.
- Start command salah — di sini pakai `npm start`.
- Lupa buat tabel di db cloud (di sini auto lewat `init()`).
- Jangan commit `.env` / secret ke repo publik.
