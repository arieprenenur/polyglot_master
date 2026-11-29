# Polyglot Master + GoSpeak AI

> **UPDATE v10 (29 Nov 2026) — GoSpeak LEBIH RINGAN & HEMAT KUOTA:**
> - **Jawaban singkat jadi bawaan**: gaya respons GoSpeak default sekarang `concise`, dan batas token keluaran turun dari rata 800 menjadi 350 (concise) / 500 (tutor) / 650 (detail) — jawaban lebih cepat selesai dan tidak mengoceh.
> - **Riwayat percakapan dibatasi**: yang dikirim ke Gemini hanya konteks sesi + 10 giliran terakhir di GoSpeak (14 di Mode Chat), jadi tiap request tetap kecil walau percakapan panjang.
> - **Timeout 25 detik**: request yang menggantung diputus otomatis dengan pesan jelas, bukan berputar tanpa akhir.
> - **Fallback kuota 429**: bila Gemini 3.8 Flash kena limit 429, aplikasi langsung pindah ke `gemini-3.5-flash-lite` (jatah harian jauh lebih besar) dan tetap memakai Lite selama 1 jam masa jeda kuota.
> - Tetap termasuk semua perbaikan v9: **indikator status API Key** (`Belum Diisi` / `Tersimpan–Belum Dites` / `AKTIF` / `ERROR` + penyebab), **tombol Tes Koneksi**, perbaikan anti-perkenalan GoSpeak (error `INTRO_LOOP`), dan **Panel Diagnostik**.
> - **Service worker v10**: cache bernama `polyglot-master-v10`, HTML network-first agar redeploy tidak tertahan cache lama. Pastikan `sw.js` di root ikut ter-upload.
> - Setelah upload v10 ke GitHub/Vercel: buka situs, cek Panel Diagnostik harus menampilkan "Build v10", bersihkan cache & riwayat lama sekali bila perlu, lalu Tes Koneksi API Key sampai status AKTIF.
>

Aplikasi belajar 9 bahasa: Inggris (IELTS), Jerman (Goethe), Perancis (DELF), Jepang (JLPT), Mandarin (HSK), Italia (CILS), Spanyol (DELE), Korea (TOPIK), dan Arab (Fusha). Isinya bootcamp 15 hari, kurikulum grammar, flashcard, simulasi listening & reading, Writing Lab AI, dan GoSpeak AI Voice Call. Aplikasi ini PWA statis (satu file index.html + folder assets/), bisa diinstal, dan siap dimonetisasi dengan Google AdSense.

