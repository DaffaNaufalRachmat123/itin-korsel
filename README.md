# itin-korsel

Peta itinerary Korea Selatan 25–31 Maret 2027 dengan rute harian, foto destinasi, budget, dan sinkronisasi manual dari Google Sheets. Rute bawaan bisa ditampilkan tanpa meminta rute baru ke Google Routes.

## Deploy ke Vercel dari GitHub

1. Di Vercel, pilih **Add New → Project**, lalu **Import** repository `DaffaNaufalRachmat123/itin-korsel`.
2. Pilih preset **Other**. Biarkan Root Directory dan Build Command pada pengaturan default (proyek ini tidak memerlukan build).
3. Tambahkan environment variable `GOOGLE_MAPS_API_KEY` untuk **Production** (juga **Preview** jika dibutuhkan). Gunakan browser key dan batasi HTTP referrer ke domain deployment di Google Cloud. Key tetap terlihat di browser karena Google Maps JavaScript API membutuhkannya, tetapi tidak disimpan di Git.
4. Pilih **Deploy**. Setelah repository terhubung, push ke `main` akan memicu deployment produksi; push ke branch lain dapat membuat Preview Deployment.

Google Sheet yang sekarang dipakai dibaca melalui akses Viewer tanpa login. Untuk sheet privat, atur `GOOGLE_SHEETS_CLIENT_EMAIL` dan `GOOGLE_SHEETS_PRIVATE_KEY` di Vercel, lalu beri service account akses Viewer. Endpoint sinkronisasi sendiri tidak mewajibkan login, jadi jangan gunakan sheet privat yang isinya tidak boleh dilihat pengunjung situs tanpa menambahkan proteksi akses.

## Pengembangan lokal

Salin `.env.example` ke `.env.local`, isi Google Maps key, lalu jalankan `npx vercel dev` dari root proyek. Izinkan `http://localhost:3000/*` pada pembatasan HTTP referrer untuk key pengembangan.

Data jalur rel dan pejalan kaki bersumber dari [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL). Geometri bawaan tidak menyatakan jadwal transit sudah terverifikasi.
