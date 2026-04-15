# Planning Pembuatan Project Backend Bun

## Tujuan

Buat project backend baru di folder ini menggunakan Bun sebagai runtime utama. Project ini menjadi API server sederhana yang memakai ElysiaJS untuk routing, Drizzle untuk akses database, dan MySQL sebagai database utama.

## Teknologi yang Digunakan

- **Bun**: Runtime JavaScript/TypeScript untuk menjalankan project dan mengelola dependency.
- **ElysiaJS**: Framework web ringan untuk Bun untuk membangun API (routing, middleware).
- **Drizzle**: ORM TypeScript untuk schema, query, dan migration yang type-safe.
- **MySQL**: Database relasional untuk penyimpanan data aplikasi.

## Scope Pekerjaan (High-Level)

1. Inisialisasi project Bun.
2. Pasang dependency utama: ElysiaJS, Drizzle, dan MySQL driver.
3. Siapkan konfigurasi environment untuk koneksi database.
4. Buat setup server dan route dasar (health check).
5. Buat setup Drizzle + schema awal + migration workflow.
6. Tambahkan dokumentasi cara menjalankan project.

## Kriteria Selesai

- Server bisa dijalankan dan endpoint dasar tersedia.
- Konfigurasi DB via environment variable.
- Schema dan migration Drizzle siap dipakai.
- Dokumentasi cukup untuk dilanjutkan implementasi fitur berikutnya.
