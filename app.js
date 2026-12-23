const STORAGE_KEY = 'lucky_draw_studio_v2';
const TOUR_SEEN_KEY = 'lucky_draw_tour_seen_v1';

let state = {
  webName: 'DRAW STUDIO',
  eventName: 'Live Doorprize Event',
  theme: 'sky', // 'sky' | 'obsidian' | 'aurora'
  lang: 'id',   // 'id' | 'en'
  prizes: [],
  participants: [],
  selectedPrizeId: null
};

let isSpinning = false;
let bgmPlaying = false;

// State sementara untuk sub-modal edit & pencarian
let editingPrizeId = null;
let editingPrizePendingImage = null; // null = tidak diubah, '' = hapus, dataURL = baru
let editingPartId = null;
let pendingWinPartId = null;
let prizeModalQuery = '';
let participantModalQuery = '';

// ==========================================
// 0. KAMUS BAHASA (ID / EN)
// ==========================================
const I18N = {
  id: {
    activeLabel: 'Aktif:',
    poolTitle: 'Sisa peserta aktif yang belum menang/gugur',
    bgmTitle: 'Musik Latar',
    exportCsvTitle: 'Unduh Rekap Pemenang',
    btnSetup: '⚙️ Pengaturan',
    prevPrizeTitle: 'Hadiah Sebelumnya',
    nextPrizeTitle: 'Hadiah Berikutnya',
    noPrizeOpt: 'Belum ada hadiah',
    noPrizeName: 'Belum Ada Hadiah',
    noPrizeDesc: 'Buka menu Pengaturan untuk menambahkan hadiah dan daftar peserta.',
    quotaZero: '0 Pemenang',
    quotaText: (n) => `Kuota ${n} Pemenang`,
    winnerCountShort: (n) => `${n} pemenang`,
    drawnSuffix: ' • Sudah diundi',
    statusDrawn: 'Pemenang terpilih. Klik "Reroll" pada kartu jika pemenang tidak hadir.',
    statusReady: 'Siap diundi. Tekan tombol Mulai Undian di bawah.',
    btnSpinStart: 'MULAI UNDIAN',
    btnSpinRunning: 'MENGUNDI...',
    btnSpinDone: 'SUDAH DIUNDI',
    participantFallback: 'Peserta',
    slotLabel: (n) => `Slot #${n}`,
    btnReroll: '↻ Reroll (Tidak Hadir)',
    btnReset: 'Reset',
    btnDelete: 'Hapus',
    btnEdit: 'Edit',
    btnCancel: 'Batal',
    btnRemoveImg: 'Hapus Foto',
    phSearchPrize: 'Cari nama hadiah...',
    phSearchParticipant: 'Cari nama, divisi, atau status...',
    noMatchPrize: 'Hadiah tidak ditemukan.',
    noMatchParticipant: 'Peserta tidak ditemukan.',
    editPrizeTitle: 'Edit Hadiah',
    editPrizeSubtitle: 'Perbarui nama, kuota pemenang, atau foto hadiah.',
    lblEditPrizeImage: 'Ganti Foto Hadiah (Opsional)',
    editPartTitle: 'Edit Peserta',
    editPartSubtitle: 'Perbarui nama atau divisi / keterangan peserta.',
    lblPartName: 'Nama Peserta',
    lblPartDept: 'Divisi / Keterangan (Opsional)',
    selectPrizeWinTitle: 'Pilih Hadiah Pemenang',
    selectPrizeWinSubtitle: (name) => `Pilih hadiah yang dimenangkan oleh "${name}".`,
    lblSelectPrize: 'Hadiah yang Dimenangkan',
    modalTitle: 'Pengaturan Acara',
    modalSubtitle: 'Semua data tersimpan lokal di browser. Gunakan Backup JSON untuk pindah perangkat.',
    tabEvent: 'Acara & Tema',
    tabPrizes: 'Hadiah',
    tabParticipants: 'Peserta',
    tabData: 'Audio & Backup',
    lblWebName: 'Nama Brand / Label Web',
    lblEventName: 'Nama Event / Acara',
    lblTheme: 'Tema Tampilan',
    themeSkyDesc: 'Biru segar & putih',
    themeIndigoDesc: 'Ungu permen cerah',
    themeMintDesc: 'Toska segar & bersih',
    btnSaveEvent: 'Simpan Perubahan',
    lblPrizeName: 'Nama Hadiah',
    phPrizeName: 'Contoh: Smart TV 43 Inch / Voucher',
    lblWinnerCount: 'Jumlah Pemenang',
    lblPrizeImage: 'Foto Hadiah (Otomatis dikompresi)',
    btnAddPrize: '+ Tambah Hadiah',
    lblBulkParticipants: 'Paste dari Excel / Sheets (1 baris = 1 orang)',
    phBulkParticipants: 'Andi Pratama - IT\nSiti Rahma - Finance\nBudi Santoso - HRGA',
    btnAddParticipants: '+ Tambahkan Peserta',
    btnResetStatuses: 'Reset Status',
    btnClearParticipants: 'Hapus Semua',
    audioHeading: 'Audio Kustom (Opsional)',
    audioHint: 'Secara default aplikasi sudah memakai efek suara synth bawaan. Unggah file MP3 lokal hanya jika ingin menggantinya.',
    lblBgm: 'Musik Latar (BGM)',
    lblDrum: 'Suara Drumroll',
    lblWin: 'Suara Pemenang',
    backupHeading: 'Backup & Pindah Perangkat (.JSON)',
    backupHint: 'Simpan seluruh konfigurasi, foto hadiah, dan daftar peserta ke satu file untuk dipindahkan ke laptop lain.',
    btnExportJson: '📥 Export Backup (.json)',
    btnImportJson: '📤 Import Backup (.json)',
    statusAvail: 'Aktif',
    statusWonShort: 'Menang',
    statusWon: (prize) => `Menang (${prize})`,
    statusAbsent: 'Gugur',
    confirmRemoveWinnerStatus: (name, prize) => `"${name}" tercatat menang "${prize}". Ubah status dan keluarkan dari daftar pemenang hadiah tersebut?`,
    alertNoPrizeForWin: 'Tambahkan hadiah terlebih dahulu sebelum mengubah status ke Menang.',
    statsLine: (t, a, w, ab) => `Total: ${t} • Aktif: ${a} • Menang: ${w} • Tidak Hadir: ${ab}`,
    fsEnter: 'Mode Layar Penuh',
    fsExit: 'Keluar Layar Penuh (Esc)',
    fsBlocked: 'Browser tidak mengizinkan mode layar penuh otomatis.',
    alertStorageFull: 'Memori browser penuh. Kurangi ukuran atau jumlah foto hadiah, lalu gunakan Export Backup.',
    alertNoParticipants: 'Tidak ada peserta aktif yang tersisa.',
    confirmShortPool: (rem, draw) => `Peserta aktif tersisa ${rem} orang. Lanjutkan mengundi ${draw} pemenang?`,
    alertNoBackupPool: 'Tidak ada peserta cadangan yang tersisa.',
    confirmReroll: (name, slot) => `Tandai "${name}" tidak hadir (gugur) dan undi ulang slot #${slot}?`,
    confirmResetPrize: (name) => `Reset undian "${name}"?`,
    alertAdded: (n) => `Berhasil menambahkan ${n} peserta baru.`,
    confirmResetAll: 'Kembalikan status semua peserta menjadi Aktif dan kosongkan hasil undian?',
    confirmClearAll: 'Hapus seluruh daftar peserta?',
    alertNoCsv: 'Belum ada data pemenang untuk diekspor.',
    alertBackupOk: 'Backup berhasil dipulihkan!',
    alertBackupErr: 'File backup tidak valid atau rusak.',
    csvHeaders: ['No', 'Nama Hadiah', 'Nama Pemenang', 'Divisi/Keterangan', 'Status'],
    csvWon: 'Menang',
    csvAbsent: 'Tidak Hadir',
    tourBtnTitle: 'Panduan Singkat',
    tourSkip: 'Lewati',
    tourPrev: 'Sebelumnya',
    tourNext: 'Lanjut',
    tourDone: 'Selesai',
    tourSteps: [
      { target: '#btnStartTour', title: '1. Tombol Panduan Interaktif', desc: 'Klik ikon lampu ini kapan saja untuk mengulang panduan. Anda juga bisa memakai tombol panah kiri/kanan di keyboard untuk berpindah langkah.' },
      { target: '#poolPillTitle', title: '2. Indikator Sisa Peserta Aktif', desc: 'Menampilkan jumlah peserta yang masih memenuhi syarat untuk diundi. Nama yang sudah menang atau ditandai gugur otomatis tidak ikut terundi lagi.' },
      { target: '#btnToggleLang', title: '3. Ganti Bahasa (ID / EN)', desc: 'Ubah seluruh teks aplikasi antara Bahasa Indonesia dan English dalam satu klik. Pengaturan bahasa otomatis tersimpan di browser.' },
      { target: '#btnToggleBgm', title: '4. Musik Latar (BGM)', desc: 'Nyalakan atau matikan musik latar saat acara berlangsung. Volume BGM otomatis mengecil saat drumroll undian berputar, dan bisa diganti MP3 sendiri di menu Pengaturan.' },
      {
        target: '#btnOpenSetup',
        title: '5. Pusat Pengaturan & Data',
        desc: `Semua persiapan acara terbagi dalam 4 tab:
          <ul>
            <li><strong>Acara & Tema:</strong> Nama event dan warna tampilan.</li>
            <li><strong>Hadiah:</strong> Tambah, cari, edit, atur kuota, dan foto.</li>
            <li><strong>Peserta:</strong> Paste dari Excel, cari, edit nama, dan ubah status.</li>
            <li><strong>Audio & Backup:</strong> Unggah MP3 dan ekspor/impor JSON.</li>
          </ul>`
      },
      { target: '#btnFullscreen', title: '6. Mode Layar Penuh', desc: 'Sangat disarankan saat menampilkan undian di proyektor atau TV besar agar antarmuka terlihat bersih tanpa address bar browser. Tekan Esc untuk keluar.' },
      { target: '.prize-nav', title: '7. Pilih Hadiah yang Diundi', desc: 'Gunakan panah kiri/kanan atau dropdown di tengah untuk berpindah hadiah. Hadiah yang sudah selesai diundi akan otomatis diberi tanda centang (✓).' },
      { target: '.prize-img-box', title: '8. Preview Foto Hadiah (Zoom)', desc: 'Jika hadiah memiliki foto, klik kotak gambar ini untuk menampilkan versi pop-up besar (lightbox) agar detail hadiah terlihat jelas oleh audiens.' },
      { target: '.prize-info', title: '9. Info Kuota & Status Hadiah', desc: 'Memantau jumlah kuota pemenang untuk hadiah yang aktif sekaligus status apakah hadiah tersebut masih siap diundi atau sudah memiliki pemenang.' },
      {
        target: '#btnSpin',
        title: '10. Mulai Undian & Reroll',
        desc: `Mulai mengundi seluruh slot pemenang sekaligus lengkap dengan drumroll dan konfeti.
          <ul>
            <li>Klik layar mana saja untuk menghentikan konfeti lebih cepat.</li>
            <li>Gunakan tombol <strong>Reroll</strong> di kartu jika pemenang tidak hadir.</li>
          </ul>`
      },
      { target: '#btnExportCsv', title: '11. Export Rekap ke Excel', desc: 'Setelah acara selesai, klik tombol ini untuk mengunduh laporan lengkap berisi daftar pemenang dan peserta tidak hadir dalam format CSV yang langsung rapi dibuka di Excel.' }
    ]
  },
  en: {
    activeLabel: 'Active:',
    poolTitle: 'Remaining eligible participants',
    bgmTitle: 'Background Music',
    exportCsvTitle: 'Download Winners Report',
    btnSetup: '⚙️ Settings',
    prevPrizeTitle: 'Previous Prize',
    nextPrizeTitle: 'Next Prize',
    noPrizeOpt: 'No prizes yet',
    noPrizeName: 'No Prizes Added',
    noPrizeDesc: 'Open Settings to add prizes and your participant list.',
    quotaZero: '0 Winners',
    quotaText: (n) => `${n} Winner${n > 1 ? 's' : ''}`,
    winnerCountShort: (n) => `${n} winner${n > 1 ? 's' : ''}`,
    drawnSuffix: ' • Drawn',
    statusDrawn: 'Winners locked in. Click "Reroll" on any card if a winner is absent.',
    statusReady: 'Ready to draw. Press Start Draw below.',
    btnSpinStart: 'START DRAW',
    btnSpinRunning: 'DRAWING...',
    btnSpinDone: 'ALREADY DRAWN',
    participantFallback: 'Participant',
    slotLabel: (n) => `Slot #${n}`,
    btnReroll: '↻ Reroll (Absent)',
    btnReset: 'Reset',
    btnDelete: 'Delete',
    btnEdit: 'Edit',
    btnCancel: 'Cancel',
    btnRemoveImg: 'Remove Photo',
    phSearchPrize: 'Search prize name...',
    phSearchParticipant: 'Search name, department, or status...',
    noMatchPrize: 'No matching prizes found.',
    noMatchParticipant: 'No matching participants found.',
    editPrizeTitle: 'Edit Prize',
    editPrizeSubtitle: 'Update prize name, winner quota, or photo.',
    lblEditPrizeImage: 'Replace Prize Image (Optional)',
    editPartTitle: 'Edit Participant',
    editPartSubtitle: 'Update participant name or department / notes.',
    lblPartName: 'Participant Name',
    lblPartDept: 'Department / Notes (Optional)',
    selectPrizeWinTitle: 'Select Winning Prize',
    selectPrizeWinSubtitle: (name) => `Choose the prize won by "${name}".`,
    lblSelectPrize: 'Prize Won',
    modalTitle: 'Event Settings',
    modalSubtitle: 'All data is stored locally in your browser. Use JSON Backup to move across devices.',
    tabEvent: 'Event & Theme',
    tabPrizes: 'Prizes',
    tabParticipants: 'Participants',
    tabData: 'Audio & Backup',
    lblWebName: 'Brand / Web Label',
    lblEventName: 'Event Name',
    lblTheme: 'Color Theme',
    themeSkyDesc: 'Fresh sky blue & white',
    themeIndigoDesc: 'Bright candy indigo',
    themeMintDesc: 'Crisp mint & white',
    btnSaveEvent: 'Save Changes',
    lblPrizeName: 'Prize Name',
    phPrizeName: 'e.g. Smart TV 43 Inch / Gift Voucher',
    lblWinnerCount: 'Number of Winners',
    lblPrizeImage: 'Prize Image (Auto-compressed)',
    btnAddPrize: '+ Add Prize',
    lblBulkParticipants: 'Paste from Excel / Sheets (1 line = 1 person)',
    phBulkParticipants: 'Alex Rivera - Engineering\nMaya Chen - Finance\nJordan Lee - Ops',
    btnAddParticipants: '+ Add Participants',
    btnResetStatuses: 'Reset Statuses',
    btnClearParticipants: 'Clear All',
    audioHeading: 'Custom Audio (Optional)',
    audioHint: 'Built-in synth effects are enabled by default. Upload local MP3 files only if you want to replace them.',
    lblBgm: 'Background Music (BGM)',
    lblDrum: 'Drumroll Sound',
    lblWin: 'Winner Fanfare',
    backupHeading: 'Backup & Transfer (.JSON)',
    backupHint: 'Save all settings, prize images, and participant lists into one file to move to another laptop.',
    btnExportJson: '📥 Export Backup (.json)',
    btnImportJson: '📤 Import Backup (.json)',
    statusAvail: 'Active',
    statusWonShort: 'Won',
    statusWon: (prize) => `Won (${prize})`,
    statusAbsent: 'Absent',
    confirmRemoveWinnerStatus: (name, prize) => `"${name}" is listed as a winner for "${prize}". Change status and remove them from that prize?`,
    alertNoPrizeForWin: 'Add a prize first before changing a participant status to Won.',
    statsLine: (t, a, w, ab) => `Total: ${t} • Active: ${a} • Won: ${w} • Absent: ${ab}`,
    fsEnter: 'Enter Fullscreen',
    fsExit: 'Exit Fullscreen (Esc)',
    fsBlocked: 'Browser blocked automatic fullscreen mode.',
    alertStorageFull: 'Browser storage is full. Reduce image sizes/count and use Export Backup.',
    alertNoParticipants: 'No active participants remaining.',
    confirmShortPool: (rem, draw) => `Only ${rem} active participant(s) left. Proceed drawing ${draw} winner(s)?`,
    alertNoBackupPool: 'No remaining participants available for a reroll.',
    confirmReroll: (name, slot) => `Mark "${name}" as absent and reroll slot #${slot}?`,
    confirmResetPrize: (name) => `Reset draw results for "${name}"?`,
    alertAdded: (n) => `Added ${n} new participant(s).`,
    confirmResetAll: 'Reset all participant statuses back to Active and clear draw results?',
    confirmClearAll: 'Delete the entire participant list?',
    alertNoCsv: 'No winner data available to export yet.',
    alertBackupOk: 'Backup restored successfully!',
    alertBackupErr: 'Backup file is invalid or corrupted.',
    csvHeaders: ['No', 'Prize Name', 'Winner Name', 'Department/Notes', 'Status'],
    csvWon: 'Won',
    csvAbsent: 'Absent',
    tourBtnTitle: 'Quick Tour',
    tourSkip: 'Skip',
    tourPrev: 'Back',
    tourNext: 'Next',
    tourDone: 'Done',
    tourSteps: [
      { target: '#btnStartTour', title: '1. Interactive Tour Button', desc: 'Click this lightbulb icon anytime to replay this guide. You can also navigate using Left/Right arrow keys.' },
      { target: '#poolPillTitle', title: '2. Remaining Active Pool', desc: 'Displays how many participants are still eligible for the draw. Winners and absent entries are automatically excluded.' },
      { target: '#btnToggleLang', title: '3. Language Switch (ID / EN)', desc: 'Toggle the entire interface between Bahasa Indonesia and English with one click. Your preference is saved locally.' },
      { target: '#btnToggleBgm', title: '4. Background Music (BGM)', desc: 'Turn background music on or off during the event. It automatically ducks when the drumroll plays, and can be replaced with custom MP3s in Settings.' },
      {
        target: '#btnOpenSetup',
        title: '5. Event Settings & Data',
        desc: `Manage everything across 4 tabs:
          <ul>
            <li><strong>Event & Theme:</strong> Event title and color theme.</li>
            <li><strong>Prizes:</strong> Add, search, edit, set quotas, and upload photos.</li>
            <li><strong>Participants:</strong> Bulk paste from Excel, search, edit info, and status.</li>
            <li><strong>Audio & Backup:</strong> Custom MP3s and JSON backup.</li>
          </ul>`
      },
      { target: '#btnFullscreen', title: '6. Fullscreen Mode', desc: 'Recommended when presenting on a projector or large TV so the stage stays clean without browser toolbars. Press Esc to exit.' },
      { target: '.prize-nav', title: '7. Select Active Prize', desc: 'Use the left/right arrows or the dropdown menu to switch prizes. Prizes that have already been drawn display a checkmark (✓).' },
      { target: '.prize-img-box', title: '8. Zoomable Prize Photo', desc: 'When a prize has an image, click this box to open a large lightbox preview so the audience can see the details clearly.' },
      { target: '.prize-info', title: '9. Quota & Prize Status', desc: 'Shows how many winners will be drawn for the selected prize and whether it is ready to draw or already completed.' },
      {
        target: '#btnSpin',
        title: '10. Start Draw & Reroll',
        desc: `Draw all winner slots at once with drumroll and confetti.
          <ul>
            <li>Click anywhere on screen to dismiss confetti early.</li>
            <li>Use <strong>Reroll</strong> on any card if a winner is absent.</li>
          </ul>`
      },
      { target: '#btnExportCsv', title: '11. Export Report to Excel', desc: 'Download the complete winners and absent list as an Excel-ready CSV file once the draw wraps up.' }
    ]
  }
};

