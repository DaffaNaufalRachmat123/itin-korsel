# itin-korsel

Peta itinerary Korea Selatan 25–31 Maret 2027 dengan rute harian, foto destinasi, budget, dan sinkronisasi manual dari Google Sheets. Rute bawaan bisa ditampilkan tanpa meminta rute baru ke Google Routes.

## Deploy ke Vercel dari GitHub

1. Di Vercel, pilih **Add New → Project**, lalu **Import** repository `DaffaNaufalRachmat123/itin-korsel`.
2. Pilih preset **Other**. Biarkan Root Directory dan Build Command pada pengaturan default (proyek ini tidak memerlukan build).
3. Pilih **Deploy**. Setelah repository terhubung, push ke `main` akan memicu deployment produksi; push ke branch lain dapat membuat Preview Deployment.

Browser key Google Maps ada di `cherry-blossom-2027.html`; tidak perlu environment variable untuk Maps. Key terlihat di GitHub dan di browser. Batasi HTTP referrer ke domain deployment dan aktifkan hanya API yang dipakai di Google Cloud.

Google Sheet yang sekarang dipakai dibaca melalui akses Viewer tanpa login. Untuk sheet privat, atur `GOOGLE_SHEETS_CLIENT_EMAIL` dan `GOOGLE_SHEETS_PRIVATE_KEY` di Vercel, lalu beri service account akses Viewer. Endpoint sinkronisasi sendiri tidak mewajibkan login, jadi jangan gunakan sheet privat yang isinya tidak boleh dilihat pengunjung situs tanpa menambahkan proteksi akses.

## Pengembangan lokal

Jalankan `npx vercel dev` dari root proyek. Jika memakai pembatasan HTTP referrer, izinkan `http://localhost:3000/*` untuk pengembangan.

Data jalur rel dan pejalan kaki bersumber dari [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL). Geometri bawaan tidak menyatakan jadwal transit sudah terverifikasi.
