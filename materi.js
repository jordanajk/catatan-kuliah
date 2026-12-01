'use strict';
/* Catatan materi yang dikirim lewat repo. Masing-masing ditambahkan SEKALI ke data di browser
   (lihat ensureMyNotes di core.js). Kalau dihapus di aplikasi, tidak akan ditambahkan lagi.
   Untuk menambah materi baru: tambahkan objek baru dengan id unik, lalu naikkan ?v= di app.html & index.html. */
const MY_NOTES = [
  {
    id: 'catatan-claude-01',
    course: { id: 'mk-claude-ai', code: '', name: 'Claude Masterclass (AI)', semester: 'Belajar mandiri', color: '#b83b7a' },
    title: '1 · Pengantar: AI agent & empat demo Claude',
    content: `Ringkasan video pembuka kursus Claude Masterclass (pengajar: Ryan Ahmed). Kursus ini membahas tiga cara memakai Claude: chat, Cowork, dan Claude Code.

## Produk Claude yang dipelajari
- Claude Chat :: Antarmuka percakapan untuk bertanya, berdiskusi, dan menulis bersama Claude
- Claude Cowork :: Mode agen yang bekerja langsung di folder komputer untuk riset, membaca file, dan membuat dokumen seperti model Excel
- Claude Code :: Agen untuk membangun halaman web, aplikasi, dan kode tanpa harus menulis kodenya sendiri
- Claude in Chrome :: Ekstensi browser yang membuat Claude bisa menjelajah web dan bertindak atas nama pengguna

## Konsep inti: AI agent
**AI agent** adalah AI yang tidak hanya menjawab, tetapi juga mengambil tindakan atas nama penggunanya.
Agen menerima perintah dalam bahasa sehari-hari, lalu memecahnya menjadi **subtask** yang ia susun sendiri.
Setelah bertindak, agen mengambil **screenshot** untuk mengamati hasilnya, lalu menentukan langkah berikutnya.
- Prompt :: Instruksi dalam bahasa sehari-hari yang diberikan kepada AI
- Subtask :: Langkah-langkah kecil yang dibuat agen sendiri dari satu perintah besar
- Skills :: Paket kemampuan yang dipakai agen untuk tugas tertentu, misalnya membaca PDF atau membuat file Excel

## Demo 1 — Mencari hotel lewat browser
Perintah diberikan lewat suara, tanpa mengetik: cari 3 hotel terbaik di Shibuya, Tokyo, tanggal 1–4 April.
Syaratnya budget $300 per malam, cari di booking.com, minimal bintang 4, rating minimal 8 dari 10, dan diurutkan berdasarkan **value**.
Claude membuka browser, memilih area dan tanggal, memasang filter, lalu menyajikan tiga pilihan.
- Pelajaran: perintah yang lengkap (lokasi, tanggal, budget, filter, kriteria urutan, dan "jangan bertanya") membuat agen bisa bekerja mandiri.
- Peringatan: jangan dulu memberi akses ==kartu kredit== untuk pemesanan otomatis karena teknologinya masih eksperimental.

## Demo 2 — Riset dan model keuangan dengan Cowork
- Claude diberi akses ke satu folder yang berisi laporan pasar kondominium dalam bentuk PDF.
- Prompt memakai peran: "kamu adalah analis keuangan real estate tingkat institusional".
- Agen membaca skill Excel dan PDF, riset di web, membangun model keuangan dinamis, menjalankan analisis sensitivitas, dan menulis laporan.
- Hasilnya file Excel dengan banyak tab, grafik, dan proyeksi arus kas yang tersimpan langsung di folder.
Menurut pengajar, akurasi modelnya sekitar **90–95%**, jadi angkanya tetap harus dicek ulang.
- Analisis sensitivitas :: Menguji seberapa besar hasil berubah kalau asumsi diubah

## Demo 3 — Halaman dan flyer dengan Claude Code
- Agen membuat halaman web dan flyer.
Agen bisa diatur agar menulis dengan **brand voice**, yaitu gaya bahasa khas sebuah merek.
Untuk desain antarmuka, dipasang skill bernama **frontend design**.

## Demo 4 — Aplikasi pelacak kalori
Aplikasi ini dibuat dengan Claude Code tanpa menulis satu baris kode pun.
Pengguna mengunggah foto makanan, lalu aplikasi memanggil sebuah **API** untuk mengenali makanannya (misalnya salmon dan kentang) beserta kalorinya.
- API :: Antarmuka yang memungkinkan satu program meminta layanan dari program lain

> Inti pesan: agen AI sangat berguna untuk riset, membuat Excel, PowerPoint, dan aplikasi, tetapi hasilnya tetap perlu diperiksa dan akses sensitif sebaiknya belum diberikan.`,
    questions: [
      { id: 'q-claude-01-a', type: 'tf', prompt: 'Pengajar menyarankan langsung memberi akses kartu kredit ke agen supaya hotel bisa dipesan otomatis.', answer: 'false', explanation: 'Pengajar justru menyarankan untuk belum melakukannya karena teknologinya masih eksperimental.' },
      { id: 'q-claude-01-b', type: 'mc', prompt: 'Pada demo Cowork, bahan apa yang diberikan ke Claude di dalam folder?', options: ['Laporan pasar kondominium (PDF)', 'Spreadsheet arus kas yang sudah jadi', 'Presentasi PowerPoint', 'Daftar hotel dari booking.com'], answer: 'Laporan pasar kondominium (PDF)', explanation: 'Claude membaca PDF itu, riset di web, lalu membangun model keuangan di Excel.' },
      { id: 'q-claude-01-c', type: 'mc', prompt: 'Pada demo pencarian hotel, hasil diminta diurutkan berdasarkan apa?', options: ['Value (nilai terbaik untuk harganya)', 'Harga termurah', 'Jarak terdekat ke stasiun', 'Jumlah ulasan terbanyak'], answer: 'Value (nilai terbaik untuk harganya)', explanation: '' },
      { id: 'q-claude-01-d', type: 'tf', prompt: 'Model keuangan buatan agen tetap perlu dicek ulang karena akurasinya sekitar 90–95%.', answer: 'true', explanation: '' },
      { id: 'q-claude-01-e', type: 'mc', prompt: 'Produk Claude mana yang bekerja langsung di dalam folder komputermu?', options: ['Claude Cowork', 'Claude Chat', 'Claude in Chrome', 'Claude Code'], answer: 'Claude Cowork', explanation: '' },
    ],
  },
  {
    id: 'catatan-claude-02',
    course: { id: 'mk-claude-ai', code: '', name: 'Claude Masterclass (AI)', semester: 'Belajar mandiri', color: '#b83b7a' },
    title: '2 · Outline 8 modul Claude Masterclass',
    content: `Ringkasan video kerangka kursus. Outline lengkapnya tersedia sebagai file Excel di paket kursus. Setiap modul punya banyak latihan, jadi belajarnya sambil praktik.

## Modul 1 — Pengantar
- Tips sukses mengikuti kursus.
- Demo singkat Claude Code dan Claude Cowork.

## Modul 2 — Claude Cowork
- Bekerja langsung di folder komputer: membuat file Excel, presentasi PowerPoint, dan melakukan riset.
- Mengenal skills, plugin, dan MCP.
- Memakai plugin siap pakai untuk bidang finance, marketing, dan legal.
Plugin siap pakai itu dibuat oleh **Anthropic**, perusahaan pembuat Claude.
Salah satu plugin dipakai untuk **financial forecasting** (peramalan keuangan).
- Membuat plugin sendiri.
- Multitasking: agen melakukan deep research, menggabungkan hasil, lalu membuat PowerPoint dan PDF.

## Modul 3 — Claude Chat
- Prompt engineering dan tips menyusun prompt yang baik.
- Memakai Claude untuk membuat konten, menghasilkan kode, mempelajari topik baru, mengenali gambar, dan memecahkan masalah.
Claude juga dipakai sebagai **planning partner** untuk coding, belajar, dan menulis.

## Modul 4 — Claude di Excel
- Memasang Claude di Excel dan mencari insight dari data.
- Visualisasi data, sorting, dan filtering.
Modul ini juga membahas cara menangani **missing values** (data yang kosong).
- Membangun model keuangan lanjutan langsung di Excel.

## Modul 5 — Claude di PowerPoint
- Membuat presentasi, mengubah judul, menambah gambar, dan brainstorming.
- Merangkum presentasi yang sudah ada.
Kualitas presentasi Claude dibandingkan dengan **Microsoft Copilot** dan Google NotebookLM, lengkap dengan kelebihan dan kekurangannya.

## Modul 6 — Dasar Claude Code
Ini modul favorit pengajar.
Kita tidak perlu bisa coding, karena tugas kita hanya **mengelola tim agen AI** dengan bahasa sehari-hari, sementara agennya yang menulis kode.
- Memasang Claude Code dan memahami tiga mode kerja: plan mode, auto-accept, dan normal mode.
- Membuat landing page, lalu memasang skill frontend design agar desainnya lebih kuat.
- Membuat slash command sendiri dan menjalankan yang sudah ada.
- Plugin populer: code review, feature dev, dan Ralph Wiggum.
- Analisis pesaing dan menyusun strategi pemasaran dengan plugin.

## Modul 7 — Membangun aplikasi
Proyeknya adalah aplikasi **pelacak kalori** yang dibuat tanpa menulis satu baris kode pun.
- Desain aplikasinya kemudian diperbaiki dengan skill frontend design.

## Modul 8 — Membangun AI agent
- Tujuannya mengotomatiskan sebagian pekerjaan atau bisnis.
- Mengenal framework agen, multi-agent, dan sub-agent.
- Membuat agen yang punya tools dan memori, lalu membentuk tim agen.

## Istilah penting
- MCP :: Model Context Protocol, standar terbuka untuk menghubungkan Claude ke alat dan sumber data lain
- Plugin :: Paket siap pakai yang menggabungkan skills, perintah, dan koneksi untuk bidang tertentu
- Plan mode :: Mode Claude Code yang menyusun rencana dulu sebelum mengubah apa pun
- Auto-accept :: Mode Claude Code yang langsung menerapkan perubahan tanpa meminta persetujuan di setiap langkah
- Normal mode :: Mode Claude Code yang meminta persetujuan sebelum melakukan perubahan
- Slash command :: Perintah singkat berawalan garis miring (/) untuk menjalankan alur kerja tersimpan
- Sub-agent :: Agen pembantu yang diberi tugas khusus oleh agen utama
- Multi-agent :: Beberapa agen AI yang bekerja sama menyelesaikan satu tugas`,
    questions: [
      { id: 'q-claude-02-a', type: 'mc', prompt: 'Modul mana yang membahas penggunaan Claude di dalam Excel?', options: ['Modul 4', 'Modul 3', 'Modul 5', 'Modul 2'], answer: 'Modul 4', explanation: 'Modul 4: insight data, visualisasi, sorting/filtering, missing values, dan model keuangan.' },
      { id: 'q-claude-02-b', type: 'mc', prompt: 'Di Modul 5, kualitas presentasi Claude dibandingkan dengan alat apa?', options: ['Microsoft Copilot dan Google NotebookLM', 'ChatGPT dan Gemini', 'Canva dan Figma', 'Keynote dan Google Slides'], answer: 'Microsoft Copilot dan Google NotebookLM', explanation: '' },
      { id: 'q-claude-02-c', type: 'tf', prompt: 'Untuk mengikuti modul Claude Code, kita harus sudah bisa menulis kode.', answer: 'false', explanation: 'Tidak perlu. Kita cukup mengarahkan agen dengan bahasa sehari-hari, agen yang menulis kodenya.' },
      { id: 'q-claude-02-d', type: 'mc', prompt: 'Modul mana yang disebut pengajar sebagai modul favoritnya?', options: ['Modul 6 — Dasar Claude Code', 'Modul 2 — Claude Cowork', 'Modul 8 — Membangun AI agent', 'Modul 4 — Claude di Excel'], answer: 'Modul 6 — Dasar Claude Code', explanation: '' },
      { id: 'q-claude-02-e', type: 'tf', prompt: 'Plugin siap pakai untuk finance, marketing, dan legal dibuat oleh Anthropic.', answer: 'true', explanation: 'Anthropic adalah perusahaan yang membuat Claude.' },
      { id: 'q-claude-02-f', type: 'mc', prompt: 'Apa urutan fokus Modul 2 sampai 5?', options: ['Cowork → Chat → Excel → PowerPoint', 'Chat → Cowork → PowerPoint → Excel', 'Cowork → Excel → Chat → PowerPoint', 'Claude Code → Chat → Excel → PowerPoint'], answer: 'Cowork → Chat → Excel → PowerPoint', explanation: '' },
    ],
  },
  {
    id: 'catatan-claude-04',
    course: { id: 'mk-claude-ai', code: '', name: 'Claude Masterclass (AI)', semester: 'Belajar mandiri', color: '#b83b7a' },
    title: '3 · Tips sukses & rencana belajar (ramah ADHD)',
    content: `> TL;DR: jangan cuma nonton. Pasang alatnya, kerjakan latihannya, dan simpan hasilnya jadi portofolio.

## Kursus ini dalam 10 detik
- 187 video, total sekitar 25 jam.
Artinya rata-rata satu video hanya sekitar **8 menit**, jadi pas untuk sekali duduk.
Kalau belajar 30 menit sehari, kursus selesai dalam sekitar **50 hari**.
- Tidak perlu bisa coding.
- Kursusnya terus diperbarui. Tambahan terbaru: modul Claude Design.

## 4 tips sukses dari pengajar
- Learn by doing :: Jangan menonton pasif: pasang alatnya dan langsung coba sendiri
- Latihan soal :: Kerjakan latihan tiap modul sendiri dulu, baru bandingkan dengan jawaban pengajar
- Portofolio :: Kumpulan proyek nyata (aplikasi, landing page) yang bisa ditunjukkan ke pemberi kerja
- Personal brand :: Membagikan hasil karya di LinkedIn supaya jangkauanmu lebih luas
Menonton tanpa praktik itu seperti **nonton video renang** tanpa pernah masuk kolam.
Kabar baiknya, aplikasi Catatan Kuliah ini sudah bisa jadi proyek **portofolio** pertamamu, karena dibuat dengan Claude Code.

## Trik di Udemy
- Kecepatan: klik tulisan 1x di kiri bawah video. Pilih 0.75x kalau terlalu cepat, atau 1.25x sampai 1.5x kalau materinya sudah familiar.
- Banyak orang ADHD merasa lebih fokus di kecepatan sedikit lebih cepat. Coba 1.25x, lalu sesuaikan.
Semua video direkam dalam kualitas **1080p**, dan kualitasnya bisa diatur lewat ikon gerigi.
Sertifikat diambil dengan mengklik ikon **piala hijau** setelah semua modul, proyek, dan latihan selesai.
- Pakai fitur Schedule learning time di Udemy untuk pengingat belajar harian.

## Rencana minggu ini (centang kalau sudah)
- [ ] Pasang Claude di laptop sebelum lanjut ke video berikutnya
- [ ] Atur kecepatan video yang nyaman (mulai dari 1.25x)
- [ ] Nyalakan pengingat belajar harian di Udemy
- [ ] Buat folder bernama portofolio-claude untuk semua proyek
- [ ] Catat aplikasi Catatan Kuliah ini sebagai proyek portofolio pertama
- [ ] Tonton 2 video, lalu langsung buka Flashcard 5 soal

## Yang akan kamu kuasai di akhir kursus
- Claude Cowork untuk otomasi tugas finance, legal, marketing, analisis data, dan riset.
- Claude Code untuk membangun dan merilis website serta aplikasi full-stack.
- Agent Skills dan plugin, serta MCP untuk menyambungkan Claude ke Gmail, Slack, dan Salesforce.
- Claude di Excel dan PowerPoint, termasuk model keuangan dan presentasi bermerek.
- Subagent dan agent team untuk proyek besar dari riset sampai kirim email otomatis.
- Claude Design untuk design system, slide, dan desain aplikasi mobile.
- Context engineering :: Mengatur informasi apa saja yang diberikan ke Claude supaya hasilnya tepat sasaran
- Vibe coding :: Membuat aplikasi dengan menjelaskan maunya dalam bahasa sehari-hari, lalu AI yang menulis kodenya
- Dispatch mode :: Fitur untuk menjalankan otomasi Claude dari HP`,
    questions: [
      { id: 'q-claude-04-a', type: 'mc', prompt: 'Kursus ini punya 187 video dengan total sekitar 25 jam. Berapa rata-rata durasi satu video?', options: ['Sekitar 8 menit', 'Sekitar 2 menit', 'Sekitar 20 menit', 'Sekitar 45 menit'], answer: 'Sekitar 8 menit', explanation: '25 jam = 1.500 menit, dibagi 187 video ≈ 8 menit.' },
      { id: 'q-claude-04-b', type: 'tf', prompt: 'Sertifikat sudah bisa didapat setelah menonton separuh kursus.', answer: 'false', explanation: 'Sertifikat didapat setelah semua modul, proyek, dan latihan selesai.' },
      { id: 'q-claude-04-c', type: 'mc', prompt: 'Kalau pengajar terasa bicara terlalu cepat, kecepatan video berapa yang disarankan?', options: ['0.75x', '1.25x', '1.5x', '2x'], answer: '0.75x', explanation: '' },
      { id: 'q-claude-04-d', type: 'mc', prompt: 'Di mana pengajar menyarankan kamu membagikan hasil karya untuk membangun personal brand?', options: ['LinkedIn', 'TikTok', 'Instagram', 'Facebook'], answer: 'LinkedIn', explanation: 'Pengajar bersedia membagikan ulang karya yang menandai akunnya.' },
      { id: 'q-claude-04-e', type: 'tf', prompt: 'Untuk mengikuti kursus ini, kamu harus sudah punya pengalaman programming.', answer: 'false', explanation: 'Cukup punya laptop dan koneksi internet.' },
    ],
  },
  {
    id: 'catatan-claude-03',
    course: { id: 'mk-claude-ai', code: '', name: 'Claude Masterclass (AI)', semester: 'Belajar mandiri', color: '#b83b7a' },
    title: 'Bonus · Analogi cepat materi 1–2 (ramah ADHD)',
    content: `Versi singkat dan visual dari dua catatan sebelumnya. Satu istilah, satu gambaran.

> Cara pakai: baca satu bagian saja (paling lama 3 menit), lalu langsung buka Flashcard 5 soal. Selesai, istirahat, ulangi bagian berikutnya.

## Empat produk Claude
- Claude Chat :: Teman pintar di WhatsApp: kamu tanya, dia jawab, tapi dia tidak bisa menyentuh barang-barangmu
- Claude Cowork :: Asisten yang kamu beri kunci meja belajarmu: dia buka map, baca PDF, dan bikin file Excel langsung di situ
- Claude Code :: Mandor bersama tim tukangnya: kamu cukup bilang mau rumah seperti apa, mereka yang memasang bata (kodenya)
- Claude in Chrome :: Kurir ojol yang kamu suruh belanja: dia yang jalan ke toko online, kamu tinggal terima hasilnya

## Cara kerja agen
- AI agent :: Sopir yang menyetir sampai tujuan, sedangkan chatbot biasa cuma Google Maps yang memberi rute
- Subtask :: Resep nasi goreng: tugas besar dipecah jadi iris bawang, panaskan minyak, masukkan nasi
- Screenshot :: Main game sambil melihat layar: bertindak, lihat hasilnya, lalu koreksi langkah berikutnya
- Prompt :: Pesanan di warung: makin detail (pedas level 3, telur setengah matang, tanpa acar), makin pas hasilnya
- Skills :: Aplikasi di HP: agen memasang kemampuan baca PDF atau bikin Excel sesuai kebutuhan
- API :: Pelayan restoran: aplikasi memesan lewat pelayan, dapur (program lain) memasak, pelayan membawa hasilnya kembali

Trik **subtask** juga ampuh untuk otak ADHD: kalau tugas terasa terlalu besar, pecah sampai langkah pertamanya terasa gampang.

## Alat-alat lanjutan
- Plugin :: Starter pack: satu paket berisi beberapa skills dan perintah untuk satu bidang, misalnya finance
- MCP :: Colokan USB universal: satu bentuk colokan supaya Claude bisa tersambung ke banyak alat
- Slash command :: Tombol speed dial: satu ketukan untuk menjalankan alur kerja yang sudah disimpan
- Plan mode :: Menggambar denah dulu sebelum membangun rumah
- Normal mode :: Tukang yang selalu bertanya "boleh saya bongkar tembok ini?" sebelum bertindak
- Auto-accept :: Menitipkan kunci rumah ke tukang lalu kamu pergi ngopi
- Sub-agent :: Anggota kelompok yang diberi bagian khusus oleh ketua kelompok
- Multi-agent :: Panitia acara kampus: divisi acara, konsumsi, dan humas bekerja bareng untuk satu acara

## Dua hal yang wajib diingat
Akurasi 90–95% itu seperti **GPS**: sangat membantu, tapi kamu tetap harus melihat jalan.
Memberi kartu kredit ke agen sekarang ibarat memberi **PIN ATM** ke anak magang di minggu pertamanya.
- Analisis sensitivitas :: Menggeser slider di game: kalau harga naik 10%, untungnya jadi berapa?
- Brand voice :: Gaya chat-mu ke teman berbeda dengan gaya chat-mu ke dosen`,
    questions: [
      { id: 'q-claude-03-a', type: 'mc', prompt: 'Chatbot biasa itu seperti Google Maps yang memberi rute. Kalau AI agent seperti apa?', options: ['Sopir yang menyetir sampai tujuan', 'Peta kertas', 'Rambu lalu lintas', 'Polisi yang mengatur jalan'], answer: 'Sopir yang menyetir sampai tujuan', explanation: 'Agen tidak hanya memberi tahu caranya, tetapi ikut mengerjakan sampai selesai.' },
      { id: 'q-claude-03-b', type: 'mc', prompt: 'Mode Claude Code mana yang seperti "menitipkan kunci rumah ke tukang lalu pergi ngopi"?', options: ['Auto-accept', 'Plan mode', 'Normal mode', 'Slash command'], answer: 'Auto-accept', explanation: 'Perubahan langsung diterapkan tanpa minta persetujuan di setiap langkah.' },
      { id: 'q-claude-03-c', type: 'tf', prompt: 'MCP bisa dibayangkan seperti colokan USB universal untuk menyambungkan Claude ke banyak alat.', answer: 'true', explanation: '' },
    ],
  },
];