function t(key, ...args) {
  const dict = I18N[state.lang] || I18N.id;
  const val = dict[key];
  return typeof val === 'function' ? val(...args) : val;
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.getElementById('btnToggleLang').textContent = state.lang.toUpperCase();

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });

  document.getElementById('btnStartTour').title = t('tourBtnTitle');
  document.getElementById('poolPillTitle').title = t('poolTitle');
  document.getElementById('btnToggleBgm').title = t('bgmTitle');
  document.getElementById('btnExportCsv').title = t('exportCsvTitle');
  document.getElementById('btnPrevPrize').title = t('prevPrizeTitle');
  document.getElementById('btnNextPrize').title = t('nextPrizeTitle');
  document.getElementById('inputPrizeName').placeholder = t('phPrizeName');
  document.getElementById('inputBulkParticipants').placeholder = t('phBulkParticipants');
  document.getElementById('searchPrizeModal').placeholder = t('phSearchPrize');
  document.getElementById('searchParticipantModal').placeholder = t('phSearchParticipant');
  syncFullscreenIcon();
}

// ==========================================
// 1. AUDIO ENGINE
// ==========================================
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.customBgm = null;
    this.customDrum = null;
    this.customWin = null;
    this.drumInterval = null;
    this.bgmInterval = null;
  }

  ensureCtx() {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  setCustomAudio(type, file) {
    if (!file) return;
    const audio = new Audio(URL.createObjectURL(file));
    if (type === 'bgm') {
      audio.loop = true;
      audio.volume = 0.35;
      this.customBgm = audio;
    } else if (type === 'drum') {
      audio.loop = true;
      this.customDrum = audio;
    } else if (type === 'win') {
      this.customWin = audio;
    }
  }

  toggleBgm() {
    this.ensureCtx();
    bgmPlaying = !bgmPlaying;
    document.getElementById('btnToggleBgm').textContent = bgmPlaying ? '🔊 BGM On' : '🎵 BGM Off';
    if (bgmPlaying) {
      if (this.customBgm) this.customBgm.play();
      else this.startSynthBgm();
    } else {
      if (this.customBgm) this.customBgm.pause();
      this.stopSynthBgm();
    }
  }

  duckBgm(duck) {
    if (this.customBgm && bgmPlaying) this.customBgm.volume = duck ? 0.08 : 0.35;
  }

  startSynthBgm() {
    this.stopSynthBgm();
  
    // C4=261.63, E4=329.63, F4=349.23, G4=392.00, A4=440.00, B4=493.88
    // A3=220.00, C5=523.25, F3=174.61
    const sequence = [
      // Cmaj7 (naik turun)
      261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 261.63, null,
      261.63, 329.63, 392.00, 493.88, 392.00, 329.63, null,   null,
  
      // Am (A3 - C4 - E4 - A4)
      220.00, 261.63, 329.63, 440.00, 329.63, 261.63, 220.00, null,
      220.00, 261.63, 329.63, 440.00, 329.63, 261.63, null,   null,
  
      // F (F3 - A3 - C4 - F4) lalu variasi A3 - C4 - F4
      174.61, 220.00, 261.63, 349.23, 261.63, 220.00, 174.61, null,
      220.00, 261.63, 349.23, 261.63, 220.00, null,   null,   null
    ];
  
    let step = 0;
    this.bgmInterval = setInterval(() => {
      if (!bgmPlaying || isSpinning) return;
      const freq = sequence[step % sequence.length];
      if (freq !== null) {
        this.playTone(freq, 0.28, 'triangle', 0.045);
      }
      step++;
    }, 260); // 260ms biar alur arpeggionya enak & nggak kecepetan/kelambatan
  }

  stopSynthBgm() {
    if (this.bgmInterval) clearInterval(this.bgmInterval);
  }

  startDrumroll() {
    this.ensureCtx();
    this.duckBgm(true);
    if (this.customDrum) {
      this.customDrum.currentTime = 0;
      this.customDrum.play();
      return;
    }
    let toggle = false;
    this.drumInterval = setInterval(() => {
      this.playTone(toggle ? 140 : 175, 0.055, 'sawtooth', 0.09);
      toggle = !toggle;
    }, 65);
  }

  stopDrumroll() {
    if (this.customDrum) {
      this.customDrum.pause();
      this.customDrum.currentTime = 0;
    }
    if (this.drumInterval) {
      clearInterval(this.drumInterval);
      this.drumInterval = null;
    }
    this.duckBgm(false);
  }

  playWinFanfare() {
    this.ensureCtx();
    if (this.customWin) {
      this.customWin.currentTime = 0;
      this.customWin.play();
      return;
    }
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      setTimeout(() => this.playTone(freq, 0.35, 'triangle', 0.16), idx * 75);
    });
  }

  playLockTick() {
    this.ensureCtx();
    this.playTone(880, 0.1, 'sine', 0.15);
  }

  playTone(freq, duration, type = 'sine', volume = 0.1) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }
}

