export const profile = {
  name: "Eling Suryo Nugroho",
  role: "Backend / Full Stack Developer",
  email: "elingsuryo@gmail.com",
  phone: "0812-4903-3774",
  whatsapp: "https://wa.me/6281249033774",
  github: "https://github.com/elingsuryo",
  linkedin: "https://linkedin.com/in/eling-suryo-nugroho",
  summary:
    "Lulusan S1 Informatika yang membangun aplikasi web end-to-end dengan Golang, Laravel, dan React TypeScript: dari perancangan REST API, autentikasi, dan basis data sampai antarmuka pengguna. Terbiasa menerapkan Clean Architecture dan Repository Pattern, dan meneliti perbandingan kinerja Golang dan Rust pada layanan backend untuk skripsi.",
};

export type Project = {
  title: string;
  client: string;
  role: string;
  stack: string[];
  points: string[];
};

export const projects: Project[] = [
  {
    title: "Sistem Persuratan",
    client: "SMK Negeri Kartoharjo",
    role: "Full Stack Developer",
    stack: ["React TypeScript", "Golang", "Echo"],
    points: [
      "Sistem manajemen surat masuk dan keluar, dengan autentikasi serta CRUD pengguna dan surat.",
      "Tanda tangan digital berbasis barcode untuk pengelolaan dokumen yang efisien.",
    ],
  },
  {
    title: "Sistem Pengarsipan Surat",
    client: "Puskesmas Kumai",
    role: "Backend Developer",
    stack: ["PHP", "Laravel"],
    points: [
      "REST API, autentikasi, serta pengelolaan data surat dan arsip digital untuk mengefisienkan administrasi dokumen.",
    ],
  },
  {
    title: "Aplikasi Ticketing",
    client: "Capstone Studi Independen MSIB",
    role: "Backend Developer",
    stack: ["Golang", "PostgreSQL"],
    points: [
      "Backend dengan Clean Architecture dan Repository Pattern, dikerjakan dalam tim.",
      "Autentikasi, CRUD data, dan alur pemesanan tiket secara menyeluruh di atas PostgreSQL.",
    ],
  },
  {
    title: "Sistem E-ticketing",
    client: "Skripsi",
    role: "Peneliti & Developer",
    stack: ["Golang", "Rust", "REST API"],
    points: [
      "Sistem e-ticketing web: autentikasi, manajemen dan pencarian acara, serta pemesanan tiket.",
      "Membandingkan Golang dan Rust pada backend: waktu respons, throughput, penggunaan CPU dan memori, serta konkurensi.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Backend", items: ["Golang (Echo, Gin, GORM)", "PHP (Laravel)", "Rust"] },
  { group: "Frontend", items: ["React TypeScript", "JavaScript", "Tailwind CSS"] },
  { group: "Database & messaging", items: ["PostgreSQL", "MySQL", "Redis", "RabbitMQ"] },
  { group: "Konsep", items: ["REST API", "GraphQL", "Clean Architecture", "Repository Pattern", "Design Pattern"] },
  { group: "Tools", items: ["Git / GitHub", "Docker", "Figma"] },
];

export const experience = [
  {
    period: "Sep – Des 2024",
    title: "Studi Independen",
    org: "MIKTII",
    points: [
      "Mempelajari Golang dari dasar hingga lanjutan: design pattern, GraphQL, dan RabbitMQ.",
      "Merancang dan membangun backend aplikasi ticketing bersama peserta lain sebagai proyek akhir.",
    ],
  },
  {
    period: "Feb – Des 2024",
    title: "Koordinator Departemen IPTEK",
    org: "Himpunan Mahasiswa Informatika UAD",
    points: [
      "Memimpin anggota departemen menjalankan agenda dan program kerja.",
      "Merancang seminar, kompetisi, dan kelompok belajar untuk mahasiswa S1 Informatika UAD.",
      "Berkolaborasi dengan komunitas eksternal seperti Jogja Coding House.",
    ],
  },
];

export const education = { school: "Universitas Ahmad Dahlan", program: "S1 Informatika" };
