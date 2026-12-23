# Suitmedia Ideas (Tes Frontend)

Halaman list "Ideas" dengan header fixed, banner parallax, filter sort dan show-per-page, serta pagination.

## Fitur

- Header fixed: sembunyi saat scroll ke bawah, muncul lagi saat scroll ke atas dengan background sedikit transparan (rgba 255 255 255 0.82 + blur). Menu aktif mengikuti halaman (Ideas).
- Banner: image dari config/CMS (`VITE_BANNER_IMAGE_URL`), area miring di bawah dibuat lewat `clip-path` sehingga image tidak perlu diedit. Parallax antara image dan teks memakai kecepatan berbeda.
- List post: sort Newest/Oldest, show per page 10/20/50, pagination dengan info "Showing x - y of total".
- State (page, size, sort) disimpan di URL query sehingga bertahan saat refresh, bisa di-share, dan tombol back browser bekerja.
- Thumbnail rasio 4:3 konsisten, `loading="lazy"`, judul maksimal 3 baris dengan ellipsis, fallback ke `placeholder.svg` bila URL gambar gagal dimuat.
- Proxy `/api` ke `https://suitmedia-backend.suitdev.com` lewat Vite dev server. Untuk produksi tersedia `vercel.json` dan `public/_redirects` (Netlify); build produksi memakai `VITE_API_BASE` langsung ke API karena backend mengizinkan CORS `*`.

## Demo

- Repository: https://gitlab.com/IniEyyy/project-test-ideas
- Mirror: https://github.com/IniEyyy/project-test-ideas
- Deployment (GitLab Pages): https://project-test-ideas-6e6a29.gitlab.io/
- Deployment (GitHub Pages): https://inieyyy.github.io/project-test-ideas/

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:5173

## Build

```bash
npm run build
```

Build produksi (langsung ke API):

```bash
VITE_API_BASE=https://suitmedia-backend.suitdev.com/api npm run build
```

Pipeline `.gitlab-ci.yml` menjalankan build di atas lalu mempublikasikan `dist` ke GitLab Pages setiap push ke `main`.

## Catatan API

Backend mewajibkan header `Accept: application/json`, tanpa itu respons 405 "Backend accept only json communication". Host gambar di data API (`assets.suitdev.com`) saat ini mengembalikan 403 AccessDenied, jadi kartu memakai placeholder sebagai fallback.