/* ---------- Kosakata sulit per materi (ditaruh di akhir catatannya) ---------- */
const VOCAB_MARK = '## Kosakata sulit';
const VOCAB = {
  'catatan-claude-01': `## Kosakata sulit
> Kata bahasa Inggris dari video ini. Baca sekali, lalu biarkan Flashcard yang mengulang.
- on your behalf :: Atas namamu; agen bertindak mewakili kamu, seperti teman yang kamu titipi belanja
- agentic :: Bersifat seperti agen, yaitu bisa mengambil tindakan sendiri, bukan hanya menjawab
- leverage :: Memanfaatkan sesuatu supaya hasilnya berlipat, seperti memakai dongkrak untuk mengangkat mobil
- institutional :: Setara standar lembaga besar seperti bank dan perusahaan investasi
- dynamic :: Ikut berubah otomatis; model keuangan dinamis langsung menghitung ulang saat asumsinya diganti
- under experimentation :: Masih tahap uji coba, jadi belum sepenuhnya bisa diandalkan
Contoh: The agent books the hotel **on your behalf**.
Contoh: The financial model is **dynamic**, so every number updates automatically.`,

  'catatan-claude-02': `## Kosakata sulit
> Kata bahasa Inggris dari video ini. Baca sekali, lalu biarkan Flashcard yang mengulang.
- fundamentals :: Dasar-dasar yang wajib dipahami sebelum masuk ke materi lanjutan
- shift gears :: Ganti fokus atau topik, seperti pindah gigi saat naik motor
- forecasting :: Meramalkan angka di masa depan, misalnya penjualan, berdasarkan data
- intimidating :: Terdengar menakutkan atau bikin minder padahal belum dicoba
- competitor analysis :: Membandingkan produk dan strategi pesaing untuk mencari celah
Contoh: In module 3 we **shift gears** from Cowork to Claude chat.
Contoh: The plugin names sound **intimidating**, but they are simple to use.`,

  'catatan-claude-04': `## Kosakata sulit
> Dibagi kecil-kecil. Satu kelompok sekali duduk sudah cukup.

### Dari video tips
- get the most out of :: Mendapat manfaat sebanyak-banyaknya dari sesuatu
- passively :: Secara pasif, hanya menerima tanpa ikut aktif mencoba
- showcase :: Memamerkan karya supaya dilihat orang, seperti etalase toko
- maximize your reach :: Memperluas jangkauan supaya karyamu dilihat lebih banyak orang
- playback :: Pemutaran ulang video atau audio
- resolution :: Tingkat ketajaman gambar; 1080p artinya 1080 baris piksel
Contoh: Please don't **passively** watch the videos.
Contoh: Share your work on LinkedIn to **maximize your reach**.

### Dari deskripsi kursus: kata kerja
- orchestrate :: Mengatur banyak bagian supaya bekerja serempak, seperti dirigen yang memimpin orkestra
- scaffold :: Membuat kerangka awal sebuah aplikasi, seperti perancah bambu sebelum gedung dibangun
- deploy :: Merilis aplikasi supaya bisa dipakai orang lain secara online
- debug :: Mencari lalu memperbaiki kesalahan (bug) di dalam kode
- synthesize :: Meramu banyak sumber informasi menjadi satu ringkasan utuh
Contoh: Claude Code can **scaffold** a full website in minutes.
Contoh: After testing, we **deploy** the app so everyone can use it.

### Dari deskripsi kursus: sifat dan frasa
- autonomous :: Bisa bekerja sendiri tanpa terus-menerus diarahkan
- comprehensive :: Lengkap dan menyeluruh, tidak ada bagian yang terlewat
- end-to-end :: Dari awal sampai akhir tanpa putus, seperti kereta dari stasiun pertama sampai terakhir
- sit out :: Tidak ikut serta, hanya menonton dari pinggir lapangan
- stay ahead :: Tetap selangkah di depan orang lain
- hands-on :: Langsung praktik, bukan hanya membaca teori
Contoh: An **autonomous** agent can finish the task on its own.

### Dari deskripsi kursus: bisnis
- solopreneur :: Orang yang membangun dan menjalankan bisnis sendirian
- unicorn :: Startup yang nilainya mencapai 1 miliar dolar atau lebih
- MVP :: Minimum Viable Product, versi paling sederhana sebuah produk yang sudah bisa dipakai untuk diuji
- compliance :: Kepatuhan pada aturan, hukum, atau standar yang berlaku
- workflow :: Urutan langkah kerja yang dilakukan berulang
Contoh: Founders can build an **MVP** in days instead of months.

### Dari deskripsi kursus: teknis
- full-stack :: Mencakup tampilan depan (frontend) sekaligus sistem di belakangnya (backend)
- terminal :: Jendela tempat mengetik perintah teks langsung ke komputer
- repository :: Folder proyek kode beserta riwayat semua perubahannya, seperti repo aplikasi Catatan Kuliah ini
- refactoring :: Merapikan isi kode tanpa mengubah fungsinya, seperti merapikan lemari tanpa membuang baju
Contoh: We clean up messy code through **refactoring**.`,
};

const VOCAB_QUESTIONS = {
  'catatan-claude-01': [
    { id: 'q-vocab-01-a', type: 'mc', prompt: '"The agent books the hotel on your behalf." Maksudnya…', options: ['Agen memesan hotel atas namamu', 'Agen memesan hotel di sebelahmu', 'Agen memesan hotel untuk dirinya sendiri', 'Agen membatalkan pesanan hotelmu'], answer: 'Agen memesan hotel atas namamu', explanation: 'On your behalf = atas namamu, mewakili kamu.' },
  ],
  'catatan-claude-02': [
    { id: 'q-vocab-02-a', type: 'mc', prompt: '"Now we\'re going to shift gears to Claude Code." Maksudnya…', options: ['Sekarang kita pindah ke topik Claude Code', 'Sekarang kita mempercepat video', 'Sekarang kita memperbaiki Claude Code', 'Sekarang kita mengulang materi Claude Code'], answer: 'Sekarang kita pindah ke topik Claude Code', explanation: 'Shift gears = ganti fokus, seperti pindah gigi motor.' },
  ],
  'catatan-claude-04': [
    { id: 'q-vocab-04-a', type: 'mc', prompt: '"Please don\'t passively watch the videos." Maksud kalimat ini adalah…', options: ['Jangan cuma menonton tanpa ikut mencoba', 'Jangan menonton videonya terlalu cepat', 'Jangan menonton videonya sendirian', 'Jangan melewatkan satu video pun'], answer: 'Jangan cuma menonton tanpa ikut mencoba', explanation: 'Passively = pasif, hanya menerima.' },
    { id: 'q-vocab-04-b', type: 'tf', prompt: 'Deploy artinya mencari dan memperbaiki kesalahan di kode.', answer: 'false', explanation: 'Itu debug. Deploy = merilis aplikasi supaya bisa dipakai orang lain.' },
    { id: 'q-vocab-04-c', type: 'mc', prompt: 'Mana yang paling tepat untuk "most people are sitting it out"?', options: ['Kebanyakan orang tidak ikut ambil bagian', 'Kebanyakan orang sedang duduk belajar', 'Kebanyakan orang sudah keluar dari kursus', 'Kebanyakan orang menonton dengan serius'], answer: 'Kebanyakan orang tidak ikut ambil bagian', explanation: 'Sit out = tidak ikut serta, hanya menonton dari pinggir.' },
    { id: 'q-vocab-04-d', type: 'tf', prompt: 'Refactoring artinya merapikan kode tanpa mengubah fungsinya.', answer: 'true', explanation: '' },
  ],
};

