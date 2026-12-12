<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";
import GithubContributions from "./components/GithubContributions.vue";
import TechStack from "./components/TechStack.vue";
import ProjectGallery from "./components/ProjectGallery.vue";
import PortfolioAbout from "./components/PortfolioAbout.vue";
import WorkProcess from "./components/WorkProcess.vue";
import ContactMarquee from "./components/ContactMarquee.vue";
import PortfolioHero from "./components/PortfolioHero.vue";
import { usePortfolioMotion } from "./composables/usePortfolioMotion";

type Language = "en" | "id";
type Theme = "dark" | "light";

const dr67coffeFilm = {
  src: "/project/dr67coffe.mp4",
  poster: "/project/dr67coffe.webp",
  captions: "/project/dr67coffe-id.vtt",
  duration: "1:07",
} as const;

const khayPromoFilm = {
  src: "/project/khay-promo.mp4",
  poster: "/project/khay-promo-cover.webp",
  captions: "/project/khay-promo-id.vtt",
  duration: "0:47",
} as const;

const tezaInvitation = {
  id: "teza-caca",
  domain: "Web Development",
  stack: ["Vue 3", "GSAP", "Tailwind CSS", "Supabase"],
  image: "/project/teza-caca.webp",
  imageWidth: 720,
  imageHeight: 1213,
  demo: "https://udangantezacaca.vercel.app/",
  source: "https://github.com/rakannaufal/udangan_ts",
} as const;

const copy = {
  en: {
    meta: {
      title: "M Rakan Naufal | Fullstack Developer, Motion Designer & Prompt Engineer",
      description:
        "Portfolio of M Rakan Naufal, Fullstack Developer, Motion Designer, and Prompt Engineer.",
    },
    nav: {
      about: "About",
      contributions: "Contributions",
      stack: "Stack",
      projects: "Selected projects",
      contact: "Contact",
      menu: "Menu",
      close: "Close menu",
    },
    controls: {
      languageToId: "Change language to Indonesian",
      languageToEn: "Change language to English",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      light: "Light",
      dark: "Dark",
    },
    hero: {
      headline: ["Building digital products,", "designing in motion."],
      summary:
        "I work across fullstack development, motion design, and prompt engineering.",
      contact: "Contact Me",
    },
    about: {
      title: "Fullstack development and motion design.",
      lead: "I am a Fullstack Developer, Motion Designer, and Prompt Engineer. I build digital products and design motion pieces that make ideas easier to understand. I use generative AI where it helps the work.",
      topics: [
        {
          title: "Testing assumptions",
          body: "My approach is driven by curiosity and hypothesis-based thinking. When developing a product or feature, I question assumptions, formulate hypotheses, and validate them through experimentation, feedback, and real world results. This helps me make informed decisions and build solutions with a clear purpose.",
        },
        {
          title: "Listening to users",
          body: "I am attentive to the environment around me from user needs and team dynamics to changing business priorities. This awareness helps me identify challenges early, adapt my approach, and recognize opportunities for improvement.",
        },
        {
          title: "Leading a team",
          body: "As a Technical Leader, I guide cross-functional teams from project inception to deployment, keeping technical execution aligned with project goals. I bring structure to complex work, communicate priorities clearly, and support collaboration so that each team member understands how their contribution moves the project forward.",
        },
        {
          title: "Learning through practice",
          body: "I am committed to continuous learning and thoughtful innovation. My goal is to combine technical expertise, strategic thinking, and people-focused leadership to build scalable, well structured solutions that deliver lasting value for users and businesses.",
        },
      ],
      working: "How I work",
      cv: "Download CV",
      cvPending: "Download CV pending",
      profileAlt: "M Rakan Naufal",
    },
    contributions: {
      eyebrow: "GitHub activity",
      title: "Work that keeps moving.",
      body: "A live view of my public coding activity over the last year.",
      less: "Less",
      more: "More",
      loading: "Loading contributions",
      error: "Contributions are unavailable right now.",
      viewProfile: "View GitHub profile",
    },
    motion: {
      role: "My role",
      techniques: "Techniques",
      film: {
        play: "Play video",
        unavailable: "Video couldn’t load.",
        download: "Open MP4 directly",
      },
      projects: [{
        id: "dr67coffe",
        title: "DR67COFFE — Gayo Coffee Promo",
        mobileTitle: "DR67COFFE",
        mobileCaption: "Coffee promo film",
        domain: "Motion Design",
        demo: "",
        source: "",
        solution: "A vertical promo for DR67COFFE. The film introduces Gayo Arabica and Robusta, shows the available pack sizes, and closes with WhatsApp ordering information.",
        contribution: "Designed the motion graphics, product compositions, and animated typography.",
        stack: ["Motion Graphics", "Kinetic Typography", "Vertical Video"],
        film: dr67coffeFilm,
      }, {
        id: "khay-promo",
        title: "Khay Brownies · Product Promo",
        mobileTitle: "Khay Brownies",
        mobileCaption: "Product promo film",
        domain: "Motion Design",
        demo: "",
        source: "",
        solution: "A 47-second vertical promo for Pekanbaru-based Khay Brownies, with product photography, animated typography, and Indonesian narration.",
        contribution: "Created the vertical promo, including product compositions and animated typography.",
        stack: ["Motion Graphics", "Kinetic Typography", "Vertical Video"],
        film: khayPromoFilm,
      }],
    },
    projects: {
      title: "Selected projects.",
      body: "Selected websites, native apps, motion films, and applied AI and IoT projects.",
      labels: {
        problem: "Problem",
        solution: "Solution",
        contribution: "Contribution",
        demo: "Website",
        source: "Source Code",
        video: "iOS Walkthrough",
      },
      items: [
        {
          ...tezaInvitation,
          title: "Teza & Caca · Wedding Invitation",
          mobileTitle: "Teza & Caca",
          mobileCaption: "Wedding invitation",
          solution: "A mobile-friendly wedding invitation with an animated opening, ceremony details, venue information, and a guestbook.",
          contribution: "Built the invitation interface, opening animation, and navigation between sections.",
          imageAlt: "Teza and Caca wedding invitation with a green and gold curtain frame",
        },
        {
          id: "hauhaubetta",
          title: "Hauhaubetta — Betta Fish Breeder Website",
          mobileTitle: "Hauhaubetta",
          mobileCaption: "Betta fish gallery",
          domain: "Web Development",
          solution:
            "A website for a Pekanbaru betta breeder with an interactive halfmoon gallery, contest archives, and WhatsApp inquiries.",
          contribution:
            "Designed and built the responsive site, including the animated fish carousel, gallery, and inquiry links.",
          stack: ["Astro", "TypeScript", "GSAP"],
          image: "/project/hauhaubetta.webp",
          imageWidth: 1440,
          imageHeight: 814,
          imageAlt: "Hauhaubetta homepage featuring a blue and red Halfmoon Cobalt betta",
          demo: "https://hauhaubetta.vercel.app/",
          source: "https://github.com/rakannaufal/hauhaubetta",
        },
        {
          id: "bantuin",
          title: "Bantuin - Website Specification Platform",
          mobileTitle: "Bantuin",
          mobileCaption: "Website planning",
          domain: "Web Development",
          problem:
            "Business owners often struggle to turn a brief into a clear, structured website plan ready for development.",
          solution:
            "A web platform that builds website specifications from briefs using templates or AI, with document plans, checklists, revisions, and ZIP exports.",
          stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
          contribution: "Developed the flow from brief creation to document export, including the workspace, editor, template catalog, authentication, and generation processing.",
          image: "/project/bantuin.webp",
          imageWidth: 1440,
          imageHeight: 776,
          imageAlt: "Bantuin homepage for turning website ideas into development plans",
          demo: "https://bantuin.ai.id/",
          source: "",
        },
        {
          id: "zaustory",
          title: "Zaustory - Sports & Event Photography",
          mobileTitle: "Zaustory",
          mobileCaption: "Sports photography",
          domain: "Web Development",
          problem:
            "A sports and event photographer needed a dedicated website to showcase photo albums and help visitors get in touch.",
          solution:
            "A photography portfolio with categorized albums, a photo lightbox, experience highlights, and WhatsApp contact links.",
          stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
          contribution:
            "Built the responsive portfolio, album browsing, photo viewer, and contact flow.",
          image: "/project/zaustory.jpg",
          imageWidth: 1800,
          imageHeight: 968,
          imageAlt: "Zaustory photography website with sports photography and a photographer portrait",
          demo: "https://www.zaustory.my.id/",
          source: "https://github.com/rakannaufal/zaustory",
        },
        {
          id: "lunemira",
          title: "Lunemira - Cycle & Mood Companion",
          mobileTitle: "Lunemira",
          mobileCaption: "Cycle and mood app",
          domain: "iOS Development",
          problem:
            "Cycle records, daily feelings, and self-care information are often scattered across separate tools.",
          solution:
            "A native iPhone app with cycle tracking, mood check-ins, a personal journal, educational articles, and offline storage.",
          stack: ["SwiftUI", "SwiftData", "Supabase", "WidgetKit"],
          contribution:
            "Built the native iOS app, cycle calendar, daily check-ins, journal, learning library, widgets, and data sync.",
          screenshots: [
            {
              src: "/project/lunemira-today.jpg",
              alt: "Lunemira daily dashboard with a mood check-in and support summary",
              caption: "Today",
            },
            {
              src: "/project/lunemira-cycle.jpg",
              alt: "Lunemira cycle calendar with menstrual records and estimated cycle dates",
              caption: "Cycle",
            },
            {
              src: "/project/lunemira-learn.jpg",
              alt: "Lunemira learning library with articles about menstruation and self-care",
              caption: "Learn",
            },
          ],
          demo: "",
          source: "https://github.com/rakannaufal/Lunemira",
          sourceVisible: false,
        },
        {
          id: "danarapi",
          title: "Danarapi — Personal Finance, Web & iOS",
          mobileTitle: "Danarapi",
          mobileCaption: "Personal finance",
          domain: "Fullstack & iOS Development",
          problem:
            "Tracking spending, budgets, and savings across separate tools makes personal finances difficult to manage.",
          solution:
            "A responsive web app and native iOS app for transactions, budgets, savings goals, reports, and receipt scanning with review before saving.",
          stack: ["Vue 3", "TypeScript", "SwiftUI", "Supabase", "PostgreSQL", "Gemini"],
          contribution:
            "Built the web and native iOS interfaces, shared data contracts, Supabase ledger integration, and receipt review and split-bill flows.",
          image: "/project/danarapi-web.jpg",
          imageAlt: "Danarapi web dashboard showing account balance, income, expenses, savings goals, and budgets",
          mobileImage: "/project/danarapi-ios.jpg",
          mobileImageAlt: "Danarapi native iOS dashboard with account balance, income, expenses, savings goals, and receipt review",
          demo: "https://danarapi.vercel.app/",
          source: "https://github.com/rakannaufal/danarapi",
          sourceVisible: false,
          video: "https://www.youtube.com/shorts/6qQRip4nCNM",
        },
        {
          id: "seblakku",
          title: "SeblakKU — Custom Seblak Ordering",
          mobileTitle: "SeblakKU",
          mobileCaption: "Seblak ordering",
          domain: "Web Development",
          problem:
            "Custom seblak orders involve many choices, making it hard to preview the bowl and know the total before checkout.",
          solution:
            "A mobile-first ordering app with an interactive 3D bowl, live pricing, drinks, a multi-bowl cart, and pickup or dine-in checkout.",
          stack: ["Vue 3", "TypeScript", "Three.js", "Pinia", "Supabase", "Midtrans"],
          contribution:
            "Built the bowl builder, cart, and checkout flow, plus Supabase authentication and order data and Midtrans payment functions.",
          image: "/project/seblakku.webp",
          imageWidth: 1440,
          imageHeight: 777,
          imageAlt: "SeblakKU custom seblak builder with a 3D bowl and topping options",
          demo: "",
          source: "https://github.com/rakannaufal/seblakku",
        },
        {
          id: "mariles",
          title: "Mariles — Online Tutoring Marketplace",
          mobileTitle: "Mariles",
          mobileCaption: "Online tutoring",
          domain: "Web Development",
          problem:
            "Students struggle to find trusted private tutors, with no transparent pricing, reviews, or standardized payments.",
          solution:
            "A multi-role marketplace for students, teachers, owners, and admins with verified tutors, transparent reviews, Midtrans payments, and analytics dashboards.",
          stack: ["Vue 3", "Vite", "Pinia", "Supabase", "Midtrans"],
          contribution:
            "Built the frontend architecture: multi-role routing, Pinia stores, Supabase integration, and the payment and analytics dashboards.",
          image: "/project/mariles-home.webp",
          imageWidth: 1440,
          imageHeight: 780,
          imageAlt: "Mariles online tutoring marketplace interface",
          demo: "",
          source: "",
        },
        {
          id: "jemuran",
          title: "Jemuran Otomatis — Smart Clothesline",
          mobileTitle: "Jemuran Otomatis",
          mobileCaption: "Smart clothesline",
          domain: "Internet of Things",
          problem:
            "Clothes left hanging get soaked in the rain, and retracting them by hand is easy to forget.",
          solution:
            "An ESP32-driven clothesline that reacts to rain and light with a real-time web dashboard over WebSocket.",
          stack: ["ESP32", "Embedded C", "WebSocket", "Vue 3", "Node.js"],
          contribution:
            "Wrote the ESP32 firmware with power-saving modes and the WebSocket protocol that drives the live dashboard.",
          image: "/project/iot.png",
          imageWidth: 1600,
          imageHeight: 866,
          imageAlt: "Jemuran Otomatis smart clothesline dashboard",
          demo: "",
          source: "",
        },
        {
          id: "khay",
          title: "Khay Brownies — Brand & Catalog Site",
          mobileTitle: "Khay Brownies",
          mobileCaption: "Product catalog",
          domain: "Web Development",
          problem:
            "A home brownies business needed a digital presence to showcase its products and story.",
          solution:
            "A product-focused brand site with a catalog, brand story, gallery, and customer reviews.",
          stack: ["Vue 3", "Vue Router", "Vite"],
          contribution:
            "Designed the interface and built the component structure, routing, and content.",
          image: "/project/khay.jpg",
          imageWidth: 1600,
          imageHeight: 869,
          imageAlt: "Khay Brownies product website",
          demo: "https://www.khaybrownies.my.id/",
          source: "https://github.com/rakannaufal/khay_brownies",
        },
        {
          id: "undangan",
          title: "Indonesian Invitation Extraction",
          mobileTitle: "Invitation Extraction",
          mobileCaption: "Document extraction",
          domain: "Artificial Intelligence",
          problem:
            "Official invitation letters were filed by hand, and varied layouts plus low-quality scans made the process slow and error-prone.",
          solution:
            "An end-to-end pipeline combining PaddleOCR, a fine-tuned IndoBERT-CRF model, and spatial keyword proximity in an adaptive ensemble that reaches 95.03% Macro F1.",
          stack: ["Python", "PyTorch", "PaddleOCR", "IndoBERT", "Flask"],
          contribution:
            "Led the NLP research and pipeline: IndoBERT-CRF training, the weighted ensemble, and the real-time Vue 3 dashboard.",
          image: "/project/arsip.png",
          imageWidth: 1600,
          imageHeight: 865,
          imageAlt: "Indonesian invitation document extraction dashboard",
          demo: "",
          source: "",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Bring the hard problem.",
      body: "Whether it starts in a product flow or an AI workflow, a good conversation is where the useful work starts.",
      action: "Start a Conversation",
      email: "Email",
      github: "GitHub",
      linkedin: "LinkedIn",
      githubPending: "GitHub pending",
      linkedinPending: "LinkedIn pending",
    },
  },
  id: {
    meta: {
      title: "M Rakan Naufal | Fullstack Developer, Motion Designer & Prompt Engineer",
      description:
        "Portofolio M Rakan Naufal, Fullstack Developer, Motion Designer, dan Prompt Engineer.",
    },
    nav: {
      about: "Tentang",
      contributions: "Kontribusi",
      stack: "Teknologi",
      projects: "Proyek pilihan",
      contact: "Kontak",
      menu: "Menu",
      close: "Tutup menu",
    },
    controls: {
      languageToId: "Ubah bahasa ke Indonesia",
      languageToEn: "Ubah bahasa ke Inggris",
      themeToLight: "Ganti ke mode terang",
      themeToDark: "Ganti ke mode gelap",
      light: "Terang",
      dark: "Gelap",
    },
    hero: {
      headline: ["Membangun produk digital,", "merancang visual bergerak."],
      summary:
        "Saya berkarya di bidang fullstack development, motion design, dan prompt engineering.",
      contact: "Hubungi Saya",
    },
    about: {
      title: "Pengembangan fullstack dan desain gerak.",
      lead: "Saya adalah Fullstack Developer, Motion Designer, dan Prompt Engineer. Saya membangun produk digital dan merancang visual bergerak untuk menyampaikan ide dengan jelas. Saya memanfaatkan AI generatif jika membantu prosesnya.",
      topics: [
        {
          title: "Menguji asumsi",
          body: "Pendekatan saya didorong oleh rasa ingin tahu dan pemikiran berbasis hipotesis. Saat mengembangkan produk atau fitur, saya mempertanyakan asumsi, merumuskan hipotesis, dan memvalidasinya melalui eksperimen, umpan balik, serta hasil di dunia nyata. Hal ini membantu saya mengambil keputusan yang tepat dan membangun solusi dengan tujuan yang jelas.",
        },
        {
          title: "Mendengarkan pengguna",
          body: "Saya peka terhadap lingkungan di sekitar saya, mulai dari kebutuhan pengguna dan dinamika tim hingga perubahan prioritas bisnis. Kepekaan ini membantu saya mengenali tantangan sejak dini, menyesuaikan pendekatan, dan menemukan peluang perbaikan.",
        },
        {
          title: "Memimpin tim",
          body: "Sebagai Technical Leader, saya memandu tim lintas fungsi dari awal proyek hingga deployment, menjaga pelaksanaan teknis tetap selaras dengan tujuan proyek. Saya memberi struktur pada pekerjaan yang kompleks, mengomunikasikan prioritas dengan jelas, dan mendukung kolaborasi agar setiap anggota tim memahami bagaimana kontribusinya mendorong kemajuan proyek.",
        },
        {
          title: "Belajar lewat praktik",
          body: "Saya berkomitmen pada pembelajaran berkelanjutan dan inovasi yang matang. Tujuan saya adalah menggabungkan keahlian teknis, pemikiran strategis, dan kepemimpinan yang berfokus pada manusia untuk membangun solusi yang scalable dan terstruktur dengan baik, serta memberikan nilai jangka panjang bagi pengguna dan bisnis.",
        },
      ],
      working: "Cara kerja",
      cv: "Unduh CV",
      cvPending: "Unduh CV belum tersedia",
      profileAlt: "M Rakan Naufal",
    },
    contributions: {
      eyebrow: "Aktivitas GitHub",
      title: "Karya yang terus bergerak.",
      body: "Ringkasan live aktivitas coding publik saya selama satu tahun terakhir.",
      less: "Sedikit",
      more: "Banyak",
      loading: "Memuat kontribusi",
      error: "Kontribusi belum tersedia saat ini.",
      viewProfile: "Lihat profil GitHub",
    },
    motion: {
      role: "Peran saya",
      techniques: "Teknik",
      film: {
        play: "Putar video",
        unavailable: "Video tidak dapat dimuat.",
        download: "Buka MP4 langsung",
      },
      projects: [{
        id: "dr67coffe",
        title: "DR67COFFE — Promo Kopi Gayo",
        mobileTitle: "DR67COFFE",
        mobileCaption: "Film promo kopi",
        domain: "Motion Design",
        demo: "",
        source: "",
        solution: "Video promo vertikal untuk DR67COFFE. Video ini memperkenalkan Arabika dan Robusta Gayo, menampilkan pilihan ukuran kemasan, lalu menutup dengan informasi pemesanan via WhatsApp.",
        contribution: "Merancang motion graphics, komposisi produk, dan animasi tipografi.",
        stack: ["Motion Graphics", "Tipografi Bergerak", "Video Vertikal"],
        film: dr67coffeFilm,
      }, {
        id: "khay-promo",
        title: "Khay Brownies · Video Promosi",
        mobileTitle: "Khay Brownies",
        mobileCaption: "Film promosi produk",
        domain: "Motion Design",
        demo: "",
        source: "",
        solution: "Video promo vertikal 47 detik untuk Khay Brownies dari Pekanbaru, dengan foto produk, tipografi bergerak, dan narasi bahasa Indonesia.",
        contribution: "Membuat video promo vertikal, termasuk komposisi produk dan animasi tipografi.",
        stack: ["Motion Graphics", "Tipografi Bergerak", "Video Vertikal"],
        film: khayPromoFilm,
      }],
    },
    projects: {
      title: "Proyek yang saya kerjakan.",
      body: "Pilihan proyek website, aplikasi native, film motion design, serta proyek AI dan IoT terapan.",
      labels: {
        problem: "Masalah",
        solution: "Solusi",
        contribution: "Kontribusi",
        demo: "Website",
        source: "Kode Sumber",
        video: "Video Demo iOS",
      },
      items: [
        {
          ...tezaInvitation,
          title: "Teza & Caca · Undangan Pernikahan",
          mobileTitle: "Teza & Caca",
          mobileCaption: "Undangan pernikahan",
          solution: "Undangan pernikahan ramah seluler dengan animasi pembuka, detail acara, lokasi, dan kolom ucapan.",
          contribution: "Membangun antarmuka undangan, animasi pembuka, dan navigasi antarbagian.",
          imageAlt: "Undangan pernikahan Teza dan Caca dengan bingkai tirai hijau dan emas",
        },
        {
          id: "hauhaubetta",
          title: "Hauhaubetta — Situs Breeder Ikan Cupang",
          mobileTitle: "Hauhaubetta",
          mobileCaption: "Galeri ikan cupang",
          domain: "Web Development",
          solution:
            "Situs breeder cupang dari Pekanbaru dengan galeri halfmoon interaktif, arsip kontes, dan tautan untuk bertanya lewat WhatsApp.",
          contribution:
            "Merancang dan membangun situs responsif, termasuk karosel cupang beranimasi, galeri, serta tautan kontak.",
          stack: ["Astro", "TypeScript", "GSAP"],
          image: "/project/hauhaubetta.webp",
          imageWidth: 1440,
          imageHeight: 814,
          imageAlt: "Halaman utama Hauhaubetta menampilkan cupang Halfmoon Cobalt biru dan merah",
          demo: "https://hauhaubetta.vercel.app/",
          source: "https://github.com/rakannaufal/hauhaubetta",
        },
        {
          id: "bantuin",
          title: "Bantuin - Platform Penyusun Spesifikasi Website",
          mobileTitle: "Bantuin",
          mobileCaption: "Perencanaan website",
          domain: "Web Development",
          problem:
            "Pemilik ide bisnis sering kesulitan mengubah brief menjadi rencana website yang jelas, terstruktur, dan siap dikerjakan.",
          solution:
            "Platform web yang membantu menyusun spesifikasi website dari brief melalui template atau AI, lengkap dengan rencana dokumen, checklist, revisi, dan ekspor ZIP.",
          stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
          contribution: "Mengembangkan alur dari penyusunan brief hingga ekspor dokumen, termasuk workspace, editor, katalog template, autentikasi, dan pemrosesan generasi.",
          image: "/project/bantuin.webp",
          imageWidth: 1440,
          imageHeight: 776,
          imageAlt: "Halaman utama Bantuin untuk mengubah ide website menjadi rencana pengembangan",
          demo: "https://bantuin.ai.id/",
          source: "",
        },
        {
          id: "zaustory",
          title: "Zaustory - Fotografi Olahraga & Event",
          mobileTitle: "Zaustory",
          mobileCaption: "Fotografi olahraga",
          domain: "Web Development",
          problem:
            "Fotografer olahraga dan event membutuhkan situs khusus untuk menampilkan album foto dan memudahkan pengunjung menghubunginya.",
          solution:
            "Portofolio fotografi dengan kategori album, lightbox foto, sorotan pengalaman, dan tautan kontak WhatsApp.",
          stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
          contribution:
            "Membangun portofolio responsif, penelusuran album, penampil foto, dan alur kontak.",
          image: "/project/zaustory.jpg",
          imageWidth: 1800,
          imageHeight: 968,
          imageAlt: "Situs fotografi Zaustory dengan foto olahraga dan potret fotografer",
          demo: "https://www.zaustory.my.id/",
          source: "https://github.com/rakannaufal/zaustory",
        },
        {
          id: "lunemira",
          title: "Lunemira - Pendamping Siklus & Mood",
          mobileTitle: "Lunemira",
          mobileCaption: "Aplikasi siklus dan mood",
          domain: "iOS Development",
          problem:
            "Catatan siklus, perasaan sehari-hari, dan informasi perawatan diri sering tersebar di berbagai tempat.",
          solution:
            "Aplikasi iPhone native untuk pencatatan siklus, check-in mood, jurnal pribadi, bacaan edukasi, dan penyimpanan offline.",
          stack: ["SwiftUI", "SwiftData", "Supabase", "WidgetKit"],
          contribution:
            "Membangun aplikasi iOS native, kalender siklus, check-in harian, jurnal, pustaka edukasi, widget, dan sinkronisasi data.",
          screenshots: [
            {
              src: "/project/lunemira-today.jpg",
              alt: "Beranda harian Lunemira dengan check-in mood dan ringkasan dukungan",
              caption: "Hari ini",
            },
            {
              src: "/project/lunemira-cycle.jpg",
              alt: "Kalender siklus Lunemira dengan catatan menstruasi dan perkiraan tanggal siklus",
              caption: "Siklus",
            },
            {
              src: "/project/lunemira-learn.jpg",
              alt: "Pustaka Belajar Lunemira dengan bacaan tentang menstruasi dan perawatan diri",
              caption: "Belajar",
            },
          ],
          demo: "",
          source: "https://github.com/rakannaufal/Lunemira",
          sourceVisible: false,
        },
        {
          id: "danarapi",
          title: "Danarapi — Keuangan Pribadi, Web & iOS",
          mobileTitle: "Danarapi",
          mobileCaption: "Keuangan pribadi",
          domain: "Fullstack & iOS Development",
          problem:
            "Pencatatan pengeluaran, anggaran, dan tabungan di berbagai tempat membuat keuangan pribadi sulit dipantau.",
          solution:
            "Aplikasi web responsif dan iOS native untuk transaksi, anggaran, target tabungan, laporan, serta scan struk dengan tinjauan sebelum disimpan.",
          stack: ["Vue 3", "TypeScript", "SwiftUI", "Supabase", "PostgreSQL", "Gemini"],
          contribution:
            "Membangun antarmuka web dan iOS native, kontrak data bersama, integrasi ledger Supabase, serta alur tinjauan struk dan split bill.",
          image: "/project/danarapi-web.jpg",
          imageAlt: "Dashboard web Danarapi dengan saldo akun, pemasukan, pengeluaran, target tabungan, dan anggaran",
          mobileImage: "/project/danarapi-ios.jpg",
          mobileImageAlt: "Dashboard iOS native Danarapi dengan saldo akun, pemasukan, pengeluaran, target tabungan, dan tinjauan struk",
          demo: "https://danarapi.vercel.app/",
          source: "https://github.com/rakannaufal/danarapi",
          sourceVisible: false,
          video: "https://www.youtube.com/shorts/6qQRip4nCNM",
        },
        {
          id: "seblakku",
          title: "SeblakKU — Racik Seblak Sesukamu",
          mobileTitle: "SeblakKU",
          mobileCaption: "Pemesanan seblak",
          domain: "Web Development",
          problem:
            "Pesanan seblak racikan memiliki banyak pilihan sehingga sulit membayangkan hasilnya dan mengetahui total harga sebelum checkout.",
          solution:
            "Aplikasi pemesanan mobile-first dengan mangkok 3D interaktif, harga langsung, minuman, keranjang multi-mangkok, serta checkout ambil sendiri atau makan di tempat.",
          stack: ["Vue 3", "TypeScript", "Three.js", "Pinia", "Supabase", "Midtrans"],
          contribution:
            "Membangun peracik seblak, keranjang, dan alur checkout, serta autentikasi dan data pesanan Supabase dan fungsi pembayaran Midtrans.",
          image: "/project/seblakku.webp",
          imageWidth: 1440,
          imageHeight: 777,
          imageAlt: "Peracik SeblakKU dengan mangkok 3D dan pilihan topping",
          demo: "",
          source: "https://github.com/rakannaufal/seblakku",
        },
        {
          id: "mariles",
          title: "Mariles — Marketplace Les Online",
          mobileTitle: "Mariles",
          mobileCaption: "Les online",
          domain: "Web Development",
          problem:
            "Siswa sulit menemukan guru les terpercaya, tanpa harga dan ulasan yang transparan serta pembayaran yang terstandar.",
          solution:
            "Marketplace multi-peran untuk siswa, guru, pemilik, dan admin dengan guru terverifikasi, ulasan transparan, pembayaran Midtrans, dan dashboard analitik.",
          stack: ["Vue 3", "Vite", "Pinia", "Supabase", "Midtrans"],
          contribution:
            "Membangun arsitektur frontend: routing multi-peran, store Pinia, integrasi Supabase, serta dashboard pembayaran dan analitik.",
          image: "/project/mariles-home.webp",
          imageWidth: 1440,
          imageHeight: 780,
          imageAlt: "Antarmuka marketplace les online Mariles",
          demo: "",
          source: "",
        },
        {
          id: "jemuran",
          title: "Jemuran Otomatis — Jemuran Pintar",
          mobileTitle: "Jemuran Otomatis",
          mobileCaption: "Jemuran pintar",
          domain: "Internet of Things",
          problem:
            "Jemuran yang dibiarkan di luar menjadi basah saat hujan, dan mengangkatnya secara manual mudah terlewat.",
          solution:
            "Jemuran berbasis ESP32 yang merespons hujan dan cahaya dengan dashboard web real-time melalui WebSocket.",
          stack: ["ESP32", "Embedded C", "WebSocket", "Vue 3", "Node.js"],
          contribution:
            "Menulis firmware ESP32 dengan mode hemat daya serta protokol WebSocket yang menjalankan dashboard langsung.",
          image: "/project/iot.png",
          imageWidth: 1600,
          imageHeight: 866,
          imageAlt: "Dashboard jemuran otomatis berbasis ESP32",
          demo: "",
          source: "",
        },
        {
          id: "khay",
          title: "Khay Brownies — Situs Brand & Katalog",
          mobileTitle: "Khay Brownies",
          mobileCaption: "Katalog produk",
          domain: "Web Development",
          problem:
            "Usaha brownies rumahan membutuhkan kehadiran digital untuk menampilkan produk dan ceritanya.",
          solution:
            "Situs brand berfokus produk dengan katalog, cerita brand, galeri, dan ulasan pelanggan.",
          stack: ["Vue 3", "Vue Router", "Vite"],
          contribution:
            "Merancang antarmuka dan membangun struktur komponen, routing, serta konten.",
          image: "/project/khay.jpg",
          imageWidth: 1600,
          imageHeight: 869,
          imageAlt: "Situs produk Khay Brownies",
          demo: "https://www.khaybrownies.my.id/",
          source: "https://github.com/rakannaufal/khay_brownies",
        },
        {
          id: "undangan",
          title: "Ekstraksi Surat Undangan Indonesia",
          mobileTitle: "Ekstraksi Undangan",
          mobileCaption: "Ekstraksi dokumen",
          domain: "Artificial Intelligence",
          problem:
            "Surat undangan dinas diarsipkan secara manual; tata letak beragam dan hasil pindai berkualitas rendah membuatnya lambat dan rawan salah.",
          solution:
            "Pipeline end-to-end yang menggabungkan PaddleOCR, model IndoBERT-CRF hasil fine-tuning, dan kedekatan kata kunci spasial dalam ensemble adaptif hingga Macro F1 95,03%.",
          stack: ["Python", "PyTorch", "PaddleOCR", "IndoBERT", "Flask"],
          contribution:
            "Memimpin riset dan pipeline NLP: pelatihan IndoBERT-CRF, ensemble berbobot, serta dashboard Vue 3 real-time.",
          image: "/project/arsip.png",
          imageWidth: 1600,
          imageHeight: 865,
          imageAlt: "Dashboard ekstraksi dokumen surat undangan Indonesia",
          demo: "",
          source: "",
        },
      ],
    },
    contact: {
      eyebrow: "Kontak",
      title: "Bawa masalah yang sulit.",
      body: "Baik dimulai dari alur produk atau workflow AI, percakapan yang baik adalah awal dari karya yang berguna.",
      action: "Mulai Percakapan",
      email: "Email",
      github: "GitHub",
      linkedin: "LinkedIn",
      githubPending: "GitHub belum tersedia",
      linkedinPending: "LinkedIn belum tersedia",
    },
  },
} as const;

const portfolio = ref<HTMLElement | null>(null);
usePortfolioMotion(portfolio);
const theme = ref<Theme>("light");
const language = ref<Language>("en");
const t = computed(() => copy[language.value]);
const sortedProjects = computed(() => {
  const priority = (project: { id: string; demo: string }) => {
    if (project.id === "khay") return 0;
    if (project.id === "zaustory") return 1;
    return project.demo ? 2 : 3;
  };

  return [...t.value.projects.items, ...t.value.motion.projects].sort((a, b) => priority(a) - priority(b));
});
const isMobileMenuOpen = ref(false);

const contact = {
  location: "Pekanbaru, Indonesia",
  email: "rakandevs@gmail.com",
  github: "https://github.com/rakannaufal",
  linkedin: "https://www.linkedin.com/in/m-rakan-naufal-b98463286/",
  cv: "/CV_M_Rakan_Naufal.pdf",
};

const experiences: Array<never> = [];
const currentYear = new Date().getFullYear();
const hasCv = computed(() => !isPlaceholder(contact.cv));
const conversationHref = computed(() =>
  isPlaceholder(contact.email) ? "#contact-details" : `mailto:${contact.email}`,
);

const socialLinks = computed(() => [
  {
    label: t.value.contact.github,
    value: contact.github,
    href: contact.github,
  },
  {
    label: t.value.contact.linkedin,
    value: contact.linkedin,
    href: contact.linkedin,
  },
]);

function isPlaceholder(value: string) {
  return value.startsWith("[") && value.endsWith("]");
}

function applyTheme(nextTheme: Theme) {
  document.documentElement.dataset.theme = nextTheme;
  const themeColor = nextTheme === "dark" ? "#111111" : "#ffffff";
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", themeColor);
}

function applyLanguage(nextLanguage: Language) {
  document.documentElement.lang = nextLanguage;
  document.title = copy[nextLanguage].meta.title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", copy[nextLanguage].meta.description);
}

function toggleTheme() {
  theme.value = theme.value === "dark" ? "light" : "dark";
}

function toggleLanguage() {
  language.value = language.value === "en" ? "id" : "en";
}

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false;
}

watch(isMobileMenuOpen, (isOpen) => {
  if (isOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }
});

onMounted(() => {
  const savedTheme = window.localStorage.getItem("rakan-theme");
  const savedLanguage = window.localStorage.getItem("rakan-language");

  if (savedTheme === "light" || savedTheme === "dark") theme.value = savedTheme;
  if (savedLanguage === "en" || savedLanguage === "id")
    language.value = savedLanguage;

  applyTheme(theme.value);
  applyLanguage(language.value);
});

watch(theme, (nextTheme) => {
  applyTheme(nextTheme);
  window.localStorage.setItem("rakan-theme", nextTheme);
});

watch(language, (nextLanguage) => {
  applyLanguage(nextLanguage);
  window.localStorage.setItem("rakan-language", nextLanguage);
});
</script>

<template>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <div class="scroll-progress" aria-hidden="true"></div>

  <!-- Site Header with Navigation -->
  <header class="site-header">
    <nav class="site-nav" aria-label="Main navigation">
      <!-- Logo / Name -->
      <a href="#top" class="name-lockup" aria-label="M Rakan Naufal" @click="closeMobileMenu">
        <img :src="theme === 'dark' ? '/logo-dark.svg?v=5' : '/logo.svg?v=5'" alt="" width="38" height="38" />
      </a>

      <!-- Desktop Navigation Links -->
      <div class="nav-links" :class="{ 'is-open': isMobileMenuOpen }">
        <a href="#about" @click="closeMobileMenu">{{ t.nav.about }}</a>
        <a href="#contributions" @click="closeMobileMenu">{{
          t.nav.contributions
        }}</a>
        <a href="#stack" @click="closeMobileMenu">{{ t.nav.stack }}</a>
        <a href="#projects" @click="closeMobileMenu">{{ t.nav.projects }}</a>
        <a href="#contact" @click="closeMobileMenu">{{ t.nav.contact }}</a>

        <!-- Close Button (Mobile Only) -->
        <button
          class="nav-close-btn"
          @click="closeMobileMenu"
          :aria-label="t.nav.close"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 5L5 15M5 5L15 15"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>

      <!-- Controls: Theme + Language + Mobile Menu Toggle -->
      <div class="nav-controls">
        <!-- Theme Toggle -->
        <button
          class="control-btn theme-toggle"
          @click="toggleTheme"
          :aria-label="
            theme === 'dark' ? t.controls.themeToLight : t.controls.themeToDark
          "
          :title="
            theme === 'dark' ? t.controls.themeToLight : t.controls.themeToDark
          "
        >
          <svg
            v-if="theme === 'dark'"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <circle
              cx="10"
              cy="10"
              r="4"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <path
              d="M10 2V3M10 17V18M18 10H17M3 10H2M15.5 4.5L14.8 5.2M5.2 14.8L4.5 15.5M15.5 15.5L14.8 14.8M5.2 5.2L4.5 4.5"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M17 10.5C16.4 13.5 13.7 16 10.5 16C6.9 16 4 13.1 4 9.5C4 6.3 6.5 3.6 9.5 3C9.2 3.6 9 4.3 9 5C9 7.8 11.2 10 14 10C14.7 10 15.4 9.8 16 9.5C16.3 9.8 16.7 10.1 17 10.5Z"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <!-- Language Toggle -->
        <button
          class="control-btn language-toggle"
          @click="toggleLanguage"
          :aria-label="
            language === 'en'
              ? t.controls.languageToId
              : t.controls.languageToEn
          "
          :title="
            language === 'en'
              ? t.controls.languageToId
              : t.controls.languageToEn
          "
        >
          <span class="language-label">{{ language.toUpperCase() }}</span>
        </button>

        <!-- Mobile Menu Toggle (Hamburger) -->
        <button
          class="mobile-menu-toggle"
          @click="toggleMobileMenu"
          :aria-label="t.nav.menu"
          :aria-expanded="isMobileMenuOpen"
        >
          <div
            class="hamburger-icon"
            :class="{ 'is-active': isMobileMenuOpen }"
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </button>
      </div>
    </nav>
  </header>

  <!-- Mobile Menu Backdrop -->
  <div
    v-if="isMobileMenuOpen"
    class="mobile-menu-backdrop"
    @click="closeMobileMenu"
    aria-hidden="true"
  ></div>

  <div ref="portfolio" class="site-shell" :data-language="language">
    <main id="main-content">
      <PortfolioHero
        :copy="t.hero"
        :portrait-alt="t.about.profileAlt"
        :cv-label="t.about.cv"
        :cv-url="hasCv ? contact.cv : undefined"
      />

      <ContactMarquee :language="language" :contact-href="conversationHref" />
      <PortfolioAbout
        :copy="t.about"
        :location="contact.location"
        :cv-url="hasCv ? contact.cv : undefined"
      />

      <WorkProcess :title="t.about.working" :topics="t.about.topics" :language="language" />

      <section id="contributions" class="contributions-section section-shell" tabindex="-1">
        <div class="section-heading contributions-heading">
          <p class="eyebrow">{{ t.contributions.eyebrow }}</p>
          <h2 id="contributions-title">{{ t.contributions.title }}</h2>
          <p>{{ t.contributions.body }}</p>
        </div>

        <div>
          <GithubContributions
            username="rakannaufal"
            :labels="t.contributions"
          />
        </div>
      </section>

      <TechStack :language="language" />

      <ProjectGallery
        :github-url="contact.github"
        :projects="sortedProjects"
        :film-labels="t.motion.film"
        :film-role="t.motion.role"
        :film-techniques="t.motion.techniques"
        :labels="t.projects.labels"
        :title="t.projects.title"
        :body="t.projects.body"
        :language="language"
      />

      <section
        v-if="experiences.length"
        id="experience"
        class="experience-section section-shell"
        aria-labelledby="experience-title"
      >
        <div class="section-heading">
          <h2 id="experience-title">Experience and achievements.</h2>
        </div>
      </section>

      <section
        id="contact"
        class="contact-section section-shell"
        aria-labelledby="contact-title"
      >
        <div class="contact-copy">
          <p class="eyebrow">{{ t.contact.eyebrow }}</p>
          <h2 id="contact-title">{{ t.contact.title }}</h2>
          <p>{{ t.contact.body }}</p>
          <a class="button button-primary" :href="conversationHref">{{
            t.contact.action
          }}</a>
        </div>

        <div id="contact-details" class="contact-details">
          <div>
            <span>{{ t.contact.email }}</span>
            <a
              v-if="!isPlaceholder(contact.email)"
              :href="`mailto:${contact.email}`"
              >Gmail</a
            >
            <p v-else>{{ contact.email }}</p>
          </div>
          <div v-for="link in socialLinks" :key="link.label">
            <span>{{ link.label }}</span>
            <a
              v-if="!isPlaceholder(link.value)"
              :href="link.href"
              target="_blank"
              rel="noreferrer"
              >{{ link.label }}</a
            >
            <p v-else>{{ link.value }}</p>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer section-shell">
      <p>M Rakan Naufal <span aria-hidden="true">/</span> {{ currentYear }}</p>
      <div>
        <a
          v-if="!isPlaceholder(contact.github)"
          :href="contact.github"
          target="_blank"
          rel="noreferrer"
          >{{ t.contact.github }}</a
        >
        <span v-else>{{ t.contact.githubPending }}</span>
        <a
          v-if="!isPlaceholder(contact.linkedin)"
          :href="contact.linkedin"
          target="_blank"
          rel="noreferrer"
          >{{ t.contact.linkedin }}</a
        >
        <span v-else>{{ t.contact.linkedinPending }}</span>
      </div>
    </footer>
  </div>
</template>
