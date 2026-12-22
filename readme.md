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
- **Built-In Synth Audio + Custom MP3:** Ready-to-use Web Audio API effects (BGM, drumroll, and winner fanfare) with optional local audio uploads.
- **3 Candy-Light Themes:** Choose between *Sky Pop*, *Berry Indigo*, and *Mint Fizz* with smooth transitions and confetti effects.
- **Bilingual UI (ID / EN):** Switch instantly between Indonesian and English directly from the header.
- **Projector & Mobile Friendly:** Fluid typography built to stay legible from afar, fullscreen toggle synced with `Esc`, and responsive layouts for tablets and phones.
- **Auto Image Compression:** Prize images are automatically resized before saving to keep browser storage light.
- **CSV Export & JSON Backup:** Export winner reports to `.csv` and save/restore full event setups via `.json` when switching devices.

### How to Use

1. **Via Web (GitHub Pages):** Open the live demo link in any modern browser and click **Settings** in the top-right corner to configure the event name, prizes, and participants.
2. **Offline Mode:** Clone or download this repository, then double-click `index.html` to run it directly in your browser. Press the fullscreen icon or `F11` for stage display.

### Data Storage

All event data, prize images, and draw results are stored locally in the browser's `localStorage` (`lucky_draw_studio_v2`). No data is sent to any external server. Use **Settings → Audio & Backup → Export/Import Backup (.json)** to transfer setups between laptops.

---

## Bahasa Indonesia

Aplikasi undian *doorprize* berbasis web yang ringan, **zero-build** (tanpa `npm`, *framework*, maupun *database*). Dirancang dengan ukuran teks besar yang tetap jelas terbaca dari jauh di layar proyektor, sekaligus responsif saat dibuka di ponsel.

### Fitur Utama

- **Multi-Pemenang Sekaligus:** Atur 1 hadiah untuk beberapa pemenang sekaligus dalam tampilan *grid card* yang tegas dan mudah dibaca di proyektor.
- **Reroll Satuan (Tidak Hadir):** Jika salah satu pemenang tidak ada di tempat, cukup klik **Reroll** pada kartu tersebut tanpa mengulang pemenang lain. Nama yang dilewati otomatis ditandai gugur/tidak hadir.
- **Input Peserta Massal:** *Copy-paste* langsung daftar peserta dari Excel atau Google Sheets (format `Nama - Divisi` atau 2 kolom terpisah *tab*).
- **Audio Bawaan + Kustom:** Dilengkapi efek suara *Web Audio Synthesizer* (*BGM*, *drumroll*, dan *fanfare* kemenangan) serta opsi unggah file `.mp3` lokal.
- **3 Tema Cerah Segar:** Pilihan tema *Sky Pop*, *Berry Indigo*, dan *Mint Fizz* dengan animasi transisi halus dan efek konfeti.
- **Dwi-Bahasa (ID / EN):** Ganti bahasa antarmuka secara instan antara Bahasa Indonesia dan Bahasa Inggris lewat tombol di header.
- **Siap Proyektor & Responsif Mobile:** Ukuran teks adaptif agar terlihat dari jauh, tombol *fullscreen* yang sinkron dengan `Esc`, serta tata letak rapi di layar tablet maupun HP.
- **Kompresi Gambar Otomatis:** Foto hadiah otomatis diperkecil resolusinya agar hemat penyimpanan browser.
- **Export CSV & Backup JSON:** Unduh rekap pemenang ke format `.csv`, serta *export/import* seluruh konfigurasi acara ke file `.json` untuk pindah perangkat.

### Cara Menggunakan

1. **Langsung via Web (GitHub Pages):** Buka tautan demo di browser modern, lalu klik **Pengaturan** di pojok kanan atas untuk mengisi nama acara, hadiah, dan daftar peserta.
2. **Offline di Laptop:** Clone atau unduh repositori ini, lalu klik dua kali `index.html`. Tekan ikon *fullscreen* atau `F11` untuk tampilan panggung.

### Penyimpanan Data

Seluruh data acara, foto hadiah, dan hasil undian disimpan secara lokal di `localStorage` browser (`lucky_draw_studio_v2`). Data tidak dikirim ke server mana pun. Gunakan **Pengaturan → Audio & Backup → Export/Import Backup (.json)** jika ingin memindahkan data ke laptop lain.

---

## Project Structure / Struktur Proyek

```text
lucky-draw-studio/
├── index.html   # Page structure & settings modal
├── style.css    # Candy-light themes, projector typography, & responsive layout
├── app.js       # Draw logic, reroll, audio synth, image compression, i18n, & backup
└── README.md
```

## Tech Stack

- HTML5
- CSS3 (Custom Properties, Grid, Fluid `clamp()` Typography, Media Queries)
- Vanilla JavaScript (ES6+, Web Audio API, Canvas API, Fullscreen API, LocalStorage)