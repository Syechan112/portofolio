# Website Content & Typography Report

## 1. Typography System (Global)

| Element | Font | Size | Style |
|---|---|---|---|
| Body | Inter, system-ui | 16px | antialiased, `#111111` (light) / `#ffffff` (dark) |
| H1 (Hero) | Inter | 48–72px (`text-5xl`–`text-8xl`) | `font-bold tracking-tighter leading-[1.08]` |
| Section Headings | Inter | 48–96px (`text-4xl`–`text-8xl`) | `font-bold` |
| Body text | Inter | 14–20px (`text-sm`–`text-xl`) | `leading-relaxed`, `text-neutral-600/400` |
| Labels/Badges | Monospace | 10–12px (`text-[10px]`–`text-xs`) | `uppercase tracking-widest` |
| Stats numbers | Inter | 30–36px | `font-bold tracking-tight` |
| Accent color | — | — | `#dc2626` (selection + `--accent`) |

Warna latar: light `#ffffff`, dark `#0a0a0a` (neutral-950). Scrollbar 8px custom.

## 2. Actual Website Content (Multilingual)

### 2.1 Navbar (Header)
- **Logo**: "SYEHAN MOCHSIN ALTHUBAITI"
- **Links (EN / ID)**:
  - About / Tentang
  - Services / Layanan
  - Why Me / Keunggulan
  - Portfolio / Portofolio