File README ini berisi panduan lengkap instalasi yang sama seperti di Area Pemilik (#owner) di dalam aplikasi: struktur project, cara upload ke GitHub, cara deploy di Vercel, cara mengganti Publisher ID AdSense di ADSENSE_CONFIG, dan cara membuat ads.txt. Ikuti Langkah 1 sampai 6 secara berurutan.

## Struktur Project (WAJIB persis seperti ini)

```
polyglot-master/          <- root repo GitHub
  index.html              <- file utama (semua kode + ADSENSE_CONFIG), di ROOT repo
  sw.js                   <- salinan assets/sw.js, di ROOT (untuk PWA offline)
  ads.txt                 <- template, ganti pub-XXXXXXXXXXXXXXXX nanti (Langkah 5)
  README.md               <- file ini (panduan GitHub + Vercel)
  assets/                 <- folder ini WAJIB ikut, sejajar dengan index.html
    manifest.webmanifest
    sw.js
    tailwind-play.js
    lucide.min.js
    icon-192.png
    icon-512.png
    apple-touch-icon.png
```

Di mana folder assets berada? Folder assets/ berada SEJAJAR (bersebelahan) dengan index.html, bukan di dalam file HTML-nya. Di repo GitHub posisinya juga harus persis sama: index.html dan folder assets/ sama-sama di root repo. Tidak boleh assets masuk ke folder lain, dan tidak boleh index.html masuk ke dalam assets.

> PENTING: Mengunduh index.html SAJA tidak menyertakan folder assets/. File HTML dan folder assets adalah dua hal terpisah: tanpa folder assets/, manifest PWA, ikon, Tailwind, dan Lucide akan 404 (tidak ditemukan), tampilan bisa berantakan dan aplikasi tidak bisa diinstal. Selalu pakai paket lengkap (.zip) dari Area Pemilik, lalu unggah SELURUH isinya.

## Langkah 1 - Siapkan File Aplikasi

1. Unduh paket lengkap (.zip) dari Area Pemilik (#owner) di aplikasi, lalu ekstrak di komputermu.
2. Periksa hasil ekstrak: index.html sejajar dengan folder assets/ (plus sw.js, ads.txt, dan README.md di root yang sama), persis seperti struktur di atas. Total isi paket ada 11 file: index.html, sw.js (root), ads.txt, README.md, dan 7 file di dalam assets/.
3. index.html tidak bisa berdiri sendiri - folder assets/ berisi manifest PWA, ikon, dan library yang wajib ikut.

Penting soal PWA: file PWA (manifest, ikon, dan terutama sw.js) harus bisa diakses dari root domain yang sama dengan index.html. Karena itu salin assets/sw.js menjadi sw.js di root repo (di dalam paket .zip, salinan root ini sudah disediakan). Tanpa itu, situs tetap bisa dibuka, tetapi tawaran "Instal aplikasi" dan mode offline penuh tidak aktif.

## Langkah 2 - Upload ke GitHub

1. Masuk ke github.com, klik "New repository". Beri nama, misalnya polyglot-master, pilih Public, lalu "Create repository".
2. Cara termudah: di halaman repo kosong, klik "uploading an existing file", lalu seret SEMUA isi paket ini sekaligus: index.html, sw.js, ads.txt, README.md, DAN seluruh folder assets/. Klik "Commit changes".
3. Atau lewat terminal/Git di komputermu:

```bash
git init
git add .
git commit -m "Polyglot Master + GoSpeak AI"
git branch -M main
git remote add origin https://github.com/USERNAME/polyglot-master.git
git push -u origin main
```

Ganti USERNAME dengan nama pengguna GitHub-mu.

4. Setelah terunggah, periksa struktur repo di GitHub: index.html harus berada di paling luar (root repo), bersebelahan dengan folder assets/, bukan di dalam folder tambahan.

## Langkah 3 - Deploy di Vercel

1. Masuk ke vercel.com dan login memakai akun GitHub-mu.
2. Klik "Add New -> Project", lalu Import repo polyglot-master yang baru kamu buat.
3. Di layar konfigurasi: Framework Preset pilih "Other". Build Command dan Output Directory kosongkan saja - ini situs statis, tidak ada proses build.
4. Klik "Deploy". Dalam waktu sekitar satu menit situsmu online di alamat seperti polyglot-master.vercel.app, sudah HTTPS otomatis (syarat PWA dan AdSense).
5. Domain sendiri (opsional): di dashboard proyek Vercel buka "Settings -> Domains", tambahkan domainmu, lalu ikuti arahan DNS yang ditampilkan Vercel.
6. Seterusnya otomatis: setiap kali kamu mengubah file di GitHub (commit/push), Vercel langsung men-deploy ulang versi terbaru. Tidak ada upload manual lagi.

## Langkah 4 - Pasang AdSense dari Backend (Kode): Ganti Pub ID di ADSENSE_CONFIG

Tidak ada formulir Publisher ID di halaman publik, dan pengunjung tidak melihat menu AdSense di navigasi utama. Publisher ID dan ID slot kamu tanam SATU KALI di dalam kode, di blok ADSENSE_CONFIG yang berada di bagian paling atas file index.html (cari teks GANTI_DI_SINI). Bentuknya seperti ini:

```js
window.ADSENSE_CONFIG = {
  publisherId: "ca-pub-XXXXXXXXXXXXXXXX", // <- GANTI_DI_SINI: Publisher ID AdSense kamu
  slots: {
    leaderboard: "", // <- GANTI_DI_SINI: ID slot iklan atas halaman (angka saja)
    sidebar: "",     // <- GANTI_DI_SINI: ID slot iklan sidebar desktop (angka saja)
    infeed: ""       // <- GANTI_DI_SINI: ID slot iklan bawah konten (angka saja)
  },
  autoAds: false // true = muat skrip AdSense untuk Auto Ads
};
```

Langkah-langkahnya:

1. Daftar di Google AdSense, tambahkan situsmu (domain vercel.app atau domain custom-mu), dan tunggu proses peninjauan selesai.
2. Setelah disetujui, di dashboard AdSense buka "Iklan -> Menurut unit iklan -> Iklan Display" dan buat 3 unit iklan responsif. Beri nama misalnya "Leaderboard", "Sidebar", dan "Bawah Konten". Catat ID slot (deretan angka) masing-masing dan Publisher ID-mu (format ca-pub-XXXXXXXXXXXXXXXX).
3. Buka file index.html di GitHub, klik ikon pensil (Edit), tekan Ctrl+F dan cari GANTI_DI_SINI. Ganti publisherId dengan Publisher ID-mu dan isi ketiga slots dengan ID slot tadi (angka saja, tanpa tanda kutip tambahan di luar yang sudah ada).
4. Klik "Commit changes". Vercel otomatis men-deploy ulang - sekitar satu menit kemudian ketiga posisi iklan (atas halaman, sidebar desktop, bawah konten) menayangkan unit iklanmu untuk SEMUA pengunjung.
5. Ingin iklan otomatis tambahan dari Google? Ubah autoAds menjadi true dan aktifkan Auto Ads di dashboard AdSense.

Selama kode masih placeholder (XXXX): semua slot iklan disembunyikan, jadi pengunjung tidak melihat kotak iklan kosong dan tidak tahu-menahu soal pengaturan ini.

Perlu jujur: slot yang siap bukan jaminan iklan langsung tayang atau menghasilkan. Penayangan bergantung pada persetujuan AdSense, jumlah kunjungan, dan kebijakan Google. Jangan pernah mengklik iklanmu sendiri.

## Langkah 5 - Pasang ads.txt di Root Domain

Setelah AdSense disetujui, buat file bernama ads.txt di ROOT repo (sejajar index.html) berisi satu baris berikut. Di dalam paket .zip, file ads.txt template ini sudah disediakan - kamu tinggal mengganti isinya. Kalau membuat manual di GitHub: klik "Add file -> Create new file", beri nama ads.txt, lalu tempel baris ini:

```
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```

Ganti bagian pub-XXXXXXXXXXXXXXXX dengan Publisher ID-mu - perhatikan: di ads.txt ditulis TANPA awalan "ca-" (jadi pub-..., bukan ca-pub-...).

Commit & push file itu, tunggu deploy Vercel selesai, lalu buka domainmu.com/ads.txt (ganti dengan domain aslimu, contoh: polyglot-master.vercel.app/ads.txt) di browser untuk memastikan barisnya sudah tampil.

## Langkah 6 - Checklist Sebelum Tayang

- [ ] Situs bisa dibuka lewat HTTPS di domain Vercel atau domain custom-mu.
- [ ] index.html + folder assets/ lengkap terunggah - manifest dan ikon tidak error 404.
- [ ] sw.js ada di root domain (salinan dari assets/sw.js) agar instalasi PWA & mode offline penuh bekerja.
- [ ] ADSENSE_CONFIG di index.html sudah diganti dengan Publisher ID & ID slot aslimu, lalu ter-commit.
- [ ] ads.txt terpasang di root domain setelah AdSense disetujui.
- [ ] Kebijakan Privasi bisa dibuka pengunjung dari tautan di bawah halaman (salah satu syarat AdSense).
- [ ] Uji instal PWA: buka situs di Chrome Android, menu titik tiga -> "Instal aplikasi".

## Catatan PWA

sw.js harus bisa diakses dari root domain yang sama dengan index.html agar tawaran "Instal aplikasi" dan mode offline aktif. Karena itu paket ini menyertakan sw.js dua kali: di dalam assets/ dan di root.

## Catatan: Kunci AI Gemini Bukan Pengaturan Backend

Kunci Gemini tidak ditanam di kode dan tidak diatur dari Area Pemilik. Setiap pelajar memasukkan kunci gratisnya sendiri lewat tombol "Atur Kunci AI" di Writing Lab & GoSpeak (kunci dibuat di Google AI Studio, menu "Get API key"), dan kunci itu hanya tersimpan di browser pelajar tersebut - jadi fitur AI tetap bisa dipakai tanpa membuka pengaturan pemilik ke publik.

## Update Berikutnya

Untuk mengubah apa pun nanti (termasuk mengganti Pub ID atau ID slot AdSense): edit file terkait langsung di GitHub, klik "Commit changes", dan Vercel akan men-deploy ulang secara otomatis. Tidak perlu upload ulang paket dari awal.
