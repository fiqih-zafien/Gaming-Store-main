# FRYN.COM — Static Demo (Portfolio Preview)

Versi **demo statis** dari aplikasi marketplace gaming Laravel `Gaming-Store`, dipisahkan ke folder `static-demo/` agar bisa di-deploy ke Vercel tanpa backend, database, auth, atau build step.

Demo ini hanya untuk **preview visual/portfolio**. Semua data adalah dummy, dan transaksi/pembelian tidak berfungsi.

---

## Fitur Demo

- **Halaman statis** yang mengikuti desain, layout, warna, typography, responsivitas, dan visual identity asli.
- **Data dummy realistis** (kategori, produk, seller, review, user) dari `DEMO_DATA`.
- **Interaksi frontend yang aktif:**
  - Navigasi halaman (direct URL & link internal)
  - Mobile menu
  - Pencarian produk (`?q=`)
  - Filter kategori (`?category=`) dan tipe produk (`?type=account|ingame|topup`)
  - Sorting produk (harga/urutan popularitas)
  - Galeri & detail produk dinamis (`?slug=`)
  - Kuantitas & harga total di halaman detail
  - Toast feedback untuk aksi yang dinonaktifkan

- **Fitur yang dinonaktifkan (hanya feedback/statik):**
  - Login / register (form tidak mengirim data, muncul nota demo)
  - Pembelian, checkout, top-up wallet
  - Chat seller, negosiasi, coin flip
  - CRUD produk, upload gambar, moderasi admin, verifikasi seller
  - Data dinamis dari server

---

## Struktur Folder

```
static-demo/
├── index.html              # Halaman utama (home)
├── vercel.json             # Konfigurasi header cache Vercel
├── README.md
├── pages/
│   ├── browse.html         # Browse semua game/kategori
│   ├── login.html          # Halaman login (preview)
│   ├── register.html       # Halaman register (preview)
│   ├── products/
│   │   └── index.html      # Listing produk + filter/sort/search
│   └── product/
│       └── index.html      # Detail produk (?slug=...)
└── assets/
    ├── css/app.css         # CSS hasil build Tailwind
    ├── js/
    │   ├── app.js          # Axios/library bundle
    │   ├── demo.js         # Interaksi demo
    │   ├── demo-data.js    # Dummy data
    │   └── render.js       # Render produk/detail/review
    └── images/             # Banner, icon, kategori, produk
```

---

## Cara Menjalankan Secara Lokal

Demo adalah file statis, jadi cukup layani folder `static-demo` dengan web server statis apa pun:

**Opsi 1 — Python**

```bash
cd static-demo
python -m http.server 8080
```

Buka <http://localhost:8080>

**Opsi 2 — Node (serve / http-server)**

```bash
cd static-demo
npx serve -l 8080
```

**Opsi 3 — Laragon / Nginx**

Arahkan document root ke folder `static-demo`, lalu buka `http://localhost/static-demo/`.

> Catatan: Karena link memakai path absolut (`/assets/...`, `/pages/...`), server harus menyajikan `static-demo` sebagai root. Jangan akses langsung `file://` karena path absolut tidak cocok.

---

## Cara Deploy ke Vercel

1. Masuk ke dashboard Vercel dan klik **Add New → Project**.
2. Import repository GitHub `Gaming-Store` (atau unggah folder `static-demo` sebagai project terpisah).
3. Pada pengaturan project, set:
   - **Root Directory**: `static-demo`
   - **Framework Preset**: **Other** (tidak ada build)
   - **Build Command**: *(kosong)*
   - **Output Directory**: `.` (root `static-demo`)
   - **Install Command**: *(kosong)*
4. Deploy. Vercel akan menyajikan `index.html` di root dan halaman statis lainnya.

Karena tidak ada `build`, Vercel langsung memakai file yang ada. `vercel.json` hanya menambah header `Cache-Control` untuk asset di `/assets/*`.

### Alternatif deploy statis lain
- **Netlify**: Drag & drop folder `static-demo` ke Netlify, atau set publish directory ke `static-demo`.
- **GitHub Pages / Cloudflare Pages**: Publish isi folder `static-demo`.

---

## Catatan Teknis

- **Tidak menyentuh Laravel utama**: Sumber asli (`resources/views`, `routes`, `app`, `database`) tetap utuh. Demo ini adalah salinan HTML/CSS/JS statis yang terpisah.
- **Path absolut**: Semua link dan asset memakai path absolut agar cocok untuk direct URL dan hosting statis.
- **Asset eksternal**: Google Fonts, Remixicon, Flowbite, dan FontAwesome dimuat dari CDN.
- **Fallback gambar**: Beberapa ikon/kategori memakai fallback gradient/emoji jika asset tersimpan tidak lengkap.
- **CSS tambahan**: `assets/css/demo.css` (dihasilkan oleh Vite + Tailwind dari `tailwind/demo.css`) menyediakan utility Tailwind yang tidak tersedia di `app.css` asli — mis. `lg:grid-cols-[240px_1fr]`, `z-[100]`, `xl:grid-cols-4` — yang diperlukan agar layout filter sidebar dan daftar produk tidak rusak/menumpuk. Untuk meregenerate: `npx vite build` di dalam folder `static-demo`.
- **Query parameters**: Halaman produk membaca `?q=`, `?category=`, `?type=`, dan `?slug=` dari URL sehingga URL langsung bisa dibagikan.

---

## URL Halaman

| Halaman | URL |
| --- | --- |
| Home | `/` atau `/index.html` |
| Browse kategori | `/pages/browse.html` |
| Produk (semua) | `/pages/products/index.html` |
| Produk per kategori | `/pages/products/index.html?category=mobile-legends` |
| Produk per tipe | `/pages/products/index.html?type=topup` |
| Cari produk | `/pages/products/index.html?q=diamond` |
| Detail produk | `/pages/product/index.html?slug=akun-mobile-legends-mythic-200-hero` |
| Login | `/pages/login.html` |
| Register | `/pages/register.html` |