const sound = new SoundEngine();

// ==========================================
// 2. KONFETI (Durasi Lama + Klik untuk Tutup)
// ==========================================
let confettiAnimId = null;
let confettiDismissHandler = null;

function stopConfetti() {
  if (confettiAnimId) {
    cancelAnimationFrame(confettiAnimId);
    confettiAnimId = null;
  }
  const canvas = document.getElementById('confettiCanvas');
  if (canvas) {
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  }
  if (confettiDismissHandler) {
    document.removeEventListener('pointerdown', confettiDismissHandler);
    confettiDismissHandler = null;
  }
}

function launchConfetti() {
  stopConfetti();

  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#0ea5e9', '#ff7a00', '#10b981', '#f43f5e', '#6366f1', '#38bdf8'];
  const pieces = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    w: Math.random() * 9 + 5,
    h: Math.random() * 5 + 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: Math.random() * 2.5 + 2,
    vx: Math.random() * 3 - 1.5,
    rot: Math.random() * 360,
    vRot: Math.random() * 7 - 3.5
  }));

  const maxFrames = 420; // ±7 detik di layar 60Hz
  let frames = 0;

  confettiDismissHandler = () => stopConfetti();
  setTimeout(() => {
    if (confettiAnimId) {
      document.addEventListener('pointerdown', confettiDismissHandler);
    }
  }, 150);

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;

      if (p.y > canvas.height + 20 && frames < maxFrames - 90) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    frames++;
    if (frames < maxFrames) {
      confettiAnimId = requestAnimationFrame(animate);
    } else {
      stopConfetti();
    }
  }
  animate();
}

