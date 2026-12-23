# Draw Studio — Live Event Doorprize

[English](#-english) • [Bahasa Indonesia](#-bahasa-indonesia)

🔗 **Live Demo:** `https://asbeale.github.io/lucky-draw-studio/`

---

## English

A lightweight, **zero-build** web application for live doorprize raffles (no `npm`, frameworks, or database required). Designed to be clearly readable from a distance on projectors while staying clean and responsive on mobile devices.

### Features

- **Multi-Winner Draws:** Assign multiple winners to a single prize in a bright, projector-friendly card grid.
- **Single-Slot Reroll:** If a selected winner is absent, click **Reroll** on that card without resetting the other winners. Skipped names are marked as absent automatically.
- **Bulk Participant Import:** Copy and paste directly from Excel or Google Sheets (`Name - Department` or tab-separated columns).
- **Search & Filter in Settings:** Quickly filter prizes (by name or `#` index) and participants (by name, department, or status) directly inside the **Settings** tabs.
- **Full Edit & Manual Status Control:** Edit prize details (name, winner quota, replace/remove photo) and participant info (name, department) via clean modal forms, or manually change any participant's status (`Active`, `Absent`, or `Won` with prize assignment).
- **Interactive Spotlight Tour:** Built-in 11-step guided walkthrough (lightbulb button in the header) with keyboard arrow navigation (`←` / `→`). Pulses gently for first-time visitors.
- **Zoomable Prize Preview (Lightbox):** Click the prize image on the main stage to open a full-size popup preview for the audience. Press `Esc` or click outside to close.
- **Built-In Synth Audio + Custom MP3:** Ready-to-use Web Audio API effects (BGM with auto-ducking during drumrolls, drumroll, and winner fanfare) with optional local audio uploads.
- **3 Candy-Light Themes & Confetti:** Choose between *Sky Pop*, *Berry Indigo*, and *Mint Fizz* with smooth transitions and click-to-dismiss confetti (~7s duration).
- **Bilingual UI (ID / EN):** Switch instantly between Indonesian and English directly from the header.
- **Projector & Mobile Friendly:** Fluid typography built to stay legible from afar, fullscreen toggle synced with `Esc`, and responsive layouts for tablets and phones.
- **Auto Image Compression:** Prize images are automatically resized before saving to keep browser storage light.
- **Excel-Ready CSV Export & JSON Backup:** Export winner and absent reports to `.csv` (UTF-8 BOM with `sep=;` for clean Excel columns) and save/restore full event setups via `.json` when switching devices.

### How to Use

1. **Via Web (GitHub Pages):** Open the live demo link in any modern browser and click **Settings** in the top-right corner to configure the event name, prizes, and participants.
2. **Offline Mode:** Clone or download this repository, then double-click `index.html` to run it directly in your browser. Press the fullscreen icon or `F11` for stage display.

### Data Storage

All event data, prize images, and draw results are stored locally in the browser's `localStorage` (`lucky_draw_studio_v2`, plus `lucky_draw_tour_seen_v1` for the onboarding tour state). No data is sent to any external server. Use **Settings → Audio & Backup → Export/Import Backup (.json)** to transfer setups between laptops.

---

## Bahasa Indonesia

Aplikasi undian *doorprize* berbasis web yang ringan, **zero-build** (tanpa `npm`, *framework*, maupun *database*). Dirancang dengan ukuran teks besar yang tetap jelas terbaca dari jauh di layar proyektor, sekaligus responsif saat dibuka di ponsel.

### Fitur Utama

- **Multi-Pemenang Sekaligus:** Atur 1 hadiah untuk beberapa pemenang sekaligus dalam tampilan *grid card* yang tegas dan mudah dibaca di proyektor.
- **Reroll Satuan (Tidak Hadir):** Jika salah satu pemenang tidak ada di tempat, cukup klik **Reroll** pada kartu tersebut tanpa mengulang pemenang lain. Nama yang dilewati otomatis ditandai gugur/tidak hadir.
- **Input Peserta Massal:** *Copy-paste* langsung daftar peserta dari Excel atau Google Sheets (format `Nama - Divisi` atau 2 kolom terpisah *tab*).
- **Pencarian di Menu Pengaturan:** Cari dan filter daftar hadiah (berdasarkan nama atau nomor `#`) serta daftar peserta (berdasarkan nama, divisi, atau status) langsung di dalam tab **Pengaturan**.
- **Edit Lengkap & Ubah Status Manual:** Perbarui detail hadiah (nama, kuota pemenang, ganti/hapus foto) dan data peserta (nama, divisi) lewat modal edit, serta ubah status peserta secara manual (`Aktif`, `Gugur`, atau `Menang` lengkap dengan pilihan hadiahnya).
- **Panduan Interaktif (Spotlight Tour):** Tersedia tur panduan 11 langkah (ikon lampu di header) dengan dukungan tombol panah keyboard (`←` / `→`) yang otomatis berkedip halus bagi pengunjung pertama kali.
- **Preview Foto Hadiah (Lightbox):** Klik foto hadiah di panggung utama untuk menampilkan versi pop-up besar agar detail hadiah terlihat jelas oleh audiens. Tekan `Esc` atau klik di luar gambar untuk menutup.
- **Audio Bawaan + Kustom:** Dilengkapi efek suara *Web Audio Synthesizer* (*BGM* yang otomatis mengecil saat *drumroll*, efek *drumroll*, dan *fanfare* kemenangan) serta opsi unggah file `.mp3` lokal.
- **3 Tema Cerah Segar & Konfeti:** Pilihan tema *Sky Pop*, *Berry Indigo*, dan *Mint Fizz* dengan animasi transisi halus serta efek konfeti (±7 detik) yang bisa dihentikan lebih cepat dengan klik layar.
- **Dwi-Bahasa (ID / EN):** Ganti bahasa antarmuka secara instan antara Bahasa Indonesia dan Bahasa Inggris lewat tombol di header.
- **Siap Proyektor & Responsif Mobile:** Ukuran teks adaptif agar terlihat dari jauh, tombol *fullscreen* yang sinkron dengan `Esc`, serta tata letak rapi di layar tablet maupun HP.
- **Kompresi Gambar Otomatis:** Foto hadiah otomatis diperkecil resolusinya agar hemat penyimpanan browser.
- **Export CSV Ramah Excel & Backup JSON:** Unduh rekap pemenang dan peserta tidak hadir ke format `.csv` (UTF-8 BOM dengan `sep=;` agar kolom langsung rapi di Excel), serta *export/import* seluruh konfigurasi acara ke file `.json` untuk pindah perangkat.

### Cara Menggunakan

1. **Langsung via Web (GitHub Pages):** Buka tautan demo di browser modern, lalu klik **Pengaturan** di pojok kanan atas untuk mengisi nama acara, hadiah, dan daftar peserta.
2. **Offline di Laptop:** Clone atau unduh repositori ini, lalu klik dua kali `index.html`. Tekan ikon *fullscreen* atau `F11` untuk tampilan panggung.

### Penyimpanan Data

Seluruh data acara, foto hadiah, dan hasil undian disimpan secara lokal di `localStorage` browser (`lucky_draw_studio_v2`, serta `lucky_draw_tour_seen_v1` untuk status panduan interaktif). Data tidak dikirim ke server mana pun. Gunakan **Pengaturan → Audio & Backup → Export/Import Backup (.json)** jika ingin memindahkan data ke laptop lain.

---

## Project Structure / Struktur Proyek

```text
lucky-draw-studio/
├── index.html   # Page structure, settings modal, edit sub-modals, lightbox, & tour overlay
├── style.css    # Candy-light themes, projector typography, combobox/search, & responsive layout
├── app.js       # Draw logic, reroll, audio synth, image compression, search, tour, i18n, & backup
└── README.md