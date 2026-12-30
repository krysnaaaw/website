export const hero = {
  name: "Kresna Aji Wicaksono",
  role: "Student",
  tagline:
    "Pelajar teknologi yang berfokus pada eksplorasi dan pengembangan solusi digital melalui pemrograman, sistem, dan teknologi informasi.",
};
export const about = {
  text: [
    "Saya merupakan siswa jurusan Sistem Informasi, Jaringan, dan Aplikasi (SIJA) di SMKN 1 Jakarta dengan ketertarikan pada pengembangan software, infrastruktur teknologi, dan pengolahan data.",
    "Saya mengembangkan berbagai proyek di bidang web development, backend engineering, data, dan Internet of Things (IoT) sebagai bentuk penerapan pengetahuan serta eksplorasi teknologi. Melalui pengalaman tersebut, saya berupaya membangun solusi digital yang fungsional, efisien, dan memiliki nilai guna.",
  ],
  facts: [
    "Siswa SIJA di SMKN 1 Jakarta",
    "Berfokus pada pengembangan aplikasi web dan sistem backend",
    "Memiliki ketertarikan pada data engineering dan database",
    "Mengeksplorasi teknologi IoT, networking, dan machine learning",
  ],
  stats: [
    ["01", "Developer Journey"],
    ["∞", "Curiosity"],
    ["24/7", "Keep Exploring"],
  ],
};
export const projects = [
  {
    title: "Kopi CaKz",
    sub: "Coffee Shop Website",
    jp: "コーヒーサイト",
    link: "https://warungkopi.krysnaaw.my.id",
    desc: "Website coffee shop yang menyediakan pengalaman pemesanan produk secara digital. Pengunjung dapat menjelajahi menu, melihat detail produk, mengelola keranjang belanja, dan melanjutkan pemesanan melalui WhatsApp.",
    features: [
      "Landing page dan katalog produk.",
      "Keranjang belanja interaktif.",
      "Formulir data pelanggan.",
      "Integrasi checkout melalui WhatsApp.",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Flappy Bird",
    sub: "Browser Game",
    jp: "ゲーム",
    link: "https://flappybird.krysnaaw.my.id",
    desc: "Game berbasis browser yang mengadaptasi mekanisme permainan Flappy Bird dengan sistem skor, koleksi koin, dan kustomisasi karakter. Mendukung kontrol keyboard dan touchscreen untuk pengalaman bermain di berbagai perangkat.",
    features: [
      "Mekanisme permainan dan collision detection.",
      "Sistem skor dan high score.",
      "Koleksi koin selama permainan.",
      "Shop dan kustomisasi karakter.",
      "Sound effect dan kontrol keyboard/touch.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Canvas"],
  },
  {
    title: "Booku",
    sub: "Dynamic Online Bookstore",
    jp: "ブックストア",
    link: "https://booku.krysnaaw.my.id",
    desc: "Platform toko buku online berbasis Flask yang menyediakan pengalaman berbelanja buku secara digital. Dilengkapi sistem autentikasi pengguna, pengelolaan katalog, transaksi, serta fitur interaksi komunitas.",
    features: [
      "Registrasi dan autentikasi pengguna.",
      "Katalog dan pengelolaan buku.",
      "Keranjang belanja dan checkout.",
      "Wishlist untuk menyimpan buku.",
      "Forum diskusi pengguna.",
      "Unggah gambar.",
      "Dashboard administrator.",
    ],
    tech: ["Python", "Flask", "MariaDB", "Jinja"],
  },
  {
    title: "Kassai",
    sub: "Point of Sale System",
    jp: "レジアプリ",
    link: "https://kassai.krysnaaw.my.id",
    desc: "Aplikasi kasir digital yang dirancang untuk membantu UMKM dalam mengelola transaksi dan inventaris secara terintegrasi. Sistem menghubungkan proses penjualan, pengelolaan stok, dan pencatatan transaksi dalam satu platform.",
    features: [
      "Autentikasi JWT dengan role admin dan kasir.",
      "Pengelolaan produk dan inventaris.",
      "Pemindaian barcode.",
      "Keranjang transaksi interaktif.",
      "Proses checkout dan pembuatan struk.",
      "Riwayat dan pencatatan transaksi.",
      "Laporan penjualan.",
      "Backup data secara offline.",
    ],
    tech: ["React", "Node.js", "Express.js", "MySQL"],
  },
  {
    title: "Caresense",
    sub: "IoT-Based Fall Detection System",
    jp: "アイオーティー",
    link: "https://caresense.krysnaaw.my.id",
    desc: "Proyek Internet of Things berupa gelang pintar yang dirancang untuk mendukung pemantauan kondisi lansia. Sistem memanfaatkan sensor untuk membaca detak jantung, suhu tubuh, dan pergerakan, kemudian mengolah data tersebut sebagai bagian dari pemantauan aktivitas dan kondisi pengguna.",
    features: [
      "Pemantauan detak jantung.",
      "Pembacaan suhu tubuh.",
      "Pemantauan pergerakan melalui sensor.",
      "Integrasi perangkat IoT dan sistem pemantauan.",
      "Pengolahan data sensor untuk mendukung fungsi deteksi jatuh.",
    ],
    tech: ["Python", "Machine Learning", "ESP32"],
  },
  
];
export const experiences = [
  {
    title: "Sistem Informasi, Jaringan, dan Aplikasi (SIJA)",
    org: "SMKN 1 Jakarta",
    period: "2024 – Sekarang",
    desc: "Menempuh pendidikan di bidang teknologi informasi dengan mempelajari pengembangan perangkat lunak, jaringan komputer, administrasi sistem, dan pengelolaan database. Menerapkan pengetahuan melalui tugas pembelajaran dan berbagai proyek mandiri.",
    tags: ["Web Development", "Networking", "Database", "Linux"],
  },
  {
    title: "Samsung Innovation Campus Batch 7",
    org: "Dibimbing ID",
    period: "Agustus 2025 – Februari 2026",
    desc: "Mengikuti program pengembangan keterampilan teknologi yang berfokus pada Internet of Things (IoT) dan Machine Learning. Mengembangkan proyek berbasis sensor, mengintegrasikan data perangkat ke dalam dashboard pemantauan, serta mengeksplorasi penerapan Machine Learning untuk analisis dan prediksi data sensor.",
    tags: ["Python", "IoT", "Machine Learning"],
  },
  {
    title: "Digital Skill Fair 44.0 — Data Engineer",
    org: "Dibimbing ID",
    period: "Oktober 2025",
    desc: "Mempelajari proses pengumpulan dan pengolahan data menggunakan Python. Melakukan web scraping untuk memperoleh data, dilanjutkan dengan proses pembersihan dan persiapan data untuk kebutuhan analisis.",
    tags: ["Python", "Web Scraping", "Data Processing"],
  },
  {
    title: "Digital Skill Fair 55.0 — Data Analytics",
    org: "Dibimbing ID",
    period: "Oktober 2026",
    desc: "Mempelajari proses analisis data menggunakan Python dan SQL, mulai dari pengambilan data dari database hingga pengolahan dan eksplorasi data. Mengidentifikasi pola, tren, serta insight untuk mendukung pemahaman dan pengambilan keputusan berbasis data.",
    tags: ["Python", "SQL", "Data Analytics"],
  },
];
export const skills = [
  [
    "Web Development",
    [
      "Membangun antarmuka web yang responsif dan interaktif.",
      "Mengembangkan logika aplikasi dan REST API.",
      "Merancang struktur database, relasi tabel, dan pengelolaan data.",
      "Mengintegrasikan frontend, backend, dan database.",
    ],
  ],
  [
    "Data & Programming",
    [
      "Mengembangkan aplikasi, otomasi, dan pengolahan data.",
      "Mengumpulkan, membersihkan, dan mengolah data.",
      "Mengeksplorasi data untuk memperoleh informasi.",
      "Mengeksplorasi penerapan Machine Learning untuk analisis data.",
    ],
  ],
  [
    "IoT & Networking",
    [
      "Mengembangkan sistem berbasis perangkat dan sensor.",
      "Menghubungkan perangkat dan membaca data sensor.",
      "Mengintegrasikan komunikasi antarperangkat.",
      "Mengelola jaringan dan konektivitas sistem.",
    ],
  ],
  [
    "Infrastructure & Deployment",
    [
      "Mengelola sistem operasi dan server.",
      "Mengemas aplikasi menggunakan container.",
      "Melakukan deployment dan konfigurasi layanan.",
      "Mengelola domain, DNS, dan akses server.",
    ],
  ],
];
export const tools = [
  ["Frontend", ["React", "Vite", "HTML", "CSS", "JavaScript", "Tailwind CSS"]],
  [
    "Backend & Database",
    [
      "Node.js",
      "Express.js",
      "Python",
      "Flask",
      "FastAPI",
      "MySQL",
      "MariaDB",
      "SQLite",
    ],
  ],
  [
    "Data & IoT",
    ["NumPy", "Blynk", "MQTT", "ESP32", "Plotly Dash", "Streamlit"],
  ],
  [
    "DevOps & Infrastructure",
    ["Linux", "Docker", "Nginx", "Apache", "Cloudflare"],
  ],
  ["Development Tools", ["Git", "GitHub", "VS Code"]],
];
export const socials = [
  ["GitHub", "krysnaaaw", "https://github.com/krysnaaaw"],
  [
    "LinkedIn",
    "Kresna Aji Wicaksono",
    "https://www.linkedin.com/in/kresna-aji-wicaksono-a99a3838b",
  ],
  ["Instagram", "krysnaaw._", "https://www.instagram.com/krysnaaw._"],
  ["CV", "Lihat/Unduh CV", "/Kresna-Aji-Wicaksono-CV.pdf"],
  [
    "Email",
    "kresnawicaksono793@gmail.com",
    "mailto:kresnawicaksono793@gmail.com",
  ],
];