// ==========================================
// 3. STORAGE & IMAGE COMPRESSION
// ==========================================
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    alert(t('alertStorageFull'));
  }
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      state = { ...state, ...JSON.parse(raw) };
    } catch (e) {}
  }
  if (!state.selectedPrizeId && state.prizes.length > 0) {
    state.selectedPrizeId = state.prizes[0].id;
  }
  applyTheme(state.theme || 'sky');
  applyLanguage();
}

function applyTheme(theme) {
  state.theme = theme;
  document.body.setAttribute('data-theme', theme);
  document.querySelectorAll('.theme-card').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.themeChoice === theme);
  });
}

function compressImage(file, maxWidth = 480, quality = 0.75) {
  return new Promise((resolve) => {
    if (!file) return resolve('');
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, maxWidth / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// ==========================================
// 4. LOGIKA UNDIAN & REROLL
// ==========================================
function getAvailableParticipants() {
  return state.participants.filter(p => p.status === 'available');
}

function getActivePrize() {
  return state.prizes.find(p => p.id === state.selectedPrizeId) || null;
}

function pickRandom(pool) {
  return pool[Math.floor(Math.random() * pool.length)];
}

async function startMainDraw() {
  const prize = getActivePrize();
  if (!prize || isSpinning) return;

  const available = getAvailableParticipants();
  if (available.length === 0) return alert(t('alertNoParticipants'));

  const drawCount = Math.min(prize.winnerCount, available.length);
  if (drawCount < prize.winnerCount && !confirm(t('confirmShortPool', available.length, drawCount))) {
    return;
  }

  isSpinning = true;
  updateSpinButtonState();
  sound.startDrumroll();

  const poolCopy = [...available];
  const chosen = [];
  for (let i = 0; i < drawCount; i++) {
    const idx = Math.floor(Math.random() * poolCopy.length);
    chosen.push(poolCopy.splice(idx, 1)[0]);
  }

  renderWinnerSlots(prize.winnerCount, [], true);
  const slotEls = document.querySelectorAll('.winner-slot');

  const shuffleTimer = setInterval(() => {
    slotEls.forEach((el, idx) => {
      if (!el.classList.contains('locked') && idx < drawCount) {
        const sample = pickRandom(available);
        el.querySelector('.slot-name').textContent = sample.name;
        el.querySelector('.slot-dept').textContent = sample.dept || t('participantFallback');
      }
    });
  }, 60);

  for (let i = 0; i < drawCount; i++) {
    await new Promise(r => setTimeout(r, i === 0 ? 1900 : 600));
    const winner = chosen[i];
    winner.status = 'won';
    winner.prizeWon = prize.name;

    const card = slotEls[i];
    card.classList.remove('shuffling');
    card.classList.add('locked');
    card.querySelector('.slot-name').textContent = winner.name;
    card.querySelector('.slot-dept').textContent = winner.dept || t('participantFallback');
    sound.playLockTick();
  }

  clearInterval(shuffleTimer);
  sound.stopDrumroll();
  sound.playWinFanfare();
  launchConfetti();

  prize.winners = chosen.map(w => w.id);
  isSpinning = false;
  saveState();
  renderAll();
}

async function rerollSingleSlot(slotIndex) {
  const prize = getActivePrize();
  if (!prize || isSpinning) return;

  const available = getAvailableParticipants();
  if (available.length === 0) return alert(t('alertNoBackupPool'));

  const oldWinnerId = prize.winners[slotIndex];
  const oldWinner = state.participants.find(p => p.id === oldWinnerId);
  if (oldWinner) {
    if (!confirm(t('confirmReroll', oldWinner.name, slotIndex + 1))) return;
    oldWinner.status = 'absent';
    oldWinner.prizeWon = '';
  }

  isSpinning = true;
  updateSpinButtonState();
  sound.startDrumroll();

  const card = document.querySelectorAll('.winner-slot')[slotIndex];
  card.classList.remove('locked');
  card.classList.add('shuffling');

  const shuffleTimer = setInterval(() => {
    const sample = pickRandom(available);
    card.querySelector('.slot-name').textContent = sample.name;
    card.querySelector('.slot-dept').textContent = sample.dept || t('participantFallback');
  }, 60);

  await new Promise(r => setTimeout(r, 1700));
  clearInterval(shuffleTimer);

  const replacement = pickRandom(available);
  replacement.status = 'won';
  replacement.prizeWon = prize.name;
  prize.winners[slotIndex] = replacement.id;

  card.classList.remove('shuffling');
  card.classList.add('locked');
  card.querySelector('.slot-name').textContent = replacement.name;
  card.querySelector('.slot-dept').textContent = replacement.dept || t('participantFallback');

  sound.stopDrumroll();
  sound.playWinFanfare();
  launchConfetti();

  isSpinning = false;
  saveState();
  renderAll();
}

// ==========================================
// 5. RENDER UI
// ==========================================
function formatPrizeLabel(p, idx) {
  const mark = p.winners?.length ? '✓ ' : '';
  return `${mark}#${idx + 1} ${p.name} (${t('winnerCountShort', p.winnerCount)})`;
}

function renderAll() {
  document.title = `${state.webName} — ${state.eventName}`;
  document.getElementById('displayWebName').textContent = state.webName;
  document.getElementById('displayEventName').textContent = state.eventName;
  document.getElementById('availableCount').textContent = getAvailableParticipants().length;

  const select = document.getElementById('prizeSelect');
  select.innerHTML = '';
  if (state.prizes.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = t('noPrizeOpt');
    select.appendChild(opt);
  } else {
    state.prizes.forEach((p, idx) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = formatPrizeLabel(p, idx);
      if (p.id === state.selectedPrizeId) opt.selected = true;
      select.appendChild(opt);
    });
  }

  const prize = getActivePrize();
  const imgEl = document.getElementById('prizeImage');
  const imgBox = imgEl.parentElement;
  const placeholderEl = document.getElementById('prizePlaceholder');

  if (!prize) {
    document.getElementById('prizeQuotaBadge').textContent = t('quotaZero');
    document.getElementById('prizeNameDisplay').textContent = t('noPrizeName');
    document.getElementById('prizeStatusText').textContent = t('noPrizeDesc');
    imgEl.style.display = 'none';
    placeholderEl.style.display = 'block';
    imgBox.classList.remove('zoomable');
    document.getElementById('winnersGrid').innerHTML = '';
  } else {
    document.getElementById('prizeQuotaBadge').textContent = t('quotaText', prize.winnerCount);
    document.getElementById('prizeNameDisplay').textContent = prize.name;

    if (prize.image) {
      imgEl.src = prize.image;
      imgEl.style.display = 'block';
      placeholderEl.style.display = 'none';
      imgBox.classList.add('zoomable');
    } else {
      imgEl.style.display = 'none';
      placeholderEl.style.display = 'block';
      imgBox.classList.remove('zoomable');
    }

    const drawn = prize.winners && prize.winners.length > 0;
    document.getElementById('prizeStatusText').textContent = drawn ? t('statusDrawn') : t('statusReady');
    renderWinnerSlots(prize.winnerCount, prize.winners || [], false);
  }

  updateSpinButtonState();
  renderModalLists();
}

function renderWinnerSlots(count, winnerIds, shufflingMode) {
  const grid = document.getElementById('winnersGrid');
  grid.innerHTML = '';

  for (let i = 0; i < count; i++) {
    const person = winnerIds[i] ? state.participants.find(p => p.id === winnerIds[i]) : null;
    const card = document.createElement('div');
    card.className = `winner-slot color-${i % 5} ${shufflingMode ? 'shuffling' : (person ? 'locked' : '')}`;

    card.innerHTML = `
      <span class="slot-number">#${i + 1}</span>
      <div class="slot-content">
        <div class="slot-name">${escapeHtml(person ? person.name : (shufflingMode ? '...' : '—'))}</div>
        <div class="slot-dept">${escapeHtml(person ? (person.dept || t('participantFallback')) : t('slotLabel', i + 1))}</div>
      </div>
      <button class="btn-reroll" ${(!person || isSpinning) ? 'disabled' : ''}>
        ${t('btnReroll')}
      </button>
    `;

    card.querySelector('.btn-reroll').addEventListener('click', () => rerollSingleSlot(i));
    grid.appendChild(card);
  }
}

function updateSpinButtonState() {
  const btn = document.getElementById('btnSpin');
  const prize = getActivePrize();
  const available = getAvailableParticipants();

  if (!prize || available.length === 0 || isSpinning) {
    btn.disabled = true;
    btn.textContent = isSpinning ? t('btnSpinRunning') : t('btnSpinStart');
    return;
  }

  const alreadyDrawn = prize.winners && prize.winners.length > 0;
  btn.disabled = alreadyDrawn;
  btn.textContent = alreadyDrawn ? t('btnSpinDone') : t('btnSpinStart');
}

function renderModalLists() {
  const prizeContainer = document.getElementById('prizeListContainer');
  prizeContainer.innerHTML = '';
  const pq = prizeModalQuery.trim().toLowerCase();

  const filteredPrizes = state.prizes
    .map((p, idx) => ({ p, idx }))
    .filter(({ p, idx }) => !pq || p.name.toLowerCase().includes(pq) || `#${idx + 1}`.includes(pq));

  if (filteredPrizes.length === 0) {
    prizeContainer.innerHTML = `<div class="list-empty">${escapeHtml(t('noMatchPrize'))}</div>`;
  } else {
    filteredPrizes.forEach(({ p, idx }) => {
      const item = document.createElement('div');
      item.className = 'list-item';
      item.innerHTML = `
        <div class="list-item-left">
          ${p.image ? `<img src="${p.image}" class="thumb-mini" />` : `<div class="thumb-mini" style="display:flex;align-items:center;justify-content:center;">🎁</div>`}
          <div>
            <strong>#${idx + 1} ${escapeHtml(p.name)}</strong>
            <div style="font-size:0.78rem;color:var(--text-muted);">${t('winnerCountShort', p.winnerCount)}${p.winners?.length ? t('drawnSuffix') : ''}</div>
          </div>
        </div>
        <div class="list-actions">
          <button class="btn btn-edit btn-sm" data-edit-prize="${p.id}">${t('btnEdit')}</button>
          ${p.winners?.length ? `<button class="btn btn-warning btn-sm" data-reset-prize="${p.id}">${t('btnReset')}</button>` : ''}
          <button class="btn btn-danger btn-sm" data-del-prize="${p.id}">${t('btnDelete')}</button>
        </div>
      `;
      prizeContainer.appendChild(item);
    });
  }

  const total = state.participants.length;
  const avail = state.participants.filter(p => p.status === 'available').length;
  const won = state.participants.filter(p => p.status === 'won').length;
  const absent = state.participants.filter(p => p.status === 'absent').length;
  document.getElementById('participantStats').textContent = t('statsLine', total, avail, won, absent);

  const partContainer = document.getElementById('participantListContainer');
  partContainer.innerHTML = '';
  const uq = participantModalQuery.trim().toLowerCase();

  const filteredParts = state.participants.filter(p => {
    if (!uq) return true;
    const statusText = p.status === 'won'
      ? (p.prizeWon ? t('statusWon', p.prizeWon) : t('statusWonShort'))
      : (p.status === 'absent' ? t('statusAbsent') : t('statusAvail'));
    return (
      p.name.toLowerCase().includes(uq) ||
      (p.dept || '').toLowerCase().includes(uq) ||
      statusText.toLowerCase().includes(uq)
    );
  });

  if (filteredParts.length === 0) {
    partContainer.innerHTML = `<div class="list-empty">${escapeHtml(t('noMatchParticipant'))}</div>`;
  } else {
    filteredParts.forEach((p) => {
      const wonLabel = p.status === 'won' && p.prizeWon ? t('statusWon', p.prizeWon) : t('statusWonShort');
      const row = document.createElement('div');
      row.className = 'list-item';
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(p.name)}</strong>
          ${p.dept ? `<span style="color:var(--text-muted);font-size:0.82rem;"> — ${escapeHtml(p.dept)}</span>` : ''}
        </div>
        <div class="list-actions">
          <select class="status-select status-${p.status}" data-status-part="${p.id}">
            <option value="available" ${p.status === 'available' ? 'selected' : ''}>${t('statusAvail')}</option>
            <option value="absent" ${p.status === 'absent' ? 'selected' : ''}>${t('statusAbsent')}</option>
            <option value="won" ${p.status === 'won' ? 'selected' : ''}>${escapeHtml(wonLabel)}</option>
          </select>
          <button class="btn btn-edit btn-sm" data-edit-part="${p.id}">${t('btnEdit')}</button>
        </div>
      `;
      partContainer.appendChild(row);
    });
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function syncFullscreenIcon() {
  const isFs = Boolean(document.fullscreenElement);
  document.getElementById('iconFsEnter').style.display = isFs ? 'none' : 'block';
  document.getElementById('iconFsExit').style.display = isFs ? 'block' : 'none';
  document.getElementById('btnFullscreen').title = isFs ? t('fsExit') : t('fsEnter');
}

// ==========================================
// 6. SUB-MODAL EDIT CONTROLLERS
// ==========================================
function syncEditPrizePreview(imgSrc) {
  const preview = document.getElementById('editPrizeImgPreview');
  const placeholder = document.getElementById('editPrizeImgPlaceholder');
  const clearBtn = document.getElementById('btnClearEditPrizeImg');

  if (imgSrc) {
    preview.src = imgSrc;
    preview.style.display = 'block';
    placeholder.style.display = 'none';
    clearBtn.style.display = 'inline-flex';
  } else {
    preview.src = '';
    preview.style.display = 'none';
    placeholder.style.display = 'flex';
    clearBtn.style.display = 'none';
  }
}

function openEditPrizeModal(prizeId) {
  const target = state.prizes.find(p => p.id === prizeId);
  if (!target) return;

  editingPrizeId = prizeId;
  editingPrizePendingImage = null;

  document.getElementById('editPrizeName').value = target.name;
  document.getElementById('editPrizeWinners').value = target.winnerCount;
  document.getElementById('editPrizeImageInput').value = '';
  syncEditPrizePreview(target.image || '');

  document.getElementById('editPrizeModal').classList.remove('hidden');
  document.getElementById('editPrizeName').focus();
}

function closeEditPrizeModal() {
  editingPrizeId = null;
  editingPrizePendingImage = null;
  document.getElementById('editPrizeModal').classList.add('hidden');
}

function openEditParticipantModal(partId) {
  const person = state.participants.find(p => p.id === partId);
  if (!person) return;

  editingPartId = partId;
  document.getElementById('editPartName').value = person.name;
  document.getElementById('editPartDept').value = person.dept || '';

  document.getElementById('editParticipantModal').classList.remove('hidden');
  document.getElementById('editPartName').focus();
}

function closeEditParticipantModal() {
  editingPartId = null;
  document.getElementById('editParticipantModal').classList.add('hidden');
}

function openSelectPrizeWinModal(partId) {
  const person = state.participants.find(p => p.id === partId);
  if (!person) return;

  pendingWinPartId = partId;
  document.getElementById('selectPrizeWinSubtitle').textContent = t('selectPrizeWinSubtitle', person.name);

  const dropdown = document.getElementById('selectPrizeWinDropdown');
  dropdown.innerHTML = '';
  state.prizes.forEach((pr, idx) => {
    const opt = document.createElement('option');
    opt.value = pr.id;
    opt.textContent = `#${idx + 1} ${pr.name}`;
    dropdown.appendChild(opt);
  });

  document.getElementById('selectPrizeWinModal').classList.remove('hidden');
  dropdown.focus();
}

function closeSelectPrizeWinModal(revert = true) {
  pendingWinPartId = null;
  document.getElementById('selectPrizeWinModal').classList.add('hidden');
  if (revert) renderModalLists();
}

// ==========================================
// 7. SPOTLIGHT TOUR CONTROLLER
// ==========================================
let tourIndex = 0;

function positionTourStep() {
  const steps = t('tourSteps');
  const step = steps[tourIndex];
  const overlay = document.getElementById('tourOverlay');
  if (!step || overlay.classList.contains('hidden')) return;

  const targetEl = document.querySelector(step.target);
  const spotlight = document.getElementById('tourSpotlight');
  const tooltip = document.getElementById('tourTooltip');

  document.getElementById('tourStepBadge').textContent = `${tourIndex + 1} / ${steps.length}`;
  document.getElementById('tourTitle').textContent = step.title;
  document.getElementById('tourDesc').innerHTML = step.desc;
  document.getElementById('btnTourSkip').textContent = t('tourSkip');
  document.getElementById('btnTourPrev').textContent = t('tourPrev');
  document.getElementById('btnTourPrev').style.display = tourIndex === 0 ? 'none' : 'inline-flex';
  document.getElementById('btnTourNext').textContent = tourIndex === steps.length - 1 ? t('tourDone') : t('tourNext');

  if (!targetEl) return;

  targetEl.scrollIntoView({ behavior: 'instant', block: 'center' });
  const rect = targetEl.getBoundingClientRect();
  const pad = 8;

  spotlight.style.top = `${Math.max(4, rect.top - pad)}px`;
  spotlight.style.left = `${Math.max(4, rect.left - pad)}px`;
  spotlight.style.width = `${rect.width + pad * 2}px`;
  spotlight.style.height = `${rect.height + pad * 2}px`;

  const tipRect = tooltip.getBoundingClientRect();
  const margin = 14;
  let top = rect.bottom + pad + margin;
  if (top + tipRect.height > window.innerHeight - 12) {
    top = rect.top - pad - margin - tipRect.height;
  }
  top = Math.max(12, Math.min(top, window.innerHeight - tipRect.height - 12));

  let left = rect.left + rect.width / 2 - tipRect.width / 2;
  left = Math.max(12, Math.min(left, window.innerWidth - tipRect.width - 12));

  tooltip.style.top = `${top}px`;
  tooltip.style.left = `${left}px`;
}

function startTour() {
  stopConfetti();
  const tourBtn = document.getElementById('btnStartTour');
  if (tourBtn) tourBtn.classList.remove('tour-pulse');
  try {
    localStorage.setItem(TOUR_SEEN_KEY, '1');
  } catch (e) {}

  tourIndex = 0;
  const overlay = document.getElementById('tourOverlay');
  overlay.classList.remove('hidden');
  overlay.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(positionTourStep);
}

function closeTour() {
  const overlay = document.getElementById('tourOverlay');
  overlay.classList.add('hidden');
  overlay.setAttribute('aria-hidden', 'true');
}

// ==========================================
// 8. EVENT LISTENERS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  renderAll();

  // Flash tombol lampu jika pengunjung baru pertama kali membuka website
  const tourBtn = document.getElementById('btnStartTour');
  if (tourBtn && !localStorage.getItem(TOUR_SEEN_KEY)) {
    tourBtn.classList.add('tour-pulse');
  }

  // Language Toggle (ID <-> EN)
  document.getElementById('btnToggleLang').addEventListener('click', () => {
    state.lang = state.lang === 'id' ? 'en' : 'id';
    saveState();
    applyLanguage();
    renderAll();
  });

  // Dropdown Pilih Hadiah (Halaman Utama)
  document.getElementById('prizeSelect').addEventListener('change', (e) => {
    state.selectedPrizeId = e.target.value || null;
    saveState();
    renderAll();
  });

  // Search bar di Modal Hadiah & Peserta
  document.getElementById('searchPrizeModal').addEventListener('input', (e) => {
    prizeModalQuery = e.target.value;
    renderModalLists();
  });
  document.getElementById('searchParticipantModal').addEventListener('input', (e) => {
    participantModalQuery = e.target.value;
    renderModalLists();
  });

  document.getElementById('btnPrevPrize').addEventListener('click', () => {
    const idx = state.prizes.findIndex(p => p.id === state.selectedPrizeId);
    if (idx > 0) { state.selectedPrizeId = state.prizes[idx - 1].id; saveState(); renderAll(); }
  });

  document.getElementById('btnNextPrize').addEventListener('click', () => {
    const idx = state.prizes.findIndex(p => p.id === state.selectedPrizeId);
    if (idx >= 0 && idx < state.prizes.length - 1) { state.selectedPrizeId = state.prizes[idx + 1].id; saveState(); renderAll(); }
  });

  document.getElementById('btnSpin').addEventListener('click', startMainDraw);
  document.getElementById('btnToggleBgm').addEventListener('click', () => sound.toggleBgm());

  // Lightbox Preview Gambar Hadiah
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  function closeLightbox() {
    lightbox.classList.add('hidden');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('prizeImage').addEventListener('click', () => {
    const prize = getActivePrize();
    if (!prize || !prize.image) return;
    lightboxImg.src = prize.image;
    lightboxCaption.textContent = prize.name;
    lightbox.classList.remove('hidden');
    lightbox.setAttribute('aria-hidden', 'false');
  });

  document.getElementById('btnCloseLightbox').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Escape handler untuk Lightbox & sub-modal edit
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!document.getElementById('editPrizeModal').classList.contains('hidden')) {
      closeEditPrizeModal();
    } else if (!document.getElementById('editParticipantModal').classList.contains('hidden')) {
      closeEditParticipantModal();
    } else if (!document.getElementById('selectPrizeWinModal').classList.contains('hidden')) {
      closeSelectPrizeWinModal(true);
    } else if (!lightbox.classList.contains('hidden')) {
      closeLightbox();
    }
  });

  // Sub-Modal: Edit Hadiah Listeners
  document.getElementById('btnCloseEditPrize').addEventListener('click', closeEditPrizeModal);
  document.getElementById('btnCancelEditPrize').addEventListener('click', closeEditPrizeModal);
  document.getElementById('editPrizeModal').addEventListener('click', (e) => {
    if (e.target.id === 'editPrizeModal') closeEditPrizeModal();
  });

  document.getElementById('btnClearEditPrizeImg').addEventListener('click', () => {
    editingPrizePendingImage = '';
    document.getElementById('editPrizeImageInput').value = '';
    syncEditPrizePreview('');
  });

  document.getElementById('editPrizeImageInput').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const compressed = await compressImage(file);
    editingPrizePendingImage = compressed;
    syncEditPrizePreview(compressed);
  });

  document.getElementById('formEditPrize').addEventListener('submit', (e) => {
    e.preventDefault();
    const target = state.prizes.find(p => p.id === editingPrizeId);
    if (!target) return closeEditPrizeModal();

    const newName = document.getElementById('editPrizeName').value.trim();
    const newCount = Math.min(20, Math.max(1, parseInt(document.getElementById('editPrizeWinners').value, 10) || 1));

    if (newName) {
      const oldName = target.name;
      target.name = newName;
      state.participants.forEach(emp => {
        if (target.winners?.includes(emp.id) && emp.prizeWon === oldName) {
          emp.prizeWon = newName;
        }
      });
    }
    target.winnerCount = newCount;

    if (editingPrizePendingImage !== null) {
      target.image = editingPrizePendingImage;
    }

    saveState();
    renderAll();
    closeEditPrizeModal();
  });

  // Sub-Modal: Edit Peserta Listeners
  document.getElementById('btnCloseEditPart').addEventListener('click', closeEditParticipantModal);
  document.getElementById('btnCancelEditPart').addEventListener('click', closeEditParticipantModal);
  document.getElementById('editParticipantModal').addEventListener('click', (e) => {
    if (e.target.id === 'editParticipantModal') closeEditParticipantModal();
  });

  document.getElementById('formEditParticipant').addEventListener('submit', (e) => {
    e.preventDefault();
    const person = state.participants.find(p => p.id === editingPartId);
    if (!person) return closeEditParticipantModal();

    const newName = document.getElementById('editPartName').value.trim();
    const newDept = document.getElementById('editPartDept').value.trim();
    if (newName) person.name = newName;
    person.dept = newDept;

    saveState();
    renderAll();
    closeEditParticipantModal();
  });

  // Sub-Modal: Pilih Hadiah untuk Status Menang Listeners
  document.getElementById('btnCloseSelectPrizeWin').addEventListener('click', () => closeSelectPrizeWinModal(true));
  document.getElementById('btnCancelSelectPrizeWin').addEventListener('click', () => closeSelectPrizeWinModal(true));
  document.getElementById('selectPrizeWinModal').addEventListener('click', (e) => {
    if (e.target.id === 'selectPrizeWinModal') closeSelectPrizeWinModal(true);
  });

  document.getElementById('formSelectPrizeWin').addEventListener('submit', (e) => {
    e.preventDefault();
    const person = state.participants.find(p => p.id === pendingWinPartId);
    const prizeId = document.getElementById('selectPrizeWinDropdown').value;
    const targetPrize = state.prizes.find(pr => pr.id === prizeId);
    if (!person || !targetPrize) return closeSelectPrizeWinModal(true);

    if (!Array.isArray(targetPrize.winners)) targetPrize.winners = [];
    if (!targetPrize.winners.includes(person.id)) {
      targetPrize.winners.push(person.id);
    }
    person.status = 'won';
    person.prizeWon = targetPrize.name;

    saveState();
    renderAll();
    closeSelectPrizeWinModal(false);
  });

  // Spotlight Tour Listeners
  document.getElementById('btnStartTour').addEventListener('click', startTour);
  document.getElementById('btnTourSkip').addEventListener('click', closeTour);
  document.getElementById('btnTourPrev').addEventListener('click', () => {
    if (tourIndex > 0) {
      tourIndex--;
      positionTourStep();
    }
  });
  document.getElementById('btnTourNext').addEventListener('click', () => {
    const steps = t('tourSteps');
    if (tourIndex < steps.length - 1) {
      tourIndex++;
      positionTourStep();
    } else {
      closeTour();
    }
  });
  window.addEventListener('resize', positionTourStep);
  document.addEventListener('keydown', (e) => {
    const overlay = document.getElementById('tourOverlay');
    if (overlay.classList.contains('hidden')) return;
    if (e.key === 'ArrowRight') document.getElementById('btnTourNext').click();
    if (e.key === 'ArrowLeft') document.getElementById('btnTourPrev').click();
  });

  // Modal Pengaturan
  const modal = document.getElementById('setupModal');
  document.getElementById('btnOpenSetup').addEventListener('click', () => {
    document.getElementById('inputWebName').value = state.webName;
    document.getElementById('inputEventName').value = state.eventName;
    applyTheme(state.theme);
    modal.classList.remove('hidden');
  });
  document.getElementById('btnCloseSetup').addEventListener('click', () => modal.classList.add('hidden'));

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  document.querySelectorAll('.theme-card').forEach(btn => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.themeChoice);
      saveState();
    });
  });

  document.getElementById('btnSaveEvent').addEventListener('click', () => {
    state.webName = document.getElementById('inputWebName').value.trim() || 'DRAW STUDIO';
    state.eventName = document.getElementById('inputEventName').value.trim() || 'Live Doorprize Event';
    saveState();
    renderAll();
    modal.classList.add('hidden');
  });

  document.getElementById('audioBgmInput').addEventListener('change', (e) => sound.setCustomAudio('bgm', e.target.files[0]));
  document.getElementById('audioDrumInput').addEventListener('change', (e) => sound.setCustomAudio('drum', e.target.files[0]));
  document.getElementById('audioWinInput').addEventListener('change', (e) => sound.setCustomAudio('win', e.target.files[0]));

  document.getElementById('formAddPrize').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('inputPrizeName').value.trim();
    const winnerCount = Math.max(1, parseInt(document.getElementById('inputPrizeWinners').value, 10) || 1);
    const file = document.getElementById('inputPrizeImage').files[0];

    const newPrize = {
      id: 'prize_' + Date.now(),
      name,
      winnerCount,
      image: await compressImage(file),
      winners: []
    };

    state.prizes.push(newPrize);
    if (!state.selectedPrizeId) state.selectedPrizeId = newPrize.id;

    e.target.reset();
    document.getElementById('inputPrizeWinners').value = 5;
    saveState();
    renderAll();
  });

  // Edit / Reset / Delete Prize
  document.getElementById('prizeListContainer').addEventListener('click', (e) => {
    const editId = e.target.dataset.editPrize;
    const delId = e.target.dataset.delPrize;
    const resetId = e.target.dataset.resetPrize;

    if (editId) {
      openEditPrizeModal(editId);
      return;
    }

    if (delId) {
      const target = state.prizes.find(p => p.id === delId);
      target?.winners?.forEach(wId => {
        const p = state.participants.find(emp => emp.id === wId);
        if (p) { p.status = 'available'; p.prizeWon = ''; }
      });
      state.prizes = state.prizes.filter(p => p.id !== delId);
      if (state.selectedPrizeId === delId) state.selectedPrizeId = state.prizes[0]?.id || null;
      saveState();
      renderAll();
      return;
    }

    if (resetId) {
      const target = state.prizes.find(p => p.id === resetId);
      if (target && confirm(t('confirmResetPrize', target.name))) {
        target.winners.forEach(wId => {
          const p = state.participants.find(emp => emp.id === wId);
          if (p) { p.status = 'available'; p.prizeWon = ''; }
        });
        target.winners = [];
        saveState();
        renderAll();
      }
    }
  });

  // Edit Peserta (Buka Card)
  document.getElementById('participantListContainer').addEventListener('click', (e) => {
    const editId = e.target.dataset.editPart;
    if (!editId) return;
    openEditParticipantModal(editId);
  });

  // Edit Status Peserta (Aktif / Gugur / Menang)
  document.getElementById('participantListContainer').addEventListener('change', (e) => {
    const partId = e.target.dataset.statusPart;
    if (!partId) return;

    const person = state.participants.find(p => p.id === partId);
    if (!person) return;

    const oldStatus = person.status;
    const newStatus = e.target.value;
    if (oldStatus === newStatus) return;

    if (oldStatus === 'won' && newStatus !== 'won') {
      const ok = confirm(t('confirmRemoveWinnerStatus', person.name, person.prizeWon || '-'));
      if (!ok) {
        e.target.value = oldStatus;
        return;
      }
      state.prizes.forEach(pr => {
        if (Array.isArray(pr.winners)) {
          pr.winners = pr.winners.filter(wId => wId !== person.id);
        }
      });
      person.prizeWon = '';
      person.status = newStatus;
      saveState();
      renderAll();
      return;
    }

    if (newStatus === 'won') {
      if (state.prizes.length === 0) {
        alert(t('alertNoPrizeForWin'));
        e.target.value = oldStatus;
        return;
      }
      openSelectPrizeWinModal(person.id);
      return;
    }

    person.status = newStatus;
    person.prizeWon = '';
    saveState();
    renderAll();
  });

  document.getElementById('btnAddParticipants').addEventListener('click', () => {
    const lines = document.getElementById('inputBulkParticipants').value.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (!lines.length) return;

    let added = 0;
    lines.forEach((line, idx) => {
      const parts = line.includes('\t') ? line.split('\t') : line.split(' - ');
      const name = parts[0].trim();
      const dept = parts[1] ? parts[1].trim() : '';
      const exists = state.participants.some(p => p.name.toLowerCase() === name.toLowerCase() && p.dept.toLowerCase() === dept.toLowerCase());
      if (!exists && name) {
        state.participants.push({
          id: 'emp_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).slice(2, 6),
          name,
          dept,
          status: 'available',
          prizeWon: ''
        });
        added++;
      }
    });

    document.getElementById('inputBulkParticipants').value = '';
    saveState();
    renderAll();
    alert(t('alertAdded', added));
  });

  document.getElementById('btnResetStatuses').addEventListener('click', () => {
    if (!confirm(t('confirmResetAll'))) return;
    state.participants.forEach(p => { p.status = 'available'; p.prizeWon = ''; });
    state.prizes.forEach(pr => { pr.winners = []; });
    saveState();
    renderAll();
  });

  document.getElementById('btnClearParticipants').addEventListener('click', () => {
    if (!confirm(t('confirmClearAll'))) return;
    state.participants = [];
    state.prizes.forEach(pr => { pr.winners = []; });
    saveState();
    renderAll();
  });

  // Export CSV (Excel-safe multi-column with ";" + UTF-8 BOM)
  document.getElementById('btnExportCsv').addEventListener('click', () => {
    const rows = [t('csvHeaders')];
    let no = 1;

    state.prizes.forEach(prize => {
      (prize.winners || []).forEach(wId => {
        const p = state.participants.find(emp => emp.id === wId);
        if (p) rows.push([no++, prize.name, p.name, p.dept || '-', t('csvWon')]);
      });
    });

    state.participants.filter(p => p.status === 'absent').forEach(p => {
      rows.push([no++, '-', p.name, p.dept || '-', t('csvAbsent')]);
    });

    if (rows.length === 1) return alert(t('alertNoCsv'));

    const sep = ';';
    const csvBody = rows
      .map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(sep))
      .join('\r\n');
    const csvContent = `\uFEFFsep=${sep}\r\n${csvBody}`;

    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csvContent], { type: 'text/csv;charset=utf-8;' }));
    a.download = `Winners_${state.eventName.replace(/\s+/g, '_')}.csv`;
    a.click();
  });

  document.getElementById('btnExportJson').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
    a.download = `Backup_${state.eventName.replace(/\s+/g, '_')}.json`;
    a.click();
  });

  document.getElementById('inputImportJson').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed.prizes) || !Array.isArray(parsed.participants)) {
          throw new Error('Invalid format');
        }
        state = { ...state, ...parsed };
        applyTheme(state.theme || 'sky');
        applyLanguage();
        saveState();
        renderAll();
        alert(t('alertBackupOk'));
      } catch (err) {
        alert(t('alertBackupErr'));
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('btnFullscreen').addEventListener('click', async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch (err) {
      alert(t('fsBlocked'));
    }
  });

  document.addEventListener('fullscreenchange', syncFullscreenIcon);
});
