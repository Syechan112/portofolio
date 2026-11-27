import hiplatyImg from "../assets/projects/hiplaty.webp";
import nusacodeImg from "../assets/projects/nusacode.webp";
import atheriaImg from "../assets/projects/atheria.webp";
import superposImg from "../assets/projects/superpos.png";
import gearflowImg from "../assets/projects/gear-flow.webp";
import habitatImg from "../assets/projects/habit-property.webp";
import smkImg from "../assets/projects/smks-babunnajah.webp";
import aurelImg from "../assets/projects/aurel-coffe.webp";

export const portfolioData = {
  personal: {
    name: "SYEHAN MOCHSIN ALTHUBAITI",
    role: {
      en: "WEB DEVELOPER & PRODUCT BUILDER",
      id: "WEB DEVELOPER & PRODUCT BUILDER",
    },
    tagline: {
      en: "Turning Ideas Into Digital Products.",
      id: "Mengubah Ide Menjadi Produk Digital.",
    },
    bio: {
      en: "I turn ideas and practical needs into functional web products. I combine solid development fundamentals, modern tools, and AI-assisted workflows to move from concept to working solutions.",
      id: "Saya mengubah ide dan kebutuhan nyata menjadi produk web yang fungsional. Saya menggabungkan fondasi pengembangan software, teknologi modern, dan workflow berbantuan AI untuk membawa konsep menjadi solusi yang bisa digunakan.",
    },
    available: true,
    location: {
      en: "Jakarta, Indonesia / Remote Worldwide",
      id: "Jakarta, Indonesia / Remote Seluruh Dunia",
    },
    stats: [
      {
        value: 9,
        suffix: "+",
        label: {
          en: "Projects Showcased",
          id: "Proyek Ditampilkan",
        },
      },
      {
        value: 3,
        suffix: "",
        label: {
          en: "Core Development Layers",
          id: "Fondasi Pengembangan",
        },
      },
    ],
    social: {
      github: "https://github.com/Syechan112",
      linkedin: "https://www.linkedin.com/in/syehan-mochsin-althubaiti/",
      instagram: "https://www.instagram.com/shynns_22/",
      email: "syechanmochsinalthubaiti@gmail.com",
    },
  },

  hero: {
    headingPrefix: {
      en: "Ideas are everywhere.",
      id: "Ide ada di mana-mana.",
    },
    headingHighlight: {
      en: "I build what matters.",
      id: "Saya mewujudkan yang berarti.",
    },
    viewProjects: {
      en: "View Projects",
      id: "Lihat Proyek",
    },
    getInTouch: {
      en: "Get in Touch",
      id: "Hubungi Saya",
    },
  },

  nav: {
    links: [
      {
        name: {
          en: "About",
          id: "Tentang",
        },
        hash: "#about",
      },
      {
        name: {
          en: "Services",
          id: "Layanan",
        },
        hash: "#services",
      },
      {
        name: {
          en: "Why Me",
          id: "Keunggulan",
        },
        hash: "#why-me",
      },
      {
        name: {
          en: "Portfolio",
          id: "Portofolio",
        },
        hash: "#portfolio",
      },
    ],
    contactBtn: {
      en: "Contact",
      id: "Kontak",
    },
    contactMeBtn: {
      en: "Contact Me",
      id: "Hubungi Saya",
    },
  },

  tickerItems: {
    en: [
      "Digital Product Development",
      "User-Focused Experiences",
      "Product Implementation",
      "Interface & Experience Design",
      "Web Performance & Reliability",
      "Interactive Web Applications",
      "Practical Engineering",
      "AI-Assisted Development",
    ],
    id: [
      "Pengembangan Produk Digital",
      "Pengalaman Berorientasi Pengguna",
      "Implementasi Produk",
      "Desain Antarmuka & Pengalaman",
      "Performa & Keandalan Web",
      "Aplikasi Web Interaktif",
      "Praktik Engineering",
      "Pengembangan Berbantuan AI",
    ],
  },

  services: {
    badge: {
      en: "02 — Services",
      id: "02 — Layanan",
    },
    title: {
      en: "From Ideas to Working Products.",
      id: "Dari Ide Menjadi Produk.",
    },
    subtitle: {
      en: "I build practical digital solutions around real needs — from clear business websites to web applications that support everyday operations.",
      id: "Saya membangun solusi digital berdasarkan kebutuhan nyata — mulai dari website bisnis yang jelas hingga aplikasi web untuk mendukung aktivitas operasional.",
    },
    footerLabel: {
      en: "Selected capabilities",
      id: "Keahlian pilihan",
    },
    footerCount: {
      en: "services",
      id: "layanan",
    },
    items: [
      {
        id: "frontend",
        title: {
          en: "Frontend Development",
          id: "Pengembangan Frontend",
        },
        description: {
          en: "Creating clear, responsive interfaces that help people understand a product and use it comfortably across devices.",
          id: "Membangun antarmuka yang jelas dan responsif agar pengguna dapat memahami produk dan menggunakannya dengan nyaman di berbagai perangkat.",
        },
        icon: "Code2",
        tags: ["React", "Vue", "JavaScript", "Tailwind CSS"],
        stats: {
          en: "Modern Web Interfaces",
          id: "Antarmuka Web Modern",
        },
      },
      {
        id: "backend",
        title: {
          en: "Backend Development",
          id: "Pengembangan Backend",
        },
        description: {
          en: "Connecting application features through backend logic, APIs, authentication, and dependable data handling.",
          id: "Menghubungkan fitur aplikasi melalui logika backend, API, autentikasi, dan pengelolaan data yang terstruktur.",
        },
        icon: "Server",
        tags: ["PHP", "Laravel", "Blade", "REST API"],
        stats: {
          en: "Web Application Logic",
          id: "Logika Aplikasi Web",
        },
      },
      {
        id: "database",
        title: {
          en: "Database Management",
          id: "Manajemen Basis Data",
        },
        description: {
          en: "Structuring application data so information, relationships, and everyday workflows stay organized and maintainable.",
          id: "Menyusun basis data agar informasi, relasi, dan alur kerja aplikasi tetap terorganisasi serta mudah dikelola.",
        },
        icon: "Database",
        tags: ["MySQL", "SQLite", "PostgreSQL", "Database Design", "CRUD"],
        stats: {
          en: "Structured Data",
          id: "Data Terstruktur",
        },
      },
      {
        id: "fullstack",
        title: {
          en: "Full-Stack Development",
          id: "Pengembangan Full-Stack",
        },
        description: {
          en: "Bringing interfaces, backend services, and databases together into usable applications shaped around real-world requirements.",
          id: "Menggabungkan antarmuka, layanan backend, dan basis data menjadi aplikasi yang dirancang berdasarkan kebutuhan nyata.",
        },
        icon: "Layers3",
        tags: ["React", "Laravel", "MySQL", "Next Js"],
        stats: {
          en: "End-to-End Development",
          id: "Pengembangan End-to-End",
        },
      },
    ],
  },

  experience: [
    {
      period: "08/2026 — Present | Indonesia",
      role: "Co-Founder & Web Developer",
      company: "NusaCode",
      link: "https://nusa-code.vercel.app/",
      description: {
        en: "• Co-founded a two-person web development agency with a focus on website development.\n• Developed the agency's own website and digital presence.\n• Handled frontend development and technical implementation.\n• Collaborated with a partner on technical planning and development.",
        id: "• Mendirikan agensi pengembangan web beranggotakan dua orang dengan fokus pada pembuatan website.\n• Mengembangkan website resmi dan kehadiran digital agensi.\n• Menangani pengembangan frontend dan implementasi teknis.\n• Berkolaborasi dengan mitra dalam perencanaan teknis dan pengembangan.",
      },
      skills: [
        "Web Development",
        "Frontend Development",
        "Vue.js",
        "React",
        "Tailwind CSS",
      ],
    },
    {
      period: "06/2024 — 08/2024 | Serang, Banten",
      role: "Data Support & Web Development Intern",
      company: "Kejaksaan Negeri Serang",
      description: {
        en: "• Collaborated within an engineering team to develop and refine user interface components for internal web systems using HTML, CSS, Bootstrap, and JavaScript.\n• Digitized physical court and suspect case records into secure digital databases and structured Excel spreadsheets, significantly expediting data retrieval workflows.\n• Maintained high data accuracy during high-volume manual record processing and administrative archive management.",
        id: "• Berkolaborasi dengan tim engineering untuk mengembangkan dan menyempurnakan komponen antarmuka sistem web internal menggunakan HTML, CSS, Bootstrap, dan JavaScript.\n• Mendigitalkan berkas perkara dan catatan pengadilan fisik ke dalam basis data digital yang aman serta spreadsheet Excel terstruktur guna mempercepat alur temu kembali data.\n• Menjaga akurasi data yang tinggi selama pemrosesan arsip manual bervolume besar dan pengelolaan arsip administrasi.",
      },
      skills: [
        "HTML",
        "CSS",
        "Bootstrap",
        "JavaScript",
        "Database Management",
        "Data Processing",
      ],
    },
  ],

  whyHireMe: {
    badge: {
      en: "03 — Why Me",
      id: "03 — Keunggulan",
    },
    title: {
      en: "Why Build With Me?",
      id: "Mengapa Membangun Bersama Saya?",
    },
    subtitle: {
      en: "A practical approach to understanding needs, choosing the right tools, and turning ideas into working products.",
      id: "Pendekatan praktis untuk memahami kebutuhan, memilih tools yang tepat, dan mengubah ide menjadi produk yang berfungsi.",
    },
    nextBadge: {
      en: "04 — What's next",
      id: "04 — Langkah Selanjutnya",
    },
    nextTitle: {
      en: "And this is only\nthe beginning.",
      id: "Dan ini baru\npermulaan.",
    },
    scrollText: {
      en: "SCROLL",
      id: "GULIR",
    },
    points: [
      {
        title: {
          en: "Understand & Build",
          id: "Pahami & Bangun",
        },
        description: {
          en: "I connect product goals with design and implementation, turning ideas into interfaces people can actually use.",
          id: "Menghubungkan tujuan produk dengan desain dan implementasi, lalu mengubah ide menjadi antarmuka yang benar-benar bisa digunakan.",
        },
        icon: "Code2",
      },
      {
        title: {
          en: "Designed for People",
          id: "Dirancang untuk Pengguna",
        },
        description: {
          en: "I focus on clear structure, responsive layouts, and intuitive interactions so the experience feels natural across devices.",
          id: "Berfokus pada struktur yang jelas, layout responsif, dan interaksi intuitif agar pengalaman penggunaan terasa nyaman di berbagai perangkat.",
        },
        icon: "Monitor",
      },
      {
        title: {
          en: "Practical Problem Solving",
          id: "Pemecahan Masalah Praktis",
        },
        description: {
          en: "I start with the problem, then choose an approach that fits the scope instead of adding complexity for its own sake.",
          id: "Memulai dari masalah yang perlu diselesaikan, lalu memilih pendekatan yang sesuai kebutuhan tanpa menambah kompleksitas yang tidak perlu.",
        },
        icon: "Lightbulb",
      },
      {
        title: {
          en: "Building with AI",
          id: "Berkembang Bersama AI",
        },
        description: {
          en: "I use AI as a collaborative tool for exploring ideas, debugging, and accelerating routine work — while reviewing the output and owning the technical decisions.",
          id: "Saya memanfaatkan AI untuk mengeksplorasi ide, membantu debugging, dan mempercepat pekerjaan rutin — sambil tetap mengevaluasi hasil dan bertanggung jawab atas keputusan teknis.",
        },
        icon: "TrendingUp",
      },
    ],
  },

  portfolio: {
    badge: {
      en: "04 — Portfolio",
      id: "04 — Portofolio",
    },
    title: {
      en: "Products in Practice.",
      id: "Produk yang Dibangun.",
    },
    categories: [
      { id: "All", label: { en: "All", id: "Semua" } },
      { id: "Web", label: { en: "Web", id: "Web" } },
      { id: "Frontend", label: { en: "Frontend", id: "Frontend" } },
      { id: "Backend", label: { en: "Backend", id: "Backend" } },
    ],
    exploreBtn: {
      en: "Explore ↗",
      id: "Jelajahi ↗",
    },
    projects: [
      {
        id: 1,
        title: "Super POS",
        category: "Web",
        tagline: {
          en: "A demo-ready POS and inventory application designed to make sales and stock workflows easier to manage.",
          id: "Aplikasi demo POS dan inventaris yang dirancang untuk membantu pengelolaan transaksi penjualan dan stok.",
        },
        description: {
          en: "A responsive web-based Point of Sale (POS) and inventory management demo for retail stores, cafes, and small businesses. It includes multi-role access, stock tracking, barcode-scanner simulation, receipt printing, and sales analytics with PDF and Excel export.\n\nThe demo uses LocalStorage with sample products, transactions, and accounts, so the main workflows can be explored without configuring an external database.",
          id: "Demo aplikasi Point of Sale (POS) dan manajemen inventaris berbasis web yang responsif untuk toko retail, kafe, dan bisnis kecil. Fitur yang tersedia mencakup akses multi-role, pelacakan stok, simulasi pemindai barcode, pencetakan struk, serta analitik penjualan dengan ekspor PDF dan Excel.\n\nDemo menggunakan LocalStorage dengan data contoh produk, transaksi, dan akun sehingga alur utama dapat dicoba tanpa konfigurasi database eksternal.",
        },
        tags: [
          "React",
          "Tailwind CSS",
          "Vite",
          "LocalStorage",
          "POS & Kasir",
          "Analytics",
        ],
        live: "https://demo-pos-swart.vercel.app/",
        github: "https://github.com/Syechan112/demo-pos-v1",
        image: superposImg,
        featured: true,
      },
      {
        id: 2,
        title: "HiPlaty",
        category: "Web",
        tagline: {
          en: "A role-based learning platform designed to bring learning activities and course management into one place.",
          id: "Platform pembelajaran berbasis peran untuk menyatukan aktivitas belajar dan pengelolaan kelas dalam satu tempat.",
        },
        tags: ["React 19", "Tailwind CSS", "Vite", "PostgreSQL"],
        live: "https://hi-platy.vercel.app",
        github: "https://github.com/Syechan112/HiPlaty",
        image: hiplatyImg,
        featured: true,
      },
      {
        id: 3,
        title: "Nusa Code",
        category: "Web",
        tagline: {
          en: "A digital service platform that helps local businesses understand available services and start a consultation.",
          id: "Platform layanan digital yang membantu bisnis lokal memahami layanan dan memulai konsultasi dengan mudah.",
        },
        tags: ["Vue.js", "Tailwind CSS"],
        live: "https://nusa-code.vercel.app",
        github: "https://github.com/Syechan112/nusa-code",
        image: nusacodeImg,
        featured: true,
      },
      {
        id: 4,
        title: "Aetheria",
        category: "Web",
        tagline: {
          en: "A company website presenting commercial facility care services through a clear structure and responsive experience.",
          id: "Website perusahaan untuk memperkenalkan layanan perawatan fasilitas komersial melalui struktur informasi yang jelas dan tampilan responsif.",
        },
        tags: ["Vue.js", "Tailwind CSS", "Vite"],
        live: "https://aetheria-profile.vercel.app/",
        github: "https://github.com/Syechan112/aetheria-profile",
        image: atheriaImg,
        featured: true,
      },
      {
        id: 5,
        title: "E-Procurement API",
        category: "Backend",
        tagline: {
          en: "A backend API project for managing vendors, product catalogs, authentication, and related data.",
          id: "Proyek backend API untuk mengelola vendor, katalog produk, autentikasi, dan relasi data.",
        },
        tags: ["Laravel", "PHP", "MySQL", "Sanctum"],
        github: "https://github.com/Syechan112/vendor-procurement-system",
        featured: false,
      },
      {
        id: 6,
        title: "Sistem Absensi Sekolah",
        category: "Web",
        tagline: {
          en: "A school attendance application with reporting and role-based management workflows.",
          id: "Aplikasi presensi siswa dengan alur pelaporan dan pengelolaan sekolah berbasis peran.",
        },
        tags: ["Laravel", "PHP", "Blade", "Alpine.js", "Tailwind CSS"],
        github: "https://github.com/Syechan112/Absensi-Sekolah",
        featured: false,
      },
      {
        id: 7,
        title: "Aroma Kopi",
        category: "Frontend",
        tagline: {
          en: "A responsive coffee shop website with an interactive menu and a straightforward browsing experience.",
          id: "Website coffee shop responsif dengan menu interaktif dan navigasi yang intuitif.",
        },
        tags: ["HTML", "JavaScript", "CSS", "Tailwind CSS"],
        github: "https://github.com/Syechan112/coffe-shop",
        featured: false,
      },
      {
        id: 8,
        title: "Blog Post Laravel",
        category: "Web",
        tagline: {
          en: "Dynamic blog platform with post management, categories, user authentication, and comments.",
          id: "Platform blog dinamis dengan manajemen artikel, kategori, autentikasi pengguna, dan komentar.",
        },
        tags: ["Laravel 11", "PHP", "Blade", "Alpine.js", "Tailwind CSS"],
        github: "https://github.com/Syechan112/blog-post",
        featured: false,
      },
      {
        id: 9,
        title: "Todo List Laravel",
        category: "Web",
        tagline: {
          en: "Simple task management app built around CRUD operations with a dynamic Laravel and Blade interface.",
          id: "Aplikasi manajemen tugas berbasis operasi CRUD dengan antarmuka dinamis Laravel dan Blade.",
        },
        tags: ["Laravel", "PHP", "Blade", "JavaScript"],
        github: "https://github.com/Syechan112/todo-list",
        featured: false,
      },
      {
        id: 10,
        title: "Cliper Tools",
        category: "Web",
        tagline: {
          en: "Local AI Video Clipper to turn long YouTube videos into short vertical clips for TikTok/Reels.",
          id: "Alat pemotong video AI lokal untuk mengubah video YouTube panjang menjadi klip vertikal pendek untuk TikTok/Reels.",
        },
        description: {
          en: "A comprehensive tool for video editors. Pipeline: YouTube URL -> download (yt-dlp) -> transcript (Whisper local) -> AI analysis (Gemini / Ollama) -> clip selection -> FFmpeg render -> burn subtitles. Built for local efficiency.",
          id: "Alat komprehensif untuk editor video. Alur: URL YouTube -> unduh (yt-dlp) -> transkrip (Whisper lokal) -> analisis AI (Gemini / Ollama) -> pemilihan klip -> render FFmpeg -> burn subtitle. Dibangun untuk efisiensi lokal.",
        },
        tags: ["FastAPI", "React", "Whisper", "FFmpeg", "Gemini AI"],
        github: "https://github.com/Syechan112/cliper-tools",
        image: null, // fallback: GitHub opengraph (Portfolio.jsx auto-generate dari repo)
        featured: true,
      },
      {
        id: 11,
        title: "Gearflow",
        category: "Web",
        tagline: {
          en: "Rental website for heavy equipment and tools with a clean catalog and booking flow.",
          id: "Website penyewaan alat berat dan peralatan dengan katalog bersih dan alur pemesanan.",
        },
        tags: ["React", "Vite", "Tailwind CSS"],
        live: "https://gearflow-rental-website.vercel.app/catalog",
        github: "https://github.com/Syechan112/gearflow-rental-website",
        image: gearflowImg,
        featured: true,
      },
      {
        id: 12,
        title: "Habitat Property",
        category: "Web",
        tagline: {
          en: "Modern real estate platform with advanced filtering and property management interface.",
          id: "Platform properti modern dengan filter canggih dan antarmuka manajemen properti.",
        },
        tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
        live: "https://habitat-property-eosin.vercel.app/",
        github: "https://github.com/Syechan112/habitat-property",
        image: habitatImg,
        featured: true,
      },
      {
        id: 13,
        title: "SMK Babunnajah",
        category: "Web",
        tagline: {
          en: "Official school website prototype with GSAP animations and editorial design.",
          id: "Prototipe website resmi sekolah dengan animasi GSAP dan desain editorial.",
        },
        tags: ["React 19", "Vite", "Tailwind CSS", "GSAP"],
        live: "https://smk-babunnajah-website.vercel.app/",
        github: "https://github.com/Syechan112/smk-babunnajah-website",
        image: smkImg,
        featured: true,
      },
      {
        id: 14,
        title: "Aurel Coffe",
        category: "Web",
        tagline: {
          en: "Artisanal roastery website with interactive flavor discovery and sensory profile visualization.",
          id: "Website roastery kopi dengan penemuan rasa interaktif dan visualisasi profil sensorik.",
        },
        tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
        live: "https://aurel-coffe.vercel.app/",
        github: "https://github.com/Syechan112/aurel-coffe",
        image: aurelImg,
        featured: true,
      },
    ],
  },

  testimonials: [],

  about: {
    badge: {
      en: "01 — About",
      id: "01 — Tentang",
    },
    subBadge: "Profile / 2026",
    number: "01",
    headline: {
      en: "Building Useful Products Through Human Thinking and AI Collaboration.",
      id: "Membangun Produk Bermanfaat melalui Pemikiran Manusia dan Kolaborasi AI.",
    },
    summary: {
      en: "I build web products by starting with a simple question: what needs to work better? From business websites to management applications, I focus on turning ideas and practical needs into clear, functional experiences.\n\nSoftware development is changing. I do not believe every solution needs to be built from zero. I use established frameworks, existing tools, and AI as a collaborator to explore approaches, accelerate development, and work through technical challenges. I still take responsibility for understanding the implementation, reviewing the output, and making the decisions that shape the product.",
      id: "Saya membangun produk web dengan memulai dari satu pertanyaan sederhana: apa yang perlu dibuat menjadi lebih baik? Mulai dari website bisnis hingga aplikasi manajemen, saya berfokus mengubah ide dan kebutuhan praktis menjadi pengalaman digital yang jelas dan fungsional.\n\nDunia pengembangan software terus berubah. Menurut saya, tidak semua solusi harus dibangun dari nol. Saya memanfaatkan framework, tools yang sudah tersedia, dan AI sebagai partner untuk mengeksplorasi pendekatan, mempercepat pengembangan, serta menghadapi tantangan teknis. Saya tetap bertanggung jawab untuk memahami implementasi, mengevaluasi hasil, dan mengambil keputusan yang membentuk produk.",
    },
    technicalStackHeader: {
      en: "Technical Stack",
      id: "Keahlian Teknis",
    },
    technicalStack: [
      {
        label: {
          en: "Languages",
          id: "Bahasa Pemrograman",
        },
        items: ["PHP", "JavaScript", "HTML", "CSS"],
      },
      {
        label: {
          en: "Frameworks & Libraries",
          id: "Framework & Library",
        },
        items: [
          "Laravel",
          "Vue Js",
          "React Js",
          "Tailwind CSS",
          "Alpine Js",
          "Next Js",
        ],
      },
      {
        label: {
          en: "Databases",
          id: "Basis Data",
        },
        items: ["SQLite", "MySQL", "PostgreSQL"],
      },
    ],
    background: {
      tag: {
        en: "Background",
        id: "Latar Belakang",
      },
      title: {
        en: "Experience,\nlearning &\nmilestones.",
        id: "Pengalaman,\npembelajaran &\npencapaian.",
      },
    },
    sectionTitles: {
      experience: {
        en: "01  Experience",
        id: "01  Pengalaman Kerja",
      },
      education: {
        en: "02  Education",
        id: "02  Pendidikan",
      },
      achievements: {
        en: "03  Achievements",
        id: "03  Pencapaian",
      },
      certifications: {
        en: "04  Sertifikasi",
        id: "04  Sertifikasi",
      },
    },
    education: [
      {
        title: {
          en: "Software Engineering Major",
          id: "Rekayasa Perangkat Lunak (RPL)",
        },
        school: "SMKS BABUNNAJAH MENES",
        period: "2022 — 2025",
      },
    ],
    achievements: [
      {
        title: {
          en: "Certified Competency — Software Engineering",
          id: "Uji Kompetensi Keahlian — Rekayasa Perangkat Lunak",
        },
        year: "2025",
        link: "https://drive.google.com/file/d/1Avzsx__NQuF--1ZwJIzYHzx_4QbNLJXX/view?usp=drive_link",
        description: {
          en: 'Completed and passed the Vocational Competency Assessment with a "Highly Competent" grade by engineering a Discount Calculation Application. Key technical competencies demonstrated:',
          id: 'Menyelesaikan dan lulus Uji Kompetensi Keahlian (UKK) dengan predikat "Sangat Kompeten" melalui pembuatan Aplikasi Perhitungan Diskon. Kompetensi teknis yang ditunjukkan:',
        },
        details: {
          en: [
            "Implementing structured programming and data structures",
            "Writing clean code following industry guidelines and best practices",
            "Executing application debugging and system setup",
          ],
          id: [
            "Menerapkan pemrograman terstruktur dan struktur data",
            "Menulis kode bersih sesuai standar dan praktik terbaik industri",
            "Melakukan debugging aplikasi dan konfigurasi sistem",
          ],
        },
      },
      {
        title: {
          en: "E-Commerce System with Telegram API Integration",
          id: "Sistem E-Commerce Terintegrasi Telegram API",
        },
        year: "2025",
        link: "https://drive.google.com/drive/folders/1E0Yky14xWTY5J_LSJmUnenwAaNo5yrgT?usp=sharing",
        description: {
          en: "Designed a web-based sales platform featuring automated transaction notifications delivered directly to mobile devices via the Telegram Bot API. Successfully presented a live application demo to representatives from the Regional Department of Education during a technology exhibition, earning official appreciation and support for the system's technical execution.",
          id: "Merancang platform penjualan berbasis web dengan notifikasi transaksi otomatis langsung ke perangkat seluler via Telegram Bot API. Sukses mendemonstrasikan aplikasi secara langsung kepada perwakilan Dinas Pendidikan Daerah pada pameran teknologi, serta memperoleh apresiasi resmi atas eksekusi teknis sistem.",
        },
      },
      {
        title: {
          en: "Responsive Web Developer",
          id: "Pengembang Web Responsif",
        },
        year: "2025",
        link: "https://drive.google.com/file/d/1r7dR5nlKWpOEL9ULmFTxUzSwlA9Ly9Pt/view?usp=drive_link",
        description: {
          en: "Achieved global developer certification by dedicating 300+ hours to mastering core front-end technology principles. Built and delivered fully responsive, accessible, and interactive web interfaces optimized across mobile, tablet, and desktop devices, meeting strict automated code quality and validation benchmarks.",
          id: "Meraih sertifikasi developer global dengan mendedikasikan 300+ jam untuk mendalami prinsip teknologi front-end. Membangun dan merilis antarmuka web yang responsif, aksesibel, dan interaktif yang dioptimalkan untuk perangkat seluler, tablet, dan desktop dengan memenuhi standar validasi kode yang ketat.",
        },
      },
    ],
    certifications: [
      {
        title: {
          en: "Software Engineering Competency Certificate — UKK",
          id: "Sertifikat Kompetensi Keahlian RPL — UKK",
        },
        issuer: "SMKS BABUNNAJAH MENES",
        year: "2025",
      },
      {
        title: {
          en: "User-Focused Experiences Certification",
          id: "Sertifikasi Pengalaman Berorientasi Pengguna",
        },
        issuer: "freeCodeCamp",
        year: "2025",
      },
    ],
  },

  cta: {
    badge: {
      en: "05 — Contact",
      id: "05 — Kontak",
    },
    headline: {
      en: "Have a project\nin mind?",
      id: "Punya rencana\nproyek?",
    },
    subtext: {
      en: "Open to projects and collaborations focused on building useful digital solutions.",
      id: "Terbuka untuk proyek dan kolaborasi dalam membangun solusi digital yang bermanfaat.",
    },
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    whatsappButton: {
      en: "Say what you need",
      id: "Sampaikan kebutuhan Anda",
    },
    modalTitle: {
      en: "Send via WhatsApp",
      id: "Kirim via WhatsApp",
    },
    modalPhone: "+62 897-9673-149",
    modalPlaceholder: {
      en: "Your message...",
      id: "Tulis pesan Anda di sini...",
    },
    modalSend: {
      en: "Send",
      id: "Kirim",
    },
    footerTagline: {
      en: "Build something useful.",
      id: "Bangun sesuatu yang bermanfaat.",
    },
  },

  footer: {
    badge: {
      en: "Portfolio",
      id: "Portofolio",
    },
    headline: {
      en: "Let's make\nsomething good.",
      id: "Mari buat\nsesuatu yang hebat.",
    },
    navLabel: {
      en: "Navigation",
      id: "Navigasi",
    },
    connectLabel: {
      en: "Connect",
      id: "Koneksi",
    },
    backToTop: {
      en: "Back to top",
      id: "Kembali ke atas",
    },
    builtWith: {
      en: "Built with React & Tailwind CSS",
      id: "Dibuat dengan React & Tailwind CSS",
    },
  },

  seo: {
    en: {
      title: "Syehan Mochsin Althubaiti — Web Developer & Product Builder",
      description:
        "Portfolio of Syehan Mochsin Althubaiti — a web developer and digital product builder turning ideas into functional web solutions with modern technology and AI-assisted workflows.",
      ogDescription:
        "Turning ideas into functional digital products through modern web development and AI collaboration. Explore selected projects, technical foundations, and experience.",
    },
    id: {
      title: "Syehan Mochsin Althubaiti — Web Developer & Product Builder",
      description:
        "Portofolio Syehan Mochsin Althubaiti — Web Developer & Product Builder yang mengubah ide menjadi produk digital fungsional dengan teknologi modern dan workflow berbantuan AI.",
      ogDescription:
        "Membangun aplikasi web responsif dengan kode bersih dan alur kerja AI modern. Jelajahi proyek terbaru, keahlian teknis, dan pengalaman saya.",
    },
  },
};
