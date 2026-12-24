# Setup Guide — GitHub Profile README (`anuryansyah/anuryansyah`)

Repo ini **standalone** (terpisah total dari project `portfolio`) dan menghasilkan 14 file SVG Punch UI (`dark` + `light`) yang otomatis diperbarui setiap hari oleh GitHub Actions.

## 1. Buat Repo Profil GitHub
1. Buat repository publik baru dengan nama persis sama seperti username GitHub: **`anuryansyah`** (`github.com/anuryansyah/anuryansyah`).
2. Pastikan visibility **Public** agar tampil di halaman profil GitHub.

## 2. Push Folder Ini ke Repo Tersebut
```bash
git init
git add .
git commit -m "feat: punch ui github profile readme"
git branch -M main
git remote add origin https://github.com/anuryansyah/anuryansyah.git
git push -u origin main
```

## 3. (Opsional tapi Disarankan) Tambah `GH_TOKEN` untuk Heatmap Live
Token bawaan `GITHUB_TOKEN` di GitHub Actions tidak bisa membaca *contribution calendar* lengkap 12 bulan via GraphQL. Jika ingin heatmap otomatis update setiap hari:
1. Buat Personal Access Token (Classic) di **GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)**.
2. Centang scope minimal: **`read:user`** saja.
3. Simpan di repo `anuryansyah`: **Settings → Secrets and variables → Actions → New repository secret**.
   - Name: `GH_TOKEN`
   - Value: *(paste token)*
4. Buka tab **Actions → Update GitHub Profile README SVGs → Run workflow** untuk tes pertama kali.

## 4. Perintah Lokal
- Generate dengan data live GitHub:
  ```bash
  node scripts/generate-svgs.mjs
  ```
- Generate offline pakai snapshot bawaan (sama seperti desain Wonder):
  ```bash
  node scripts/generate-svgs.mjs --fallback
  ```
- Edit teks profil, bio, link portfolio, atau daftar 2 repo unggulan langsung di objek `CONFIG` pada `scripts/generate-svgs.mjs`.