// Pengguna baru langsung mendapat kosakata di dalam catatannya.
for (const n of MY_NOTES) {
  if (VOCAB[n.id]) n.content += '\n\n' + VOCAB[n.id];
  if (VOCAB_QUESTIONS[n.id]) n.questions = [...(n.questions || []), ...VOCAB_QUESTIONS[n.id]];
}

/* Pembaruan sekali jalan untuk data yang sudah ada di browser (lihat applyNotePatches di core.js). */
const NOTE_PATCH = {
  id: 'vocab-merge-numbering-1',
  titles: {
    'catatan-claude-01': ['Pengantar: AI agent & empat demo Claude', '1 · Pengantar: AI agent & empat demo Claude'],
    'catatan-claude-02': ['Outline 8 modul Claude Masterclass', '2 · Outline 8 modul Claude Masterclass'],
    'catatan-claude-04': ['Tips sukses & rencana belajar (ramah ADHD)', '3 · Tips sukses & rencana belajar (ramah ADHD)'],
    'catatan-claude-03': ['Analogi cepat (ramah ADHD): Claude & AI agent', 'Bonus · Analogi cepat materi 1–2 (ramah ADHD)'],
  },
  moveAfter: ['catatan-claude-03', 'catatan-claude-04'], // catatan bonus pindah ke paling bawah
  removeIfUnchanged: { id: 'catatan-claude-05', fingerprint: '1ivlpkq' }, // catatan kosakata terpisah versi lama
};