- **CTA Buttons**: "Contact / Kontak" + "Contact Me / Hubungi Saya"
- **Language Switcher**: ID / EN (buttons with ID/EN text)
- **Theme Toggle**: Sun/Moon icon
- **Contact Button**: "Contact" / "Contact Me" (active when scrolled to #contact)
- **Mobile Menu**: Hamburger icon → dropdown with all links + "Contact Me" button at bottom

### 2.2 Hero (`#top`)
- **Role badge**: "JUNIOR FULL-STACK DEVELOPER" (10px uppercase)
- **Headline (EN)**: "Building Modern Web Apps with **"Full-Stack & AI Workflows."**  
  **Headline (ID)**: "Membangun Aplikasi Web Modern dengan **"Full-Stack & Alur Kerja AI."**
  - Highlight word "Full-Stack & AI Workflows" uses animated underline effect
- **Bio (EN)**: "Crafting responsive web applications with clean code. Leveraging modern AI tools to speed up development and deliver functional projects."
- **Bio (ID)**: "Membangun aplikasi web responsif dengan kode yang bersih. Memanfaatkan perangkat AI modern untuk mempercepat pengembangan dan menghasilkan proyek yang fungsional."
- **Buttons**:
  - "View Projects / Lihat Proyek" (primary)
  - "Get in Touch / Hubungi Saya" (secondary)
- **Stats Grid**:
  - `6+` Projects Completed / Proyek Selesai
  - `100%` Hands-On Practice / Praktik Langsung
  - `24/7` AI-Powered Workflow / Alur Kerja Berbasis AI
  - `100%` Ready to Learn / Siap Berkembang

### 2.3 About (`#about`)
- **Badge**: "01 — About / 01 — Tentang" (10px uppercase)
- **Headline (EN)**: "Building Functional Products with Hands-On Experience and Modern AI Tools."
- **Headline (ID)**: "Membangun Produk Fungsional dengan Praktik Nyata dan Perangkat AI Modern."
- **Summary (EN)**: "I am a Junior Full-Stack Developer with a passion for building clean, functional web applications. While early in my career, I focus heavily on hands-on practice by developing real projects from scratch. I embrace modern developer tools, actively integrating AI into my workflow to accelerate problem-solving, streamline debugging, and write more efficient code. I am eager to contribute, open to feedback, and dedicated to continuously improving my software development skills."
- **Summary (ID)**: "Saya adalah seorang Junior Full-Stack Developer dengan dedikasi tinggi dalam membangun aplikasi web yang bersih dan fungsional. Saya memprioritaskan praktik langsung dengan mengembangkan proyek nyata dari nol. Saya mengintegrasikan perangkat AI modern ke dalam alur kerja untuk mempercepat pemecahan masalah, mempermudah proses debugging, dan menulis kode yang efisien. Saya selalu siap berkolaborasi, terbuka terhadap masukan, dan berkomitmen untuk terus meningkatkan keahlian software engineering saya."
- **Technical Stack** (text-2xl md:text-3xl font-bold):
  - Languages: PHP, JavaScript, HTML, CSS
  - Frameworks & Libraries: Laravel, Vue Js, React Js, Tailwind CSS, Alpine Js
  - Databases: SQLite, MySQL, PostgreSQL
- **Background sidebar**: "Background / Latar Belakang" + "Experience, learning & milestones. / Pengalaman, pembelajaran & pencapaian."
- **Experience** (2 items):
  1. `08/2026 — Present | Indonesia` — **NusaCode** — Co-Founder & Web Developer
     - EN: "Co-founded a two-person web development agency with a focus on website development. Developed the agency's own website and digital presence. Handled frontend development and technical implementation. Collaborated with a partner on technical planning and development."
     - Skills: Web Development, Frontend Development, Vue.js, React, Tailwind CSS
  2. `06/2024 — 08/2024 | Serang, Banten` — **Kejaksaan Negeri Serang** — Data Support & Web Development Intern
     - EN: "Collaborated within an engineering team to develop and refine UI components for internal web systems using HTML, CSS, Bootstrap, and JavaScript. Digitized physical court and suspect case records into secure digital databases and structured Excel spreadsheets. Maintained high data accuracy during high-volume manual record processing and administrative archive management."
     - Skills: HTML, CSS, Bootstrap, JavaScript, Database Management, Data Processing
- **Education**: `2022 — 2025` — Software Engineering Major / Rekayasa Perangkat Lunak (RPL) — SMKS BABUNNAJAH MENES
- **Achievements** (3, Google Drive links):
  1. `2025` — Certified Competency — Software Engineering (predikat "Highly Competent", Aplikasi Perhitungan Diskon)
  2. `2025` — E-Commerce System with Telegram API Integration (demo live ke Dinas Pendidikan Daerah)
  3. `2025` — Responsive Web Developer (300+ jam, sertifikasi global front-end)
- **Certifications** (2):
  - Software Engineering Competency Certificate — UKK, SMKS BABUNNAJAH MENES, 2025
  - Responsive Web Design Certification, freeCodeCamp, 2025

### 2.4 Ticker Banner
- **Animation**: Marquee 30s linear infinite, teks `text-xl md:text-2xl font-black italic uppercase tracking-tighter`, pause on hover + blur.
- **Items (EN)**: Frontend Web Development · Responsive Web Design · Product Implementation · UI/UX Execution · Web Performance Optimization · Interactive Interfaces · Clean Code Practice · Hands-on Project Development
- **Items (ID)**: Pengembangan Web Frontend · Desain Web Responsif · Implementasi Produk · Eksekusi UI/UX · Optimasi Performa Web · Antarmuka Interaktif · Praktik Clean Code · Pengembangan Proyek Nyata

### 2.5 Services (`#services`, badge "02 — Services / Layanan")
- **Title**: "What I do. / Layanan & Keahlian."
- **Subtitle (EN)**: "Crafting digital products with a focus on usability, thoughtful interaction, and technical excellence."
- **Subtitle (ID)**: "Membangun produk digital dengan fokus pada kemudahan penggunaan, interaksi intuitif, dan kualitas teknis yang solid."
- **Items** (4):
  1. **Frontend Development / Pengembangan Frontend** — "Building responsive and interactive interfaces with a focus on clean design, usability, and a smooth experience across different screen sizes." Tags: React, Vue, JavaScript, Tailwind CSS
  2. **Backend Development / Pengembangan Backend** — "Developing reliable web application logic, APIs, authentication, and data management using structured backend technologies." Tags: PHP, Laravel, Blade, REST API
  3. **Database Management / Manajemen Basis Data** — "Designing and managing structured databases to support web applications, data relationships, and efficient information management." Tags: MySQL, SQLite, PostgreSQL, Database Design, CRUD
  4. **Full-Stack Development / Pengembangan Full-Stack** — "Connecting frontend interfaces, backend logic, and databases into complete web applications designed around real-world requirements." Tags: React, Laravel, MySQL

### 2.6 Why Hire Me (`#why-me`, sticky horizontal scroll)
- **Badge**: "03 — Why Me / 03 — Keunggulan" (10px uppercase)
- **Title**: "Why Work With Me? / Mengapa Bekerja Bersama Saya?" (`font-semibold leading-[0.92] tracking-[-0.055em]`)
- **Subtitle (EN)**: "A few things that define how I approach work, solve problems, and build digital products."
- **Points** (4 cards, 150px watermark nomor):
  1. **Design & Code / Desain & Kode** — "I can work across both the visual and technical side of a project, helping turn ideas and designs into functional interfaces."
  2. **Clean & Responsive / Bersih & Responsif** — "I build interfaces that stay clean and usable across different screen sizes, with attention to layout, spacing, and interaction."
  3. **Practical Solutions / Solusi Praktis** — "I focus on solving the actual needs of a project rather than adding unnecessary complexity to the implementation."
  4. **Always Improving / Terus Berkembang** — "I'm continuously learning new tools and improving my approach through real projects, experimentation, and hands-on development."
- **Closing card**: badge "04 — What's next / 04 — Langkah Selanjutnya", title "And this is only the beginning. / Dan ini baru permulaan."

### 2.7 Portfolio (`#portfolio`, badge "04 — Portfolio / 04 — Portofolio")
- **Title**: "Selected work. / Karya Pilihan."
- **Filters**: All/Semua, Web, Frontend, Backend
- **Projects** (14, bento grid rounded-3xl, hover lift + grayscale image reveal):
  1. **Super POS** (Web, featured) — "Modern, high-performance Point of Sale (POS) and Inventory Management system with multi-role auth, real-time stock tracking, and sales analytics." Tags: React, Tailwind CSS, Vite, LocalStorage, POS & Kasir, Analytics. Live: demo-pos-swart.vercel.app
  2. **HiPlaty** (Web, featured) — "Interactive Learning Management System combining React, role-based experiences, and a hybrid Google Sheets architecture." Tags: React 19, Tailwind CSS, Vite, PostgreSQL. Live: hi-platy.vercel.app
  3. **Nusa Code** (Web, featured) — "Digital service platform built for local businesses, focused on clear service information and easy consultation access." Tags: Vue.js, Tailwind CSS. Live: nusa-code.vercel.app
  4. **Aetheria** (Web, featured) — "Modern company profile and sustainable commercial facility care platform with clean architecture and responsive design." Tags: Vue.js, Tailwind CSS, Vite. Live: aetheria-profile.vercel.app
  4. **E-Procurement API** (Backend) — "Laravel REST API for vendor management, product catalogs, authentication, and relational data." Tags: Laravel, PHP, MySQL, Sanctum
  5. **Sistem Absensi Sekolah** (Web) — "Web application for student attendance, reporting, and role-based school management." Tags: Laravel, PHP, Blade, Alpine.js, Tailwind CSS
  4. **Aroma Kopi** (Frontend) — "Responsive coffee shop website with an interactive menu and simple browsing experience." Tags: HTML, JavaScript, CSS, Tailwind CSS
  5. **Blog Post Laravel** (Web) — "Dynamic blog platform with post management, categories, user authentication, and comments." Tags: Laravel 11, PHP, Blade, Alpine.js, Tailwind CSS
  6. **Todo List Laravel** (Web) — "Simple task management app built around CRUD operations with a dynamic Laravel and Blade interface." Tags: Laravel, PHP, Blade, JavaScript
  10. **Cliper Tools** (Web, featured) — "Local AI Video Clipper to turn long YouTube videos into short vertical clips for TikTok/Reels." Tags: FastAPI, React, Whisper, FFmpeg, Gemini AI. Live: N/A (local tool), GitHub: https://github.com/Syechan112/cliper-tools
  11. **Gearflow** (Web, featured) — "Rental website for heavy equipment and tools with a clean catalog and booking flow." Tags: React, Vite, Tailwind CSS. Live: https://gearflow-rental-website.vercel.app/catalog, GitHub: https://github.com/Syechan112/gearflow-rental-website
  12. **Habitat Property** (Web, featured) — "Modern real estate platform with advanced filtering and property management interface." Tags: React, TypeScript, Vite, Tailwind CSS. Live: https://habitat-property-eosin.vercel.app/, GitHub: https://github.com/Syechan112/habitat-property
  13. **SMK Babunnajah** (Web, featured) — "Official school website prototype with GSAP animations and editorial design." Tags: React 19, Vite, Tailwind CSS, GSAP. Live: https://smk-babunnajah-website.vercel.app/, GitHub: https://github.com/Syechan112/smk-babunnajah-website
  14. **Aurel Coffee** (Web, featured) — "Artisanal roastery website with interactive flavor discovery and sensory profile visualization." Tags: React, TypeScript, Vite, Tailwind CSS. Live: https://aurel-coffe.vercel.app/, GitHub: https://github.com/Syechan112/aurel-coffe