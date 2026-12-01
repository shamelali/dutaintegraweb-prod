export type Language = "en" | "bm"

export type TranslationKey = keyof typeof translations

export const translations = {
  navServices: {
    en: "Services",
    bm: "Perkhidmatan",
  },
  navProducts: {
    en: "Products",
    bm: "Produk",
  },
  navAssessmentCta: {
    en: "Start the free assessment",
    bm: "Mulakan penilaian percuma",
  },
  navAbout: {
    en: "About",
    bm: "Tentang",
  },
  navPricing: {
    en: "Pricing",
    bm: "Harga",
  },
  navContact: {
    en: "Contact Us",
    bm: "Hubungi Kami",
  },
  navPortal: {
    en: "Client Portal",
    bm: "Portal Klien",
  },
  navQuiz: {
    en: "Free IT Audit",
    bm: "Audit IT Percuma",
  },
  navAssessment: {
    en: "Digital Assessment",
    bm: "Penilaian Digital",
  },
  navAutonomousOps: {
    en: "DutaOps",
    bm: "DutaOps",
  },
  navCaseStudies: {
    en: "Case Studies",
    bm: "Kajian Kes",
  },
  navFaq: {
    en: "FAQ",
    bm: "Soalan Lazim",
  },
  navCalculator: {
    en: "Calculator",
    bm: "Kalkulator",
  },
  idxHeroBadge: {
    en: "🇲🇾 Founder-Led · AI-First · Cyberjaya, Malaysia",
    bm: "🇲🇾 Ditubuhkan oleh Pengasas · AI-Pertama · Cyberjaya, Malaysia",
  },
  idxHeroTitle1: {
    en: "Smart Technology.",
    bm: "Teknologi Cerdas.",
  },
  idxHeroTitle2: {
    en: "A Partner Who Answers.",
    bm: "Rakan Kongsi Yang Menjawab.",
  },
  idxHeroDesc: {
    en: "We build the AI systems and manage the IT infrastructure Malaysian SMEs run on — with the founder still on every account, a real proposal within 3 working days, and no lock-in contracts.",
    bm: "Kami membina sistem AI dan mengurus infrastruktur IT yang dijalankan oleh SME Malaysia — dengan pengasas masih terlibat dalam setiap akaun, cadangan sebenar dalam 3 hari bekerja, dan tiada kontrak penguncian.",
  },
  idxHeroBtn1: {
    en: "Get a Free IT Audit",
    bm: "Dapatkan Audit IT Percuma",
  },
  idxHeroBtn2: {
    en: "Explore Services →",
    bm: "Terokai Perkhidmatan →",
  },
  idxStat1: {
    en: "Happy Clients",
    bm: "Pelanggan Berpuas Hati",
  },
  idxStat2: {
    en: "Custom Solutions",
    bm: "Penyelesaian Tersuai",
  },
  idxStat3: {
    en: "24/7 IT Support",
    bm: "Sokongan IT 24/7",
  },
  idxStat4: {
    en: "Malaysian Owned",
    bm: "Milikan Malaysia",
  },
  idxSvcEyebrow: {
    en: "What We Do",
    bm: "Apa Yang Kami Buat",
  },
  idxSvcTitle: {
    en: "Two Pillars. One Partner.",
    bm: "Dua Pilar. Satu Rakan Kongsi.",
  },
  idxSvcSub: {
    en: "We combine cutting-edge AI development with rock-solid managed IT — so you never need to juggle vendors again.",
    bm: "Kami menggabungkan pembangunan AI tercanggih dengan IT terurus yang mantap — jadi anda tidak perlu berurusan dengan banyak vendor lagi.",
  },
  idxSvc1Title: {
    en: "Intelligent Enterprise Solutions",
    bm: "Penyelesaian Enterprise Pintar",
  },
  idxSvc1Desc: {
    en: "Custom AI applications, smart chatbots, and process automation built specifically for your business workflows.",
    bm: "Aplikasi AI tersuai, chatbot pintar, dan automasi proses yang dibina khusus untuk aliran kerja perniagaan anda.",
  },
  idxSvc2Title: {
    en: "Managed Infrastructure Services",
    bm: "Perkhidmatan Infrastruktur Diurus",
  },
  idxSvc2Desc: {
    en: "End-to-end IT management — cloud infrastructure, helpdesk, network security, and hardware maintenance.",
    bm: "Pengurusan IT end-to-end — infrastruktur awan, helpdesk, keselamatan rangkaian, dan penyelenggaraan perkakasan.",
  },
  idxSvc3Title: {
    en: "Cloud Modernization",
    bm: "Modenisasi Awan",
  },
  idxSvc3Desc: {
    en: "Move your business to the cloud smoothly with planning, migration, and ongoing cloud management.",
    bm: "Pindahkan perniagaan anda ke awan dengan lancar dengan perancangan, pemindahan, dan pengurusan awan berterusan.",
  },
  idxSvc4Title: {
    en: "Cyber Resilience & Governance",
    bm: "Ketahanan Siber & Tadbir Urus",
  },
  idxSvc4Desc: {
    en: "PDPA compliance audits, cybersecurity monitoring, and data protection policies for your peace of mind.",
    bm: "Audit pematuhan PDPA, pemantauan keselamatan siber, dan dasar perlindungan data untuk ketenangan minda anda.",
  },
  idxLearnMore: {
    en: "Learn more →",
    bm: "Ketahui lebih lanjut →",
  },
  idxClientsTitle: {
    en: "Trusted by businesses across Malaysia",
    bm: "Dipercayai oleh perniagaan di seluruh Malaysia",
  },
  idxWhyEyebrow: {
    en: "Why Choose Us",
    bm: "Mengapa Pilih Kami",
  },
  idxWhyTitle: {
    en: "Built for Malaysian SMEs",
    bm: "Dibina untuk SME Malaysia",
  },
  idxWhy1Title: {
    en: "Local Expertise",
    bm: "Kepakaran Tempatan",
  },
  idxWhy1Desc: {
    en: "We understand PDPA, SST, ePerolehan, and the Malaysian SME landscape. No need to explain local context to us.",
    bm: "Kami memahami PDPA, SST, ePerolehan, dan landskap SME Malaysia. Tiada keperluan untuk menjelaskan konteks tempatan kepada kami.",
  },
  idxWhy2Title: {
    en: "AI + IT Combined",
    bm: "AI + IT Digabungkan",
  },
  idxWhy2Desc: {
    en: "One vendor for your AI aspirations and daily IT — simpler, cheaper, and better aligned.",
    bm: "Satu vendor untuk cita-cita AI dan IT harian anda — lebih mudah, lebih murah, dan lebih selaras.",
  },
  idxWhy3Title: {
    en: "Transparent Pricing",
    bm: "Harga Telus",
  },
  idxWhy3Desc: {
    en: "No hidden fees. Clear monthly retainers and project scopes designed for growing businesses.",
    bm: "Tiada yuran tersembunyi. Retainer bulanan yang jelas dan skop projek yang direka untuk perniagaan yang berkembang.",
  },
  idxWhy4Title: {
    en: "Fast Onboarding",
    bm: "Onboarding Pantas",
  },
  idxWhy4Desc: {
    en: "Free initial audit, clear proposal within 3 working days, and on-time delivery you can count on.",
    bm: "Audit awal percuma, cadangan jelas dalam 3 hari bekerja, dan penghantaran tepat masa yang boleh anda harapkan.",
  },
  idxCtaTitle: {
    en: "Ready to Modernize Your Business?",
    bm: "Bersedia Memodenkan Perniagaan Anda?",
  },
  idxCtaDesc: {
    en: "Start with a free IT audit or AI readiness assessment — no obligation, no strings attached.",
    bm: "Mulakan dengan audit IT percuma atau penilaian kesediaan AI — tiada obligasi, tiada syarat.",
  },
  idxCtaBtn1: {
    en: "Book Free Consultation",
    bm: "Buat Temujanji Percuma",
  },
  idxCtaBtn2: {
    en: "View Pricing",
    bm: "Lihat Harga",
  },
  idxStat1Label: {
    en: "Days to First Proposal",
    bm: "Hari Ke Cadangan Pertama",
  },
  idxStat2Label: {
    en: "24/7 Managed Infrastructure Support",
    bm: "Sokongan Infrastruktur Diurus 24/7",
  },
  idxStat3Label: {
    en: "Lock-In Contracts",
    bm: "Kontrak Pengikatan",
  },
  idxStat4Label: {
    en: "Malaysian-owned",
    bm: "Milikan Malaysia",
  },
  idxFooterDesc: {
    en: "Your trusted AI and IT partner in Malaysia. We help SMEs modernise, automate, and grow through smart technology.",
    bm: "Rakan kongsi AI dan IT kepercayaan anda di Malaysia. Kami membantu SME memodenkan, mengautomasi, dan berkembang melalui teknologi cerdik.",
  },
  idxFooterCompany: {
    en: "Company",
    bm: "Syarikat",
  },
  idxFooterStats: {
    en: "Live Stats",
    bm: "Statistik Langsung",
  },
  idxFooterInsights: {
    en: "Insights",
    bm: "Pandangan",
  },
  idxFooterServices: {
    en: "Services",
    bm: "Perkhidmatan",
  },
  idxFooterAiDev: {
    en: "Intelligent Enterprise Solutions",
    bm: "Penyelesaian Enterprise Pintar",
  },
  idxFooterManagedIt: {
    en: "Managed Infrastructure Services",
    bm: "Perkhidmatan Infrastruktur Diurus",
  },
  idxFooterCloudMig: {
    en: "Cloud Modernization",
    bm: "Modenisasi Awan",
  },
  idxFooterItSec: {
    en: "Cyber Resilience & Governance",
    bm: "Ketahanan Siber & Tadbir Urus",
  },
  idxFooterDutaGuard: {
    en: "DutaGuard",
    bm: "DutaGuard",
  },
  idxFooterDutaSight: {
    en: "DutaSight",
    bm: "DutaSight",
  },
  idxFooterDutaFlow: {
    en: "DutaFlow",
    bm: "DutaFlow",
  },
  idxFooterDutaTrack: {
    en: "DutaTrack",
    bm: "DutaTrack",
  },
  idxFooterDutaSense: {
    en: "DutaSense",
    bm: "DutaSense",
  },
  idxFooterCopy: {
    en: "© 2026 Duta Integra Solutions Sdn Bhd. All rights reserved. | Tamarind Suites, Cyberjaya, Selangor",
    bm: "© 2026 Duta Integra Solutions Sdn Bhd. Hak cipta terpelihara. | Tamarind Suites, Cyberjaya, Selangor",
  },
  svcHeroLabel: {
    en: "Our Services",
    bm: "Perkhidmatan Kami",
  },
  svcHeroDesc: {
    en: "From AI software to managed IT and cybersecurity, we cover the technology your business runs on — so you can focus on running it.",
    bm: "Daripada perisian AI kepada IT terurus dan keselamatan siber, kami melindungi teknologi yang menjalankan perniagaan anda — supaya anda boleh fokus menjalankannya.",
  },
  svcHeroTitle: {
    en: "Everything Your Business Needs to Thrive Digitally",
    bm: "Semua Yang Perniagaan Anda Perlukan untuk Berjaya Secara Digital",
  },
  svcCoreEyebrow: {
    en: "Core Offerings",
    bm: "Tawaran Utama",
  },
  svcCoreTitle: {
    en: "What We Deliver",
    bm: "Apa Yang Kami Sampaikan",
  },
  svc1Title: {
    en: "Intelligent Enterprise Solutions",
    bm: "Penyelesaian Enterprise Pintar",
  },
  svc1Desc: {
    en: "We design and build custom AI-powered applications that automate repetitive tasks, extract insights from your data, and create smarter customer experiences.",
    bm: "Kami mereka bentuk dan membina aplikasi AI tersuai yang mengautomasi tugas berulang, mengekstrak pandangan dari data anda, dan mencipta pengalaman pelanggan yang lebih pintar.",
  },
  svc2Title: {
    en: "Managed Infrastructure Services",
    bm: "Perkhidmatan Infrastruktur Diurus",
  },
  svc2Desc: {
    en: "We take full ownership of your IT infrastructure so you never have to worry about downtime, security breaches, or outdated systems again.",
    bm: "Kami mengambil alih sepenuhnya infrastruktur IT anda supaya anda tidak perlu risau tentang masa henti, pelanggaran keselamatan, atau sistem usang lagi.",
  },
  svc3Title: {
    en: "Cloud Modernization",
    bm: "Modenisasi Awan",
  },
  svc3Desc: {
    en: "Move your business to the cloud safely and efficiently. We handle everything from planning to post-migration support on AWS, Azure, and Google Cloud.",
    bm: "Pindahkan perniagaan anda ke awan dengan selamat dan cekap. Kami mengurus segalanya dari perancangan hingga sokongan pasca-pemindahan di AWS, Azure, dan Google Cloud.",
  },
  svc4Title: {
    en: "Cyber Resilience & Governance",
    bm: "Ketahanan Siber & Tadbir Urus",
  },
  svc4Desc: {
    en: "Protect your business from cyber threats and ensure you're fully compliant with Malaysia's Personal Data Protection Act (PDPA) 2010.",
    bm: "Lindungi perniagaan anda daripada ancaman siber dan pastikan anda mematuhi sepenuhnya Akta Perlindungan Data Peribadi Malaysia (PDPA) 2010.",
  },
  svc5Title: {
    en: "DutaSight — Business Intelligence",
    bm: "DutaSight — Kecerdasan Perniagaan",
  },
  svc5Desc: {
    en: "Finance, sales, operations and people KPIs in one live scorecard — with ranked exceptions, a daily executive brief, and approval triage against your delegation of authority.",
    bm: "KPI kewangan, jualan, operasi dan sumber manusia dalam satu kad skor langsung — dengan pengecualian berkedudukan, ringkasan eksekutif harian, dan triaj kelulusan mengikut kuasa melulus anda.",
  },
  svc1Feat1: {
    en: "Custom AI chatbots & virtual assistants",
    bm: "Chatbot AI tersuai & pembantu maya",
  },
  svc1Feat2: {
    en: "Business process automation (RPA)",
    bm: "Automasi proses perniagaan (RPA)",
  },
  svc1Feat3: {
    en: "Machine learning models & data pipelines",
    bm: "Model pembelajaran mesin & saluran data",
  },
  svc1Feat4: {
    en: "AI integration into existing systems",
    bm: "Integrasi AI ke dalam sistem sedia ada",
  },
  svc1Feat5: {
    en: "Natural language processing (NLP) tools",
    bm: "Alat pemprosesan bahasa semula jadi (NLP)",
  },
  svc1Feat6: {
    en: "AI-powered dashboards & reporting",
    bm: "Papan pemuka bertenaga AI & pelaporan",
  },
  svc2Feat1: {
    en: "24/7 remote IT helpdesk support",
    bm: "Sokongan helpdesk IT jarak jauh 24/7",
  },
  svc2Feat2: {
    en: "Network setup, monitoring & management",
    bm: "Persediaan rangkaian, pemantauan & pengurusan",
  },
  svc2Feat3: {
    en: "Hardware procurement & maintenance",
    bm: "Pemerolehan & penyelenggaraan perkakasan",
  },
  svc2Feat4: {
    en: "Server management & backups",
    bm: "Pengurusan pelayan & sandaran",
  },
  svc2Feat5: {
    en: "Software licensing & updates",
    bm: "Lesen perisian & kemas kini",
  },
  svc2Feat6: {
    en: "Monthly IT health reports",
    bm: "Laporan kesihatan IT bulanan",
  },
  svc3Feat1: {
    en: "Cloud readiness assessment",
    bm: "Penilaian kesediaan awan",
  },
  svc3Feat2: {
    en: "Migration planning & execution",
    bm: "Perancangan & pelaksanaan pemindahan",
  },
  svc3Feat3: {
    en: "AWS, Azure & Google Cloud setup",
    bm: "Persediaan AWS, Azure & Google Cloud",
  },
  svc3Feat4: {
    en: "Hybrid cloud architecture",
    bm: "Seni bina awan hibrid",
  },
  svc3Feat5: {
    en: "Cloud cost optimisation",
    bm: "Pengoptimuman kos awan",
  },
  svc3Feat6: {
    en: "Ongoing cloud management",
    bm: "Pengurusan awan berterusan",
  },
  svc4Feat1: {
    en: "PDPA compliance audit & policy drafting",
    bm: "Audit pematuhan PDPA & penggubalan dasar",
  },
  svc4Feat2: {
    en: "Cybersecurity risk assessment",
    bm: "Penilaian risiko keselamatan siber",
  },
  svc4Feat3: {
    en: "Firewall & endpoint protection",
    bm: "Perlindungan tembok api & titik akhir",
  },
  svc4Feat4: {
    en: "Employee security awareness training",
    bm: "Latihan kesedaran keselamatan pekerja",
  },
  svc4Feat5: {
    en: "Incident response planning",
    bm: "Perancangan respons insiden",
  },
  svc4Feat6: {
    en: "Ongoing security monitoring",
    bm: "Pemantauan keselamatan berterusan",
  },
  svc5Feat1: {
    en: "35+ KPIs with targets and thresholds",
    bm: "35+ KPI dengan sasaran dan ambang",
  },
  svc5Feat2: {
    en: "Trend and days-to-breach projection",
    bm: "Unjuran trend dan hari-ke-ambang",
  },
  svc5Feat3: {
    en: "Ranked alerts with owner and next actions",
    bm: "Makluman berkedudukan dengan pemilik dan tindakan seterusnya",
  },
  svc5Feat4: {
    en: "Daily brief and weekly leadership pack",
    bm: "Ringkasan harian dan pek kepimpinan mingguan",
  },
  svc5Feat5: {
    en: "13-week cash and what-if scenarios",
    bm: "Tunai 13 minggu dan senario andaian",
  },
  svc5Feat6: {
    en: "Approval triage with full audit trail",
    bm: "Triaj kelulusan dengan jejak audit penuh",
  },
  svcGetQuote: {
    en: "Get a Quote",
    bm: "Dapatkan Sebut Harga",
  },
  svcViewPricing: {
    en: "View Pricing",
    bm: "Lihat Harga",
  },
  svcLearnMore: {
    en: "Learn More",
    bm: "Ketahui Lebih Lanjut",
  },
  svcGetNotified: {
    en: "Get Notified",
    bm: "Dapatkan Pemberitahuan",
  },
  svcProcessEyebrow: {
    en: "How We Work",
    bm: "Cara Kami Bekerja",
  },
  svcProcessTitle: {
    en: "Our Process",
    bm: "Proses Kami",
  },
  svcProcessSub: {
    en: "Simple, transparent, and built around your needs.",
    bm: "Mudah, telus, dan dibina mengikut keperluan anda.",
  },
  svcStep1Title: {
    en: "Free Audit",
    bm: "Audit Percuma",
  },
  svcStep1Desc: {
    en: "We assess your current IT setup or AI readiness — no obligation, no sales pressure.",
    bm: "Kami menilai persediaan IT semasa atau kesediaan AI anda — tiada obligasi, tiada tekanan jualan.",
  },
  svcStep2Title: {
    en: "Proposal",
    bm: "Cadangan",
  },
  svcStep2Desc: {
    en: "You get a clear, detailed proposal with scope, timeline, and fixed pricing within 3 working days.",
    bm: "Anda mendapat cadangan jelas terperinci dengan skop, garis masa, dan harga tetap dalam 3 hari bekerja.",
  },
  svcStep3Title: {
    en: "Delivery",
    bm: "Penghantaran",
  },
  svcStep3Desc: {
    en: "Our team executes the project with weekly check-ins and full transparency throughout.",
    bm: "Pasukan kami melaksanakan projek dengan semakan mingguan dan ketelusan penuh sepanjang masa.",
  },
  svcStep4Title: {
    en: "Support",
    bm: "Sokongan",
  },
  svcStep4Desc: {
    en: "We don't disappear after delivery — ongoing support and optimisation is part of the package.",
    bm: "Kami tidak hilang selepas penghantaran — sokongan berterusan dan pengoptimuman adalah sebahagian daripada pakej.",
  },
  svcCtaTitle: {
    en: "Not Sure Which Service You Need?",
    bm: "Tidak Pasti Perkhidmatan Yang Anda Perlukan?",
  },
  svcCtaDesc: {
    en: "Tell us what you're trying to solve and we'll recommend the right mix of services — no obligation.",
    bm: "Beritahu kami apa yang ingin anda selesaikan dan kami akan syorkan gabungan perkhidmatan yang sesuai — tanpa kewajipan.",
  },
  svcCtaBtn1: {
    en: "Book Free Consultation",
    bm: "Buat Temujanji Percuma",
  },
  svcCtaBtn2: {
    en: "See Pricing →",
    bm: "Lihat Harga →",
  },

  // Intelligent Enterprise Solutions detail page
  svcFeaturesTab: {
    en: "Features",
    bm: "Fitur",
  },
  svcUseCasesTab: {
    en: "Use Cases",
    bm: "Kes Penggunaan",
  },
  svcDeliverablesTab: {
    en: "Deliverables",
    bm: "Hasil Kerja",
  },
  svcTechEyebrow: {
    en: "Tech Stack",
    bm: "Tumpukan Teknologi",
  },
  svcTechTitle: {
    en: "Technologies We Use",
    bm: "Teknologi Yang Kami Gunakan",
  },
  svcTechDesc: {
    en: "Modern, proven tools — chosen for reliability, scalability, and Malaysian data residency requirements.",
    bm: "Alat moden dan teruji — dipilih untuk kebolehpercayaan, skala, dan keperluan kedudukan data Malaysia.",
  },
  feat1Title: {
    en: "Custom AI Chatbots",
    bm: "Chatbot AI Tersuai",
  },
  feat1Desc: {
    en: "Domain-trained conversational agents for WhatsApp, Web, and internal tools — with RAG over your knowledge base.",
    bm: "Agen percakapan berdomain untuk WhatsApp, Web, dan alat dalaman — dengan RAG ke atas pangkalan ilmu anda.",
  },
  feat2Title: {
    en: "ML Models & Pipelines",
    bm: "Model ML & Saluran",
  },
  feat2Desc: {
    en: "End-to-end ML — from data prep to production deployment with monitoring, retraining, and drift detection.",
    bm: "ML end-to-end — dari sedia data ke pelaksanaan produksi dengan pemantauan, penyalinan semula, dan pengesanan pergeseran.",
  },
  feat3Title: {
    en: "Business Process Automation",
    bm: "Automasi Proses Perniagaan",
  },
  feat3Desc: {
    en: "RPA bots and workflow orchestration that replace repetitive manual tasks across finance, ops, and HR.",
    bm: "Bot RPA dan orkestrasi aliran kerja yang menggantikan tugas manual berulang di kewangan, operasi, dan HR.",
  },
  feat4Title: {
    en: "AI Integration",
    bm: "Integrasi AI",
  },
  feat4Desc: {
    en: "Embed AI into your existing ERP, CRM, or custom apps via APIs, webhooks, and event-driven architecture.",
    bm: "Sematkan AI ke dalam ERP, CRM, atau aplikasi tersuai sedia ada melalui API, webhook, dan seni bina beracara acara.",
  },
  feat5Title: {
    en: "NLP & Document AI",
    bm: "NLP & Dokumen AI",
  },
  feat5Desc: {
    en: "Extract, classify, and structure unstructured data — invoices, contracts, emails, reports — with high accuracy.",
    bm: "Ekstrak, klasifikasikan, dan strukturkan data tak berstruktur — invois, kontrak, e-mel, laporan — dengan ketepatan tinggi.",
  },
  feat6Title: {
    en: "BI Dashboards",
    bm: "Papan Pemuka BI",
  },
  feat6Desc: {
    en: "Real-time KPI dashboards with natural-language querying, anomaly alerts, and executive summaries.",
    bm: "Papan pemuka KPI masa nyata dengan soalan bahasa semula jadi, amaran anomali, dan ringkasan eksekutif.",
  },
  uc1Title: {
    en: "Automated Invoice Processing",
    bm: "Pemprosesan Invois Automatik",
  },
  uc1Desc: {
    en: "AI extracts line items from 500+ monthly supplier invoices, validates against POs, and posts to ERP — cutting 40 hrs/month of manual entry.",
    bm: "AI mengekstrak item baris dari 500+ invois pembekal bulanan, memvalidasikan terhadap PO, dan memosting ke ERP — mengurangkan 40 jam/bulan entri manual.",
  },
  uc2Title: {
    en: "Multilingual Support Bot",
    bm: "Bot Sokongan Pelbagai Bahasa",
  },
  uc2Desc: {
    en: "WhatsApp + Web chatbot handles 70% of Tier-1 queries in EN/BM/ZH, escalates complex cases to agents with full context.",
    bm: "Chatbot WhatsApp + Web menangani 70% pertanyaan Tier-1 dalam EN/BM/ZH, mengeskalas kes kompleks ke ejen dengan konteks penuh.",
  },
  uc3Title: {
    en: "Loan Document Classification",
    bm: "Klasifikasi Dokumen Pinjaman",
  },
  uc3Desc: {
    en: "Classifies 20+ document types for KYC/AML compliance, routes to correct reviewers, maintains full audit trail for BNM reporting.",
    bm: "Mengklasifikasikan 20+ jenis dokumen untuk pematuhan KYC/AML, menghala ke penyemak yang betul, mengekalkan jejak audit penuh untuk laporan BNM.",
  },
  del1Title: {
    en: "Production-Ready Code",
    bm: "Kod Sedia Produksi",
  },
  del1Desc: {
    en: "TypeScript/Python, tested, containerised, with CI/CD pipelines and infra-as-code.",
    bm: "TypeScript/Python, diuji, dikontena, dengan saluran CI/CD dan infra-sebagai-kod.",
  },
  del2Title: {
    en: "Model Cards & Docs",
    bm: "Kad Model & Dokumen",
  },
  del2Desc: {
    en: "Data sheets, bias assessments, retraining guides, and handover documentation for your team.",
    bm: "Lembaran data, penilaian bias, panduan penyalinan semula, dan dokumentasi serah terima untuk pasukan anda.",
  },
  del3Title: {
    en: "Knowledge Transfer",
    bm: "Penghantaran Ilmu",
  },
  del3Desc: {
    en: "Workshops, runbooks, and 30-day post-launch support so your team owns the solution.",
    bm: "Bengkel, buku panduan, dan sokongan 30 hari pasca-pelancaran supaya pasukan anda memiliki penyelesaian.",
  },
  del4Title: {
    en: "Monitoring & SLA",
    bm: "Pemantauan & SLA",
  },
  del4Desc: {
    en: "Latency, error-rate, and drift dashboards with alerting — backed by our support SLA.",
    bm: "Papan pemuka latensi, kadar ralat, dan pesongan dengan amaran — disokong SLA sokongan kami.",
  },

  // Managed Infrastructure Services detail page
  svcTiersTab: {
    en: "Service Tiers",
    bm: "Taraf Perkhidmatan",
  },
  miFeat1Title: {
    en: "24/7 Helpdesk",
    bm: "Helpdesk 24/7",
  },
  miFeat1Desc: {
    en: "Round-the-clock remote support with guaranteed response times — phone, chat, email, and Teams.",
    bm: "Sokongan jauh 24/7 dengan masa respons terjamin — telefon, cakap, e-mel, dan Teams.",
  },
  miFeat2Title: {
    en: "Network Management",
    bm: "Pengurusan Rangkaian",
  },
  miFeat2Desc: {
    en: "Meraki-powered SD-WAN, Wi-Fi, switching, and firewall management with zero-touch provisioning.",
    bm: "SD-WAN, Wi-Fi, suis, dan pengurusan tembok api Meraki dengan sediaan zero-touch.",
  },
  miFeat3Title: {
    en: "Server & Cloud Ops",
    bm: "Operasi Pelayan & Awan",
  },
  miFeat3Desc: {
    en: "Linux/Windows server management, patching, hardening, and cloud resource optimisation on AWS/Azure/GCP.",
    bm: "Pengurusan pelayan Linux/Windows, pemendapan, pengukuhan, dan pengoptimuman sumber awan AWS/Azure/GCP.",
  },
  miFeat4Title: {
    en: "Hardware Lifecycle",
    bm: "Kitar Hayat Perkakasan",
  },
  miFeat4Desc: {
    en: "Procurement, asset tracking, warranty management, and proactive replacement before failure.",
    bm: "Pemerolehan, penjejakan aset, pengurusan waranti, dan penggantian proaktif sebelum kegagalan.",
  },
  miFeat5Title: {
    en: "Backup & Disaster Recovery",
    bm: "Sandaran & Pemulihan Bencana",
  },
  miFeat5Desc: {
    en: "Veeam-backed immutable backups, RPO < 1hr, RTO < 4hr, with quarterly DR test reports.",
    bm: "Sandaran tidak boleh diubah Veeam, RPO < 1jam, RTO < 4jam, dengan laporan ujian DR suku tahunan.",
  },
  miFeat6Title: {
    en: "Monthly Health Reports",
    bm: "Laporan Kesihatan Bulanan",
  },
  miFeat6Desc: {
    en: "Uptime, ticket trends, security posture, capacity planning, and cost summaries — delivered to your inbox.",
    bm: "Ketahanan masa, trend tiket, postur keselamatan, perancangan kapasiti, dan ringkasan kos — dihantar ke kotak masuk anda.",
  },
  miUc1Title: {
    en: "Law Firm IT Transformation",
    bm: "Transformasi IT Firm Undang-Undang",
  },
  miUc1Desc: {
    en: "Migrated 50-user practice from on-prem to cloud, implemented document management, achieved 99.9% uptime for court-critical systems.",
    bm: "Memindahkan amalan 50-pengguna dari on-prem ke awan, melaksanakan pengurusan dokumen, mencapai 99.9% ketahanan untuk sistem kritikal mahkamah.",
  },
  miUc2Title: {
    en: "Factory Floor Connectivity",
    bm: "Keterhubungan Lantai Kilang",
  },
  miUc2Desc: {
    en: "Unified wired/wireless network for 200+ IoT devices, segmented OT/IT, real-time monitoring with 99.95% availability.",
    bm: "Rangkaian wayar/wayarless tersatu untuk 200+ peranti IoT, terpisah OT/IT, pemantauan masa nyata dengan ketersediaan 99.95%.",
  },
  miUc3Title: {
    en: "Retail Peak Season Readiness",
    bm: "Kesediaan Musim Puncak Runcit",
  },
  miUc3Desc: {
    en: "Auto-scaling infra for 10x traffic spikes, PCI DSS Level 1 compliance, zero downtime during 11.11 and 12.12 sales events.",
    bm: "Infra penskalaan-auto untuk lonjakan trafik 10x, pematuhan PCI DSS Tahap 1, sifar masa henti semasa acara jualan 11.11 dan 12.12.",
  },
  miDel1Title: {
    en: "Asset Register & CMDB",
    bm: "Daftar Aset & CMDB",
  },
  miDel1Desc: {
    en: "Complete inventory of every device, license, and warranty — synced to your finance system.",
    bm: "Inventori lengkap setiap peranti, lesen, dan waranti — diselaraskan ke sistem kewangan anda.",
  },
  miDel2Title: {
    en: "Runbooks & SOPs",
    bm: "Buku Panduan & SOP",
  },
  miDel2Desc: {
    en: "Step-by-step procedures for common incidents, onboarding, offboarding, and change management.",
    bm: "Prosedur langkah-demi-langkah untuk insiden biasa, onboarding, offboarding, dan pengurusan perubahan.",
  },
  miDel3Title: {
    en: "Quarterly Business Review",
    bm: "Semakan Perniagaan Suku Tahunan",
  },
  miDel3Desc: {
    en: "Strategic review of IT spend, risk register, roadmap alignment, and technology refresh planning.",
    bm: "Semakan strategik belanjawan IT, daftar risiko, penyelarasan landasan, dan perancangan penyegaran teknologi.",
  },
  miDel4Title: {
    en: "Vendor Management",
    bm: "Pengurusan Vendor",
  },
  miDel4Desc: {
    en: "We manage ISP, telco, SaaS, and hardware vendors on your behalf — single point of accountability.",
    bm: "Kami mengurus ISP, telco, SaaS, dan vendor perkakasan atas nama anda — titik tanggungjawab tunggal.",
  },
  miTierPopular: {
    en: "Most Popular",
    bm: "Paling Popular",
  },
  miTier1Name: {
    en: "Essential",
    bm: "Asas",
  },
  miTier1F1: {
    en: "24/7 remote helpdesk",
    bm: "Helpdesk jauh 24/7",
  },
  miTier1F2: {
    en: "Network monitoring & alerts",
    bm: "Pemantauan & amaran rangkaian",
  },
  miTier1F3: {
    en: "Monthly health report",
    bm: "Laporan kesihatan bulanan",
  },
  miTier1F4: {
    en: "Vendor liaison (1 vendor)",
    bm: "Perantara vendor (1 vendor)",
  },
  miTier1Cta: {
    en: "Start Essential",
    bm: "Mula Asas",
  },
  miTier2Name: {
    en: "Professional",
    bm: "Profesional",
  },
  miTier2F1: {
    en: "Everything in Essential",
    bm: "Semua dalam Asas",
  },
  miTier2F2: {
    en: "Server management & patching",
    bm: "Pengurusan pelayan & pemendapan",
  },
  miTier2F3: {
    en: "Backup & DR (RPO 1hr)",
    bm: "Sandaran & DR (RPO 1jam)",
  },
  miTier2F4: {
    en: "Hardware lifecycle management",
    bm: "Pengurusan kitar hayat perkakasan",
  },
  miTier2F5: {
    en: "Quarterly business review",
    bm: "Semakan perniagaan suku tahunan",
  },
  miTier2Cta: {
    en: "Choose Professional",
    bm: "Pilih Profesional",
  },
  miTier3Name: {
    en: "Enterprise",
    bm: "Enterprise",
  },
  miTier3F1: {
    en: "Everything in Professional",
    bm: "Semua dalam Profesional",
  },
  miTier3F2: {
    en: "Cloud infrastructure management",
    bm: "Pengurusan infrastruktur awan",
  },
  miTier3F3: {
    en: "Advanced security (EDR, SIEM)",
    bm: "Keselamatan lanjutan (EDR, SIEM)",
  },
  miTier3F4: {
    en: "Dedicated account manager",
    bm: "Pengurus akaun khas",
  },
  miTier3F5: {
    en: "Custom SLA & penalty clauses",
    bm: "SLA & klausa penalti tersuai",
  },
  miTier3F6: {
    en: "CISO advisory (monthly)",
    bm: "Nasihat CISO (bulanan)",
  },
  miTier3Cta: {
    en: "Contact for Enterprise",
    bm: "Hubungi Untuk Enterprise",
  },

  // Cloud Modernization detail page
  cmPhasesTab: {
    en: "Migration Phases",
    bm: "Fasa Pemindahan",
  },
  cmProvidersTitle: {
    en: "Cloud Providers We Work With",
    bm: "Penyedia Awan Yang Kami Kerjakan",
  },
  cmProvidersDesc: {
    en: "Cloud-agnostic approach — we recommend the right platform for your workload, compliance, and budget.",
    bm: "Pendekatan agnostik awan — kami menasihatkan platform yang sesuai untuk beban kerja, pematuhan, dan bajet anda.",
  },
  cmFeat1Title: {
    en: "Readiness Assessment",
    bm: "Penilaian Kesediaan",
  },
  cmFeat1Desc: {
    en: "Inventory workloads, dependencies, compliance gaps, and cost baseline — with a clear migration roadmap.",
    bm: "Inventori beban kerja, kebergantungan, jurang pematuhan, dan garis asas kos — dengan landasan pemindahan yang jelas.",
  },
  cmFeat2Title: {
    en: "Migration Planning",
    bm: "Perancangan Pemindahan",
  },
  cmFeat2Desc: {
    en: "Wave-based migration strategy (rehost, replatform, refactor) with rollback plans and cutover rehearsals.",
    bm: "Strategi pemindahan berbomb (rehost, replatform, refactor) dengan pelan gulung balik dan latihan pemotongan.",
  },
  cmFeat3Title: {
    en: "Cloud-Native Architecture",
    bm: "Seni Bina Asli Awan",
  },
  cmFeat3Desc: {
    en: "Containers (EKS/AKS/GKE), managed databases, serverless, IaC (Terraform), and GitOps pipelines.",
    bm: "Kontena (EKS/AKS/GKE), pangkalan data terurus, serverless, IaC (Terraform), dan saluran GitOps.",
  },
  cmFeat4Title: {
    en: "Security & Compliance",
    bm: "Keselamatan & Pematuhan",
  },
  cmFeat4Desc: {
    en: "Landing zones with guardrails, encryption, IAM least-privilege, and BNM/PDPA-aligned controls.",
    bm: "Zon mendarat dengan garis panduan, enkripsi, IAM hak-minimum, dan kawalan selaras BNM/PDPA.",
  },
  cmFeat5Title: {
    en: "Cost Optimisation",
    bm: "Pengoptimuman Kos",
  },
  cmFeat5Desc: {
    en: "Rightsizing, Savings Plans, Reserved Instances, auto-scaling policies, and FinOps dashboards.",
    bm: "Penyesuaian saiz, Pelan Penjimatan, Instan Tereservasi, dasar penskalaan-auto, dan papan pemuka FinOps.",
  },
  cmFeat6Title: {
    en: "Ongoing Management",
    bm: "Pengurusan Berterusan",
  },
  cmFeat6Desc: {
    en: "24/7 cloud ops, patching, version upgrades, cost anomaly alerts, and quarterly architecture reviews.",
    bm: "Ops awan 24/7, pemendapan, peningkatan versi, amaran anomali kos, dan semakan seni bina suku tahunan.",
  },
  cmUc1Title: {
    en: "ERP Migration to AWS",
    bm: "Pemindahan ERP ke AWS",
  },
  cmUc1Desc: {
    en: "Lift-and-shift 2TB SAP landscape to AWS with RDS Oracle, EFS, and Direct Connect — completed in 8 weekends with zero data loss.",
    bm: "Angkat-dan-turun lanskap SAP 2TB ke AWS dengan RDS Oracle, EFS, dan Direct Connect — selesai dalam 8 hujung minggu dengan sifar kehilangan data.",
  },
  cmUc2Title: {
    en: "Core Banking on Azure",
    bm: "Perbankan Inti di Azure",
  },
  cmUc2Desc: {
    en: "Refactored monolithic core to AKS microservices, Cosmos DB, Azure Policy for BNM compliance — active-active DR across regions.",
    bm: "Menulis semula monolit inti ke mikroservis AKS, Cosmos DB, Azure Policy untuk pematuhan BNM — DR aktif-aktif merentasi rantau.",
  },
  cmUc3Title: {
    en: "Seasonal Scale on GCP",
    bm: "Skala Musiman di GCP",
  },
  cmUc3Desc: {
    en: "GKE autopilot handles 50x traffic spikes during mega sales, Cloud CDN caches 95% requests, Cloud Armor blocks DDoS.",
    bm: "GKE autopilot menangani lonjakan trafik 50x semasa jualan mega, Cloud CDN menggelek 95% permintaan, Cloud Armor memblok DDoS.",
  },
  cmPhase1Title: {
    en: "Discover",
    bm: "Teroka",
  },
  cmPhase1Desc: {
    en: "Workload inventory, dependency mapping, compliance review, TCO modeling.",
    bm: "Inventori beban kerja, pemetaan kebergantungan, semakan pematuhan, pemodelan TCO.",
  },
  cmPhase2Title: {
    en: "Plan",
    bm: "Rancang",
  },
  cmPhase2Desc: {
    en: "Migration waves, landing zone design, security baseline, runbook creation.",
    bm: "Bomb pemindahan, reka bentuk zona mendarat, garis asas keselamatan, ciptaan buku panduan.",
  },
  cmPhase3Title: {
    en: "Migrate",
    bm: "Pindah",
  },
  cmPhase3Desc: {
    en: "Wave execution, validation, cutover, rollback testing, user acceptance.",
    bm: "Pelaksanaan bomb, validasi, pemotongan, ujian gulung balik, penerimaan pengguna.",
  },
  cmPhase4Title: {
    en: "Optimise",
    bm: "Optimkan",
  },
  cmPhase4Desc: {
    en: "Rightsizing, FinOps, security hardening, knowledge transfer, managed services handover.",
    bm: "Penyesuaian saiz, FinOps, pengukuhan keselamatan, penghantaran ilmu, serah terima perkhidmatan terurus.",
  },

  // Cyber Resilience & Governance detail page
  crgFrameworksTab: {
    en: "Compliance Frameworks",
    bm: "Rangka Kerja Pematuhan",
  },
  crgFeat1Title: {
    en: "PDPA Compliance Audit",
    bm: "Audit Pematuhan PDPA",
  },
  crgFeat1Desc: {
    en: "Full gap analysis against PDPA 2010, policy drafting, DPIA templates, breach notification procedures, and staff training.",
    bm: "Analisis jurang penuh terhadap PDPA 2010, penggubalan dasar, templat DPIA, prosedur notis pelanggaran, dan latihan staf.",
  },
  crgFeat2Title: {
    en: "Cyber Risk Assessment",
    bm: "Penilaian Risiko Siber",
  },
  crgFeat2Desc: {
    en: "NIST-aligned threat modeling, vulnerability scanning, penetration testing, and risk register with prioritised remediation.",
    bm: "Pemodelan ancaman selaras NIST, imbasan kerentanan, ujian penembusan, dan daftar risiko dengan penyeleasaan terprioritaskan.",
  },
  crgFeat3Title: {
    en: "Endpoint & Network Protection",
    bm: "Perlindungan Titik Akhir & Rangkaian",
  },
  crgFeat3Desc: {
    en: "EDR/XDR deployment, firewall rule hardening, network segmentation, DNS filtering, and zero-trust architecture.",
    bm: "Pelaksanaan EDR/XDR, pengukuhan peraturan tembok api, segmentasi rangkaian, penapisan DNS, dan seni bina zero-trust.",
  },
  crgFeat4Title: {
    en: "Security Awareness Training",
    bm: "Latihan Kesedaran Keselamatan",
  },
  crgFeat4Desc: {
    en: "Phishing simulations, role-based modules, compliance tracking, and quarterly refresher campaigns for all staff.",
    bm: "Simulasi pancingan, modul berasaskan peranan, penjejakan pematuhan, dan kempen penyegaran suku tahunan untuk semua staf.",
  },
  crgFeat5Title: {
    en: "Incident Response",
    bm: "Respons Insiden",
  },
  crgFeat5Desc: {
    en: "IR playbooks, tabletop exercises, 24/7 escalation paths, forensic readiness, and post-incident review with lessons learned.",
    bm: "Buku main IR, latihan meja, laluan eskalasi 24/7, kesediaan forensik, dan semakan pasca-insiden dengan pembelajaran.",
  },
  crgFeat6Title: {
    en: "Continuous Monitoring",
    bm: "Pemantauan Berterusan",
  },
  crgFeat6Desc: {
    en: "SIEM/SOAR with custom detection rules, threat intel feeds, compliance dashboards, and monthly executive summaries.",
    bm: "SIEM/SOAR dengan aturan pengesanan tersuai, suapan intel ancaman, papan pemuka pematuhan, dan ringkasan eksekutif bulanan.",
  },
  crgUc1Title: {
    en: "Hospital PDPA Compliance",
    bm: "Pematuhan PDPA Hospital",
  },
  crgUc1Desc: {
    en: "120-bed hospital achieved full PDPA compliance in 60 days — data mapping, consent management, breach procedures, staff trained.",
    bm: "Hospital 120-katil mencapai pematuhan PDPA penuh dalam 60 hari — pemetaan data, pengurusan keizinan, prosedur pelanggaran, staf dilatih.",
  },
  crgUc2Title: {
    en: "FinTech ISO 27001 & PCI DSS",
    bm: "FinTech ISO 27001 & PCI DSS",
  },
  crgUc2Desc: {
    en: "Digital bank achieved ISO 27001 cert and PCI DSS Level 1 in 9 months — ISMS, risk treatment, continuous monitoring.",
    bm: "Bank digital mendapat sijil ISO 27001 dan PCI DSS Tahap 1 dalam 9 bulan — ISMS, rawatan risiko, pemantauan berterusan.",
  },
  crgUc3Title: {
    en: "Cross-Border E-Commerce GDPR",
    bm: "E-Commerce Lintas Sempadan GDPR",
  },
  crgUc3Desc: {
    en: "Marketplace expanded to EU — DPA/SCC contracts, cookie consent, DSR automation, DPIA for new features, WAF tuning.",
    bm: "Pasaran perluas ke EU — kontrak DPA/SCC, keizinan cookie, automasi DSR, DPIA untuk ciri baru, penyalaan WAF.",
  },
  crgFrameworkCta: {
    en: "Assess My Compliance",
    bm: "Nilai Pematuhan Saya",
  },
  crgContinuousEyebrow: {
    en: "Continuous Protection",
    bm: "Perlindungan Berterusan",
  },
  crgContinuousTitle: {
    en: "Security as a Service",
    bm: "Keselamatan Sebagai Perkhidmatan",
  },
  crgContinuousDesc: {
    en: "We don't just audit — we operate your security stack 24/7 with our SOC partners, so you stay protected between assessments.",
    bm: "Kami tidak hanya mengaudit — kami mengoperasikan tumpukan keselamatan anda 24/7 dengan rakan kongsi SOC kami, supaya anda tetap terlindung di antara penilaian.",
  },
  crgSvc1Title: {
    en: "Vulnerability Management",
    bm: "Pengurusan Kerentanan",
  },
  crgSvc1Desc: {
    en: "Monthly scans, risk-based prioritisation, patch verification, exception tracking.",
    bm: "Imbasan bulanan, penempatan risiko, verifikasi pemendapan, pengecualian penjejakan.",
  },
  crgSvc2Title: {
    en: "Managed Detection & Response",
    bm: "Pengesanan & Respons Terurus",
  },
  crgSvc2Desc: {
    en: "24/7 SOC monitoring, alert triage, threat hunting, containment actions.",
    bm: "Pemantauan SOC 24/7, triaj amaran, buruan ancaman, tindakan pemerkahan.",
  },
  crgSvc3Title: {
    en: "Compliance Automation",
    bm: "Automasi Pematuhan",
  },
  crgSvc3Desc: {
    en: "Continuous control monitoring, evidence collection, audit-ready reports, drift alerts.",
    bm: "Pemantauan kawalan berterusan, pengumpulan bukti, laporan sedia audit, amaran pesongan.",
  },
  crgSvc4Title: {
    en: "Third-Party Risk",
    bm: "Risiko Pihak Ketiga",
  },
  crgSvc4Desc: {
    en: "Vendor security assessments, contractual controls, continuous monitoring, offboarding.",
    bm: "Penilaian keselamatan vendor, kawalan kontrak, pemantauan berterusan, offboarding.",
  },

  // Framework translations for Cyber Resilience & Governance
  crgFw1Desc: {
    en: "Malaysia Personal Data Protection Act",
    bm: "Akta Perlindungan Data Peribadi Malaysia",
  },
  crgFw1Status: {
    en: "Full Compliance",
    bm: "Pematuhan Penuh",
  },
  crgFw2Desc: {
    en: "Bank Negara Risk Management in Technology",
    bm: "Pengurusan Risiko Teknologi Bank Negara",
  },
  crgFw2Status: {
    en: "Advisory & Implementation",
    bm: "Nasihat & Pelaksanaan",
  },
  crgFw3Desc: {
    en: "Information Security Management",
    bm: "Pengurusan Keselamatan Maklumat",
  },
  crgFw3Status: {
    en: "Certification Support",
    bm: "Sokongan Pensijilan",
  },
  crgFw4Desc: {
    en: "Payment Card Industry Data Security",
    bm: "Keselamatan Data Industri Kad Pembayaran",
  },
  crgFw4Status: {
    en: "Level 1 Readiness",
    bm: "Kesediaan Tahap 1",
  },
  crgFw5Desc: {
    en: "Service Organization Control",
    bm: "Kawalan Organisasi Perkhidmatan",
  },
  crgFw5Status: {
    en: "Type II Preparation",
    bm: "Persediaan Jenis II",
  },
  crgFw6Desc: {
    en: "Cybersecurity Framework",
    bm: "Rangka Kerja Keselamatan Siber",
  },
  crgFw6Status: {
    en: "Alignment & Gap Analysis",
    bm: "Penyelarasan & Analisis Jurang",
  },

  // DutaSight Business Intelligence detail page
  dsKpisTab: {
    en: "KPI Library",
    bm: "Perpustakaan KPI",
  },
  dsHowEyebrow: {
    en: "How It Works",
    bm: "Cara Kerjanya",
  },
  dsHowTitle: {
    en: "From Data to Decisions in 4 Weeks",
    bm: "Daripada Data Ke Keputusan Dalam 4 Minggu",
  },
  dsHowDesc: {
    en: "We connect, model, visualise, and hand over — so your team owns the insights from day one.",
    bm: "Kami sambung, model, visualisasikan, dan serah terima — supaya pasukan anda memiliki wawasan sejak hari pertama.",
  },
  dsFeat1Title: {
    en: "35+ Pre-Built KPIs",
    bm: "35+ KPI Sedia Bina",
  },
  dsFeat1Desc: {
    en: "Finance, sales, operations, and people metrics with industry benchmarks and configurable thresholds.",
    bm: "Metrik kewangan, jualan, operasi, dan orang dengan penanda aras industri dan ambang boleh konfigurasi.",
  },
  dsFeat2Title: {
    en: "Trend & Breach Projection",
    bm: "Projeksi Trend & Ambang",
  },
  dsFeat2Desc: {
    en: "Statistical forecasting detects trajectory changes early — days-to-breach alerts before thresholds are crossed.",
    bm: "Ramalan statistik mengesan perubahan trajectori awal — amaran hari-ke-ambang sebelum ambang dilanggar.",
  },
  dsFeat3Title: {
    en: "Ranked Exception Alerts",
    bm: "Amaran Pengecualian Berkedudukan",
  },
  dsFeat3Desc: {
    en: "Only the metrics that matter surface — ranked by impact, assigned to owners, with suggested next actions.",
    bm: "Hanya metrik yang penting muncul — dikedudukan mengikut kesan, ditugaskan kepada pemilik, dengan tindakan seterusnya dicadangkan.",
  },
  dsFeat4Title: {
    en: "Daily Brief & Weekly Pack",
    bm: "Ringkasan Harian & Pek Mingguan",
  },
  dsFeat4Desc: {
    en: "Morning executive summary via email/Slack/Teams, weekly leadership pack with commentary and variance analysis.",
    bm: "Ringkasan eksekutif pagi melalui e-mel/Slack/Teams, pek kepimpinan mingguan dengan komen dan analisis varians.",
  },
  dsFeat5Title: {
    en: "13-Week Cash & What-If",
    bm: "Tunai 13 Minggu & Andaian",
  },
  dsFeat5Desc: {
    en: "Rolling cash forecast with scenario modelling — hiring, capex, lost customer, FX shock — one click to re-forecast.",
    bm: "Ramalan tunai bergulir dengan pemodelan senario — pengambilan, capex, pelanggan hilang, goncangan FX — satu klik untuk ramal semula.",
  },
  dsFeat6Title: {
    en: "Approval Triage",
    bm: "Triaj Kelulusan",
  },
  dsFeat6Desc: {
    en: "Delegation-of-authority matrix embedded — requests route to correct approver, full audit trail, SLA tracking.",
    bm: "Matriks delegasi kuasa tersemat — permintaan dihala ke pelulus betul, jejak audit penuh, penjejakan SLA.",
  },
  dsUc1Title: {
    en: "Manufacturing Inventory Optimisation",
    bm: "Optimasi Inventori Kilangan",
  },
  dsUc1Desc: {
    en: "Unified ERP + WMS data revealed slow-moving SKUs, safety stock recalculation freed RM 2.3M cash, month-end close 3 days faster.",
    bm: "Data ERP + WMS tersatu mendedahkan SKU gerak perlahan, pengiraan semula stok keselamatan bebaskan RM 2.3J tunai, penutup bulan 3 hari lebih cepat.",
  },
  dsUc2Title: {
    en: "Professional Services Utilisation",
    bm: "Penggunaan Perkhidmatan Profesional",
  },
  dsUc2Desc: {
    en: "Integrated PSA + HR + Finance gave real-time utilisation by partner/team, recovered RM 500k unbilled hours, zero billing disputes.",
    bm: "PSA + HR + Kewangan terintegrasi memberi penggunaan masa nyata mengikut rakan/pasukan, pulihkan RM 500k jam tidak dibil, sifar pertikaian bil.",
  },
  dsUc3Title: {
    en: "Retail Sales Intelligence",
    bm: "Kecerdasan Jualan Runcit",
  },
  dsUc3Desc: {
    en: "POS + e-commerce + marketing unified — daily brief identified winning bundles, 22% lift, stockout alerts cut 60% lost sales.",
    bm: "POS + e-dagang + pemasaran tersatu — ringkasan harian mengenal pasti bundel jitu, naik 22%, amaran stok habis kurangkan 60% jualan terlepas.",
  },
  dsStep1Title: {
    en: "Connect",
    bm: "Sambung",
  },
  dsStep1Desc: {
    en: "Fivetran/Stitch/Airbyte pipelines from ERP, CRM, HRIS, POS, marketing — 100+ connectors, zero code.",
    bm: "Saluran Fivetran/Stitch/Airbyte dari ERP, CRM, HRIS, POS, pemasaran — 100+ penyehubung, sifar kod.",
  },
  dsStep2Title: {
    en: "Model",
    bm: "Model",
  },
  dsStep2Desc: {
    en: "dbt transformations — clean, test, document, version-control your business logic in SQL. CI/CD included.",
    bm: "Transformasi dbt — bersih, uji, dokumentasikan, kawal versi logik perniagaan dalam SQL. CI/CD termasuk.",
  },
  dsStep3Title: {
    en: "Visualise",
    bm: "Visualisasikan",
  },
  dsStep3Desc: {
    en: "Metabase/Looker/Tableau dashboards with row-level security, embedding, natural-language queries, alerting.",
    bm: "Papan pemuka Metabase/Looker/Tableau dengan keselamatan baris, penyematan, soalan bahasa semula jadi, amaran.",
  },
  dsStep4Title: {
    en: "Operate",
    bm: "Operasikan",
  },
  dsStep4Desc: {
    en: "30-day hypercare, knowledge transfer, runbooks, SLA-backed support — then your team owns it.",
    bm: "Hypercare 30 hari, penghantaran ilmu, buku panduan, sokongan SLA — then your team owns it.",
  },

  aboutHeroLabel: {
    en: "About Us",
    bm: "Tentang Kami",
  },
  aboutHeroDesc: {
    en: "A Malaysian-owned technology partner helping SMEs modernise with AI, automation, and dependable IT — built on straight answers and work that lasts.",
    bm: "Rakan teknologi milik Malaysia yang membantu SME memodenkan perniagaan dengan AI, automasi, dan IT yang boleh diharap — berasaskan jawapan jujur dan kerja yang tahan lama.",
  },
  aboutHeroTitle: {
    en: "Technology With a Malaysian Heart",
    bm: "Teknologi Dengan Hati Malaysia",
  },
  aboutHeroPrimary: {
    en: "Start a Digital Assessment",
    bm: "Mulakan Penilaian Digital",
  },
  aboutHeroSecondary: {
    en: "Explore Our Services",
    bm: "Terokai Perkhidmatan Kami",
  },
  aboutFact1Title: {
    en: "Rooted in Malaysia",
    bm: "Berteraskan Malaysia",
  },
  aboutFact1Desc: {
    en: "Local context matters. We shape recommendations around the realities of Malaysian SMEs.",
    bm: "Konteks tempatan penting. Kami membentuk cadangan berdasarkan realiti SME Malaysia.",
  },
  aboutFact2Title: {
    en: "AI and IT, Together",
    bm: "AI dan IT, Bersama",
  },
  aboutFact2Desc: {
    en: "Connect practical automation with dependable systems instead of treating them as separate problems.",
    bm: "Hubungkan automasi praktikal dengan sistem yang boleh diharap, bukan menganggapnya sebagai masalah berasingan.",
  },
  aboutFact3Title: {
    en: "Clear Scope, Human Accountability",
    bm: "Skop Jelas, Tanggungjawab Manusia",
  },
  aboutFact3Desc: {
    en: "Understand the proposed work, trade-offs, and next steps before committing to a solution.",
    bm: "Fahami skop kerja, pertimbangan dan langkah seterusnya sebelum membuat komitmen terhadap penyelesaian.",
  },
  aboutStory1: {
    en: "Duta Integra started with a simple observation: Malaysian SMEs were being sold technology they didn't need, by people who never explained it.",
    bm: "Duta Integra bermula dengan satu pemerhatian mudah: SME Malaysia dijual teknologi yang mereka tidak perlukan, oleh pihak yang tidak pernah menjelaskannya.",
  },
  aboutStory2: {
    en: "After years building systems for larger organisations, I kept meeting business owners who were stuck — paying for tools nobody used and systems nobody maintained.",
    bm: "Selepas bertahun-tahun membina sistem untuk organisasi besar, saya terus bertemu pemilik perniagaan yang tersekat — membayar untuk alat yang tidak digunakan dan sistem yang tidak diselenggara.",
  },
  aboutStory3: {
    en: "So we built the partner we wished existed: one that explains the trade-offs, rightsizes the solution, and stays accountable after go-live.",
    bm: "Jadi kami bina rakan kongsi yang kami harap ada: satu yang menjelaskan pilihan, menyesuaikan penyelesaian mengikut keperluan, dan terus bertanggungjawab selepas sistem berjalan.",
  },
  aboutStoryTitle: {
    en: "Our Story",
    bm: "Kisah Kami",
  },
  aboutStory4: {
    en: "Today, we serve clients across multiple industries and are proud to be 100% Malaysian-owned and operated.",
    bm: "Hari ini, kami melayani pelanggan merentasi pelbagai industri dan bangga menjadi 100% dimiliki dan dikendalikan oleh Malaysia.",
  },
  aboutWorkBtn: {
    en: "Work With Us",
    bm: "Bekerja Dengan Kami",
  },
  aboutFounded: {
    en: "Founded in Cyberjaya",
    bm: "Ditubuhkan di Cyberjaya",
  },
  aboutClients: {
    en: "Clients Served",
    bm: "Pelanggan Dilayan",
  },
  aboutOwned: {
    en: "Malaysian-Owned",
    bm: "Milikan Malaysia",
  },
  aboutDual: {
    en: "Dual Expertise Under One Roof",
    bm: "Dua Kepakaran Di Bawah Satu Bumbung",
  },
  aboutValuesEyebrow: {
    en: "What We Stand For",
    bm: "Apa Yang Kami Pertahankan",
  },
  aboutValuesTitle: {
    en: "Our Values",
    bm: "Nilai Kami",
  },
  aboutVal1Title: {
    en: "Clarity Over Jargon",
    bm: "Kejelasan Mengatasi Jargon",
  },
  aboutVal1Desc: {
    en: "We explain everything in plain language. No tech-speak, no confusion — just clear communication at every step.",
    bm: "Kami menerangkan segala-galanya dalam bahasa biasa. Tiada bahasa teknikal, tiada kekeliruan — hanya komunikasi jelas pada setiap langkah.",
  },
  aboutVal2Title: {
    en: "Partnership, Not Transaction",
    bm: "Perkongsian, Bukan Transaksi",
  },
  aboutVal2Desc: {
    en: "We're not here for one-off jobs. We aim to be your long-term technology partner as your business grows.",
    bm: "Kami bukan di sini untuk kerja sekali sahaja. Kami berhasrat menjadi rakan kongsi teknologi jangka panjang anda apabila perniagaan anda berkembang.",
  },
  aboutVal3Title: {
    en: "Speed With Substance",
    bm: "Kelajuan Dengan Kandungan",
  },
  aboutVal3Desc: {
    en: "We move fast, but never at the expense of quality. Our proposals are ready in 3 days and our work is built to last.",
    bm: "Kami bergerak pantas, tetapi tidak pernah mengorbankan kualiti. Cadangan kami siap dalam 3 hari dan kerja kami dibina untuk bertahan.",
  },
  aboutVal4Title: {
    en: "Proudly Local",
    bm: "Bangga Tempatan",
  },
  aboutVal4Desc: {
    en: "We understand the Malaysian business landscape — the regulations, the culture, and the unique opportunities here.",
    bm: "Kami memahami landskap perniagaan Malaysia — peraturan, budaya, dan peluang unik di sini.",
  },
  aboutFounderEyebrow: {
    en: "A note from the CEO",
    bm: "Catatan daripada CEO",
  },
  aboutFounderTitle: {
    en: "Why I Started Duta Integra",
    bm: "Mengapa Duta Integra ditubuhkan",
  },
  aboutFounderP1: {
    en: "I spent years watching capable Malaysian businesses lose time and money to technology that was chosen for them rather than with them. Long contracts, unexplained invoices, and systems that quietly stopped working — because nobody was accountable once the deal was signed.",
    bm: "Saya menghabiskan bertahun-tahun melihat perniagaan Malaysia yang berkemampuan kehilangan masa dan wang kerana teknologi yang dipilih untuk mereka, bukan bersama mereka. Kontrak panjang, invois yang tidak dijelaskan, dan sistem yang senyap-senyap berhenti berfungsi — kerana tiada sesiapa bertanggungjawab selepas perjanjian ditandatangani.",
  },
  aboutFounderP2: {
    en: "Duta Integra exists to be the opposite: we say what we'd do ourselves, price it plainly, and stay on the hook. If something we built isn't working, that's our problem to fix — not yours to discover.",
    bm: "Duta Integra wujud untuk menjadi sebaliknya: kami katakan apa yang kami sendiri akan lakukan, letakkan harga secara jelas, dan terus bertanggungjawab. Jika sesuatu yang kami bina tidak berfungsi, itu masalah kami untuk dibaiki — bukan untuk anda temui sendiri.",
  },
  aboutFounderRole: {
    en: "CEO",
    bm: "CEO",
  },
  aboutCtaDesc: {
    en: "Whether you need a system built, your IT steadied, or a straight answer about where to start — we're happy to talk it through.",
    bm: "Sama ada anda perlukan sistem dibina, IT anda distabilkan, atau jawapan jujur tentang dari mana hendak bermula — kami sedia berbincang.",
  },
  aboutCtaTitle: {
    en: "Want to Know More?",
    bm: "Mahu Tahu Lebih Lanjut?",
  },
  aboutCtaBtn1: {
    en: "Get in Touch",
    bm: "Hubungi Kami",
  },
  aboutCtaBtn2: {
    en: "Explore Services →",
    bm: "Terokai Perkhidmatan →",
  },
  priceHeroLabel: {
    en: "AI Operations for Malaysian SMEs",
    bm: "Operasi AI untuk SME Malaysia",
  },
  priceHeroTitle: {
    en: "Automate the admin work slowing your team down.",
    bm: "Automasi kerja admin yang memperlahankan pasukan anda.",
  },
  priceHeroDesc: {
    en: "Duta Integra sets up, runs, and improves AI workflows for WhatsApp, email, CRM, and daily operations — from RM690/month, with no lock-in.",
    bm: "Duta Integra menyediakan, menjalankan, dan meningkatkan aliran kerja AI untuk WhatsApp, emel, CRM, dan operasi harian — daripada RM690/bulan, tanpa pengikatan.",
  },
  priceManagedEyebrow: {
    en: "Plans",
    bm: "Pelan",
  },
  priceManagedTitle: {
    en: "Pick a plan. Start with one workflow.",
    bm: "Pilih pelan. Mulakan dengan satu aliran kerja.",
  },
  priceManagedSub: {
    en: "Setup fees and usage limits are shown up front — so there are no surprises later.",
    bm: "Yuran pemasangan dan had penggunaan dipaparkan awal — supaya tiada kejutan kemudian.",
  },
  priceBadge: {
    en: "Most popular",
    bm: "Paling popular",
  },
  priceBestForLabel: {
    en: "Best for:",
    bm: "Sesuai untuk:",
  },

  /* ── DutaConnect: standalone pilot, then a managed-IT add-on ──── */

  priceConnectEyebrow: {
    en: "DutaConnect — WhatsApp lead follow-up",
    bm: "DutaConnect — susulan lead WhatsApp",
  },
  priceConnectTitle: {
    en: "Start with the pilot, not a subscription",
    bm: "Mulakan dengan pilot, bukan langganan",
  },
  priceConnectSub: {
    en: "RM999 buys one measured 30-day pilot on a single workflow — no managed IT plan needed to book it. Continuing afterwards is RM1,199/month, as an add-on to an active managed IT plan.",
    bm: "RM999 untuk satu pilot 30 hari yang diukur pada satu aliran kerja — tidak perlu pelan IT terurus untuk menempahnya. Penerusan selepas itu ialah RM1,199/bulan, sebagai tambahan kepada pelan IT terurus yang aktif.",
  },
  priceConnectPilotName: {
    en: "30-day pilot",
    bm: "Pilot 30 hari",
  },
  priceConnectPilotNote: {
    en: "One-off. Credited to your first ongoing month if you continue. Nothing renews by itself.",
    bm: "Bayaran sekali. Dikreditkan ke bulan berterusan pertama anda jika anda terus. Tiada apa yang disambung sendiri.",
  },
  priceConnectOngoingName: {
    en: "After the pilot",
    bm: "Selepas pilot",
  },
  priceConnectOngoingNote: {
    en: "Add-on to an active managed IT plan. Month to month — pause or stop anytime, no lock-in.",
    bm: "Tambahan kepada pelan IT terurus yang aktif. Bulan ke bulan — jeda atau berhenti sebarang masa, tiada penguncian.",
  },
  priceConnectF1: {
    en: "Every enquiry captured into one pipeline, tagged with the funnel that produced it",
    bm: "Setiap tanya balas dirakam dalam satu saluran, ditanda dengan corong yang menghasilkannya",
  },
  priceConnectF2: {
    en: "A triage rulebook agreed in week one — budget, urgency, deal size",
    bm: "Buku aturan triage dipersetujui pada minggu pertama — bajet, desakan, nilai urus niaga",
  },
  priceConnectF3: {
    en: "Follow-up drafts for your number, sent only after a person approves them",
    bm: "Draf susulan untuk nombor anda, dihantar hanya selepas seseorang meluluskannya",
  },
  priceConnectF4: {
    en: "Open, answered and converted times recorded against each lead",
    bm: "Masa dibuka, dijawab dan ditukar direkodkan pada setiap lead",
  },
  priceConnectF5: {
    en: "Baseline versus pilot report at day 30, read together with you",
    bm: "Laporan garis dasar berbanding pilot pada hari ke-30, dibaca bersama anda",
  },
  priceConnectUsage: {
    en: "Meta charges WhatsApp per message from 1 Oct 2026: service replies on your own number are billed after 1,000 free each month. That fee goes straight to Meta — we add no markup.",
    bm: "Meta mengenakan caj WhatsApp setiap mesej mulai 1 Okt 2026: balasan perkhidmatan pada nombor anda sendiri dicaj selepas 1,000 percuma setiap bulan. Caj itu terus kepada Meta — kami tiada tambahan margin.",
  },
  priceConnectCta: {
    en: "Book the pilot",
    bm: "Tempah pilot",
  },
  priceAiStarterName: {
    en: "AI Starter",
    bm: "AI Permulaan",
  },
  priceAiStarterTag: {
    en: "For SMEs that want to automate one repetitive task.",
    bm: "Untuk SME yang mahu mengautomasi satu tugas berulang.",
  },
  priceAiStarterSetup: {
    en: "No setup fee — template-based setup included.",
    bm: "Tiada yuran pemasangan — pemasangan berasaskan templat disertakan.",
  },
  priceAiStarterF1: {
    en: "1 managed AI workflow",
    bm: "1 aliran kerja AI terurus",
  },
  priceAiStarterF2: {
    en: "1 standard integration: WhatsApp, Google Sheets, Gmail, Microsoft 365, or form tool",
    bm: "1 integrasi standard: WhatsApp, Google Sheets, Gmail, Microsoft 365, atau alat borang",
  },
  priceAiStarterF3: {
    en: "Up to 500 AI requests/month",
    bm: "Sehingga 500 permintaan AI/bulan",
  },
  priceAiStarterF4: {
    en: "Monthly monitoring and basic fixes",
    bm: "Pemantauan bulanan dan pembaikan asas",
  },
  priceAiStarterF5: {
    en: "Up to 30 minutes of small changes/month",
    bm: "Sehingga 30 minit perubahan kecil/bulan",
  },
  priceAiStarterF6: {
    en: "Monthly usage summary",
    bm: "Ringkasan penggunaan bulanan",
  },
  priceAiStarterF7: {
    en: "Template-based setup included",
    bm: "Pemasangan berasaskan templat disertakan",
  },
  priceAiStarterBest: {
    en: "lead capture, enquiry replies, quotation requests, appointment reminders, and simple data entry.",
    bm: "rakaman prospek, balasan pertanyaan, permintaan sebut harga, peringatan temu janji, dan kemasukan data ringkas.",
  },
  priceAiStarterCta: {
    en: "Start with AI Starter",
    bm: "Mula dengan AI Permulaan",
  },
  priceAiGrowthName: {
    en: "AI Growth",
    bm: "AI Pertumbuhan",
  },
  priceAiGrowthTag: {
    en: "For growing teams that need WhatsApp, CRM, email, and staff workflows connected.",
    bm: "Untuk pasukan yang berkembang dan perlu menyambung WhatsApp, CRM, emel, dan aliran kerja staf.",
  },
  priceAiGrowthSetup: {
    en: "One-time setup: RM1,500",
    bm: "Pemasangan sekali: RM1,500",
  },
  priceAiGrowthF1: {
    en: "2 managed AI workflows",
    bm: "2 aliran kerja AI terurus",
  },
  priceAiGrowthF2: {
    en: "Up to 3 integrations",
    bm: "Sehingga 3 integrasi",
  },
  priceAiGrowthF3: {
    en: "Up to 2,000 AI requests/month",
    bm: "Sehingga 2,000 permintaan AI/bulan",
  },
  priceAiGrowthF4: {
    en: "WhatsApp, CRM, email, and spreadsheet automation",
    bm: "Automasi WhatsApp, CRM, emel, dan hamparan",
  },
  priceAiGrowthF5: {
    en: "Human approval step for important customer or finance actions",
    bm: "Langung kelulusan manusia untuk tindakan pelanggan atau kewangan penting",
  },
  priceAiGrowthF6: {
    en: "Monthly optimisation and exception review",
    bm: "Pengoptimuman bulanan dan semakan pengecualian",
  },
  priceAiGrowthF7: {
    en: "Up to 90 minutes of changes/month",
    bm: "Sehingga 90 minit perubahan/bulan",
  },
  priceAiGrowthF8: {
    en: "Monthly performance report",
    bm: "Laporan prestasi bulanan",
  },
  priceAiGrowthBest: {
    en: "sales follow-up, quotation drafting, invoice chasing, customer-support triage, and internal reporting.",
    bm: "susulan jualan, draf sebut harga, penagihan invois, triaj sokongan pelanggan, dan pelaporan dalaman.",
  },
  priceAiGrowthCta: {
    en: "Choose AI Growth",
    bm: "Pilih AI Pertumbuhan",
  },
  priceAiOpsName: {
    en: "AI Operations",
    bm: "AI Operasi",
  },
  priceAiOpsTag: {
    en: "For process-heavy SMEs that need AI-assisted operations with controls and reporting.",
    bm: "Untuk SME sarat proses yang memerlukan operasi berbantu AI dengan kawalan dan pelaporan.",
  },
  priceAiOpsSetup: {
    en: "One-time setup: RM3,500",
    bm: "Pemasangan sekali: RM3,500",
  },
  priceAiOpsF1: {
    en: "3 managed AI workflows",
    bm: "3 aliran kerja AI terurus",
  },
  priceAiOpsF2: {
    en: "1 AI assistant with your business knowledge base",
    bm: "1 pembantu AI dengan pangkalan pengetahuan perniagaan anda",
  },
  priceAiOpsF3: {
    en: "Up to 5,000 AI requests/month",
    bm: "Sehingga 5,000 permintaan AI/bulan",
  },
  priceAiOpsF4: {
    en: "Approval workflows, access controls, and activity logs",
    bm: "Aliran kerja kelulusan, kawalan akses, dan log aktiviti",
  },
  priceAiOpsF5: {
    en: "Dashboard for volume, exceptions, approvals, and time saved",
    bm: "Papan pemuka untuk isipadu, pengecualian, kelulusan, dan masa dijimatkan",
  },
  priceAiOpsF6: {
    en: "Monthly optimisation and quarterly review",
    bm: "Pengoptimuman bulanan dan semakan suku tahunan",
  },
  priceAiOpsF7: {
    en: "Up to 3 hours of changes/month",
    bm: "Sehingga 3 jam perubahan/bulan",
  },
  priceAiOpsF8: {
    en: "PDPA-aware data-handling practices",
    bm: "Amatan pemprosesan data sedar PDPA",
  },
  priceAiOpsBest: {
    en: "operations, finance, customer support, and multi-system workflows.",
    bm: "operasi, kewangan, sokongan pelanggan, dan aliran kerja berbilang sistem.",
  },
  priceAiOpsCta: {
    en: "Book an AI Operations Consultation",
    bm: "Tempah Perundingan AI Operasi",
  },
  priceIncludedTitle: {
    en: "What’s included in every plan",
    bm: "Apa yang disertakan dalam setiap pelan",
  },
  priceIncluded1: {
    en: "Malaysian-based support",
    bm: "Sokongan berpangkalan di Malaysia",
  },
  priceIncluded2: {
    en: "Month-to-month subscription; no lock-in",
    bm: "Langganan bulan ke bulan; tiada pengikatan",
  },
  priceIncluded3: {
    en: "Workflow monitoring and basic maintenance",
    bm: "Pemantauan aliran kerja dan penyelenggaraan asas",
  },
  priceIncluded4: {
    en: "Documentation and handover",
    bm: "Dokumentasi dan serahan",
  },
  priceIncluded5: {
    en: "Clear usage limits — no surprise AI bills",
    bm: "Had penggunaan yang jelas — tiada bil AI mengejut",
  },
  priceIncluded6: {
    en: "Third-party software, WhatsApp Business API, cloud hosting, and AI model usage billed separately where applicable",
    bm: "Perisian pihak ketiga, WhatsApp Business API, hosting awan, dan penggunaan model AI dicaj berasingan jika berkenaan",
  },
  priceFaqTitle: {
    en: "Common questions",
    bm: "Soalan lazim",
  },
  priceFaq1Q: {
    en: "Is there a contract?",
    bm: "Adakah kontrak?",
  },
  priceFaq1A: {
    en: "No. Plans are month-to-month with 30 days’ notice to cancel.",
    bm: "Tiada. Pelan adalah bulan ke bulan dengan notis 30 hari untuk batal.",
  },
  priceFaq2Q: {
    en: "Do I need to buy AI tools separately?",
    bm: "Perlu kah saya beli alat AI berasingan?",
  },
  priceFaq2A: {
    en: "Sometimes. Your plan includes Duta Integra’s setup, management, and support. Third-party tools, WhatsApp Business API, cloud hosting, and AI usage above your allowance are billed separately.",
    bm: "Kadang-kadang. Pelan anda termasuk pemasangan, pengurusan, dan sokongan Duta Integra. Alat pihak ketiga, WhatsApp Business API, hosting awan, dan penggunaan AI melebihi elaun anda dicaj berasingan.",
  },
  priceFaq3Q: {
    en: "Can I upgrade later?",
    bm: "Bolehkah saya naik taraf kemudian?",
  },
  priceFaq3A: {
    en: "Yes. Most clients start with AI Starter or AI Growth, prove the workflow works, then add more workflows.",
    bm: "Ya. Kebanyakan pelanggan bermula dengan AI Permulaan atau AI Pertumbuhan, membuktikan aliran kerja berkesan, kemudian menambah lebih banyak aliran kerja.",
  },
  priceFaq4Q: {
    en: "What if I need more changes?",
    bm: "Bagaimana jika saya perlukan lebih banyak perubahan?",
  },
  priceFaq4A: {
    en: "Additional changes are RM250/hour, or we can add them to next month’s allowance if they are minor.",
    bm: "Perubahan tambahan ialah RM250/jam, atau kami boleh menambahnya kepada elaun bulan berikutnya jika ia kecil.",
  },
  priceFaq5Q: {
    en: "Will AI send messages to customers automatically?",
    bm: "Akan AI menghantar mesej kepada pelanggan secara automatik?",
  },
  priceFaq5A: {
    en: "Only if you approve that workflow. For customer-facing or financial tasks, we recommend a human approval step.",
    bm: "Hanya jika anda meluluskan aliran kerja itu. Untuk tugas berhadapan pelanggan atau kewangan, kami mengesyorkan langkah kelulusan manusia.",
  },
  opsHeroBtn1: {
    en: "Book My Free AI Audit",
    bm: "Tempah Audit AI Percuma Saya",
  },
  opsHeroBtn2: {
    en: "See Plans & Pricing",
    bm: "Lihat Pelan & Harga",
  },
  opsHeroTrust: {
    en: "Month-to-month · Malaysian-based support · Clear usage limits",
    bm: "Bulan ke bulan · Sokongan berpangkalan di Malaysia · Had penggunaan yang jelas",
  },
  opsProofLead: {
    en: "Trusted by Malaysian SMEs for managed IT, automation, and AI operations.",
    bm: "Dipercayai oleh SME Malaysia untuk IT terurus, automasi, dan operasi AI.",
  },
  opsProofMeta: {
    en: "Cyberjaya-based · Malaysian-owned · Month-to-month engagements",
    bm: "Beribu pejabat di Cyberjaya · Dimiliki Malaysia · Perjanjian bulan ke bulan",
  },
  opsProblemTitle: {
    en: "Still managing your business through WhatsApp, spreadsheets, and guesswork?",
    bm: "Masih mengurus perniagaan anda melalui WhatsApp, hamparan, dan agak-agak?",
  },
  opsProblemSub: {
    en: "Most SMEs do not need more software. They need their existing tools to work together.",
    bm: "Kebanyakan SME tidak memerlukan lebih banyak perisian. Mereka perlukan alat sedia ada untuk berfungsi bersama.",
  },
  opsProblemP1: {
    en: "Leads arrive on WhatsApp but are not followed up consistently.",
    bm: "Prospek tiba di WhatsApp tetapi tidak disusuli secara konsisten.",
  },
  opsProblemP2: {
    en: "Staff copy details from messages into spreadsheets and CRMs.",
    bm: "Staf menyalin butiran daripada mesej ke dalam hamparan dan CRM.",
  },
  opsProblemP3: {
    en: "Quotations, invoices, and reminders take hours each week.",
    bm: "Sebut harga, invois, dan peringatan mengambil masa berjam-jam setiap minggu.",
  },
  opsProblemP4: {
    en: "Nobody knows which enquiries were missed or which tasks are overdue.",
    bm: "Tiada yang tahu pertanyaan mana yang terlepas atau tugas mana yang lewat.",
  },
  opsProblemP5: {
    en: "AI tools are available, but nobody has time to set them up properly.",
    bm: "Alat AI tersedia, tetapi tiada siapa mempunyai masa untuk menyediakannya dengan betul.",
  },
  opsProblemClose: {
    en: "Duta Integra turns those disconnected steps into managed, measurable workflows.",
    bm: "Duta Integra menukar langkah-langkah berselerak itu menjadi aliran kerja terurus dan boleh diukur.",
  },
  opsBenefitsEyebrow: {
    en: "What you get with Duta Integra",
    bm: "Apa yang anda dapat bersama Duta Integra",
  },
  opsBenefitsLead: {
    en: "We do not just give you AI tools. We design, connect, monitor, and improve the workflows your team uses every day.",
    bm: "Kami bukan sekadar memberi alat AI. Kami mereka bentuk, sambung, pantau, dan tingkatkan aliran kerja yang pasukan anda guna setiap hari.",
  },
  opsResultLabel: {
    en: "Result:",
    bm: "Keputusan:",
  },
  opsOutcomeLabel: {
    en: "Outcome:",
    bm: "Keputusan:",
  },
  opsF1Title: {
    en: "Respond to leads faster",
    bm: "Respons kepada prospek dengan lebih pantas",
  },
  opsF1Tag: {
    en: "Never miss a WhatsApp enquiry again.",
    bm: "Tidak lagi terlepas pertanyaan WhatsApp.",
  },
  opsF1Desc: {
    en: "We connect WhatsApp, forms, email, and your CRM so new enquiries are captured, acknowledged, and routed to the right person automatically.",
    bm: "Kami menyambung WhatsApp, borang, emel, dan CRM anda supaya pertanyaan baharu dirakam, diakui, dan dilencongan kepada orang yang betul secara automatik.",
  },
  opsF1B1: { en: "Instant acknowledgement for new leads", bm: "Pengakuan segera untuk prospek baharu" },
  opsF1B2: { en: "AI-assisted replies based on your business information", bm: "Balasan berbantu AI berdasarkan maklumat perniagaan anda" },
  opsF1B3: { en: "Automatic lead capture into Google Sheets or your CRM", bm: "Rakaman prospek automatik ke Google Sheets atau CRM anda" },
  opsF1B4: { en: "Follow-up reminders when a prospect goes quiet", bm: "Peringatan susulan apabila prospek diam" },
  opsF1B5: { en: "Human handover for complex or sensitive enquiries", bm: "Serahan manusia untuk pertanyaan kompleks atau sensitif" },
  opsF1Result: { en: "Faster first response and fewer leads lost in inboxes.", bm: "Respons pertama lebih pantas dan kurang prospek hilang dalam peti masuk." },
  opsF2Title: { en: "Remove repetitive admin work", bm: "Hilangkan kerja admin berulang" },
  opsF2Tag: { en: "Let AI handle the tasks nobody enjoys.", bm: "Biarkan AI menangani tugas yang tiada siapa suka." },
  opsF2Desc: { en: "We automate repetitive processes such as quotation preparation, invoice chasing, appointment reminders, document filing, and weekly reporting.", bm: "Kami mengautomasi proses berulang seperti penyediaan sebut harga, penagihan invois, peringatan temu janji, pemfailan dokumen, dan pelaporan mingguan." },
  opsF2B1: { en: "AI-drafted quotations and follow-up messages", bm: "Sebut harga dan mesej susulan draf AI" },
  opsF2B2: { en: "Invoice and payment reminders", bm: "Peringatan invois dan pembayaran" },
  opsF2B3: { en: "Appointment confirmations and reminders", bm: "Pengesahan dan peringatan temu janji" },
  opsF2B4: { en: "Automatic document organisation", bm: "Penyusunan dokumen automatik" },
  opsF2B5: { en: "Weekly operations and sales summaries", bm: "Ringkasan operasi dan jualan mingguan" },
  opsF2Result: { en: "Your team spends less time copying, checking, and chasing—and more time serving customers.", bm: "Pasukan anda kurang masa menyalin, menyemak, dan menagih—dan lebih masa melayani pelanggan." },
  opsF3Title: { en: "Keep a human in control", bm: "Kekalkan manusia sebagai pengawal" },
  opsF3Tag: { en: "AI assists your team. It does not replace your judgement.", bm: "AI membantu pasukan anda. Ia tidak menggantikan penilaian anda." },
  opsF3Desc: { en: "For customer-facing, financial, or high-value decisions, we build approval steps so staff review AI output before anything is sent.", bm: "Untuk keputusan berhadapan pelanggan, kewangan, atau bernilai tinggi, kami bina langkah kelulusan supaya staf menyemak output AI sebelum apa-apa dihantar." },
  opsF3B1: { en: "Staff approval before quotations or customer replies", bm: "Kelulusan staf sebelum sebut harga atau balasan pelanggan" },
  opsF3B2: { en: "Clear escalation rules for exceptions", bm: "Peraturan eskelasi yang jelas untuk pengecualian" },
  opsF3B3: { en: "Access controls and activity logs", bm: "Kawalan akses dan log aktiviti" },
  opsF3B4: { en: "Role-based permissions", bm: "Kebenaran berasaskan peranan" },
  opsF3B5: { en: "PDPA-aware data-handling practices", bm: "Amatan pemprosesan data sedar PDPA" },
  opsF3Result: { en: "You gain speed without losing control over quality, compliance, or customer trust.", bm: "Anda peroleh kelajuan tanpa kehilangan kawalan terhadap kualiti, pematuhan, atau kepercayaan pelanggan." },
  opsF4Title: { en: "Connect the tools you already use", bm: "Sambung alat yang sudah anda guna" },
  opsF4Tag: { en: "No need to replace your whole system.", bm: "Tidak perlu menggantikan seluruh sistem anda." },
  opsF4Desc: { en: "We work with the tools Malaysian SMEs already rely on, connecting them into practical workflows.", bm: "Kami bekerja dengan alat yang sudah digunapakai SME Malaysia, menyambungkannya menjadi aliran kerja praktikal." },
  opsF4B1: { en: "WhatsApp Business", bm: "WhatsApp Business" },
  opsF4B2: { en: "Google Workspace and Microsoft 365", bm: "Google Workspace dan Microsoft 365" },
  opsF4B3: { en: "Google Sheets and Excel", bm: "Google Sheets dan Excel" },
  opsF4B4: { en: "CRMs and lead forms", bm: "CRM dan borang prospek" },
  opsF4B5: { en: "Email, calendars, and cloud storage", bm: "Emel, kalendar, dan storan awan" },
  opsF4Result: { en: "Your existing systems start working together instead of creating more manual work.", bm: "Sistem sedia ada anda mula berfungsi bersama dan bukan mencipta lebih banyak kerja manual." },
  opsF5Title: { en: "See what is working", bm: "Lihat apa yang berkesan" },
  opsF5Tag: { en: "Know exactly what your AI workflows are doing.", bm: "Ketahuinya dengan tepat apa yang aliran kerja AI anda lakukan." },
  opsF5Desc: { en: "Each managed workflow includes simple reporting so you can see volume, response times, exceptions, and the work your team no longer handles manually.", bm: "Setiap aliran kerja terurus menyertakan pelaporan ringkas supaya anda boleh melihat isipadu, masa respons, pengecualian, dan kerja yang pasukan anda tidak lagi lakukan secara manual." },
  opsF5B1: { en: "Monthly workflow performance report", bm: "Laporan prestasi aliran kerja bulanan" },
  opsF5B2: { en: "Enquiry, quotation, or task volume tracking", bm: "Penjejakan isipadu pertanyaan, sebut harga, atau tugas" },
  opsF5B3: { en: "Exception and approval review", bm: "Semakan pengecualian dan kelulusan" },
  opsF5B4: { en: "Time-saving and response-time insights", bm: "Wawasan jimat masa dan masa respons" },
  opsF5B5: { en: "Recommendations for the next improvement", bm: "Cadangan untuk penambahbaikan seterusnya" },
  opsF5Result: { en: "You can decide whether to expand AI based on evidence, not hype.", bm: "Anda boleh memutuskan untuk mengembangkan AI berdasarkan bukti, bukan gimik." },
  opsF6Title: { en: "Predictable monthly pricing", bm: "Harga bulanan yang boleh dijangka" },
  opsF6Tag: { en: "Start small and scale only when it works.", bm: "Mulakan kecil dan kembangkan hanya apabila ia berkesan." },
  opsF6Desc: { en: "Choose a subscription based on the number of workflows and integrations you need. No large upfront project is required for standard setups.", bm: "Pilih langganan berdasarkan bilangan aliran kerja dan integrasi yang anda perlukan. Tiada projek besar di hadapan diperlukan untuk persediaan standard." },
  opsF6B1: { en: "Managed AI plans from RM690/month", bm: "Pelan AI terurus daripada RM690/bulan" },
  opsF6B2: { en: "Month-to-month, no lock-in", bm: "Bulan ke bulan, tiada pengikatan" },
  opsF6B3: { en: "Clear AI usage and message limits", bm: "Had penggunaan AI dan mesej yang jelas" },
  opsF6B4: { en: "Managed monitoring and support included", bm: "Pemantauan dan sokongan terurus disertakan" },
  opsF6B5: { en: "Optional setup fee only for custom integrations", bm: "Yuran pemasangan pilihan hanya untuk integrasi tersuai" },
  opsF6Result: { en: "A manageable operating cost instead of an unpredictable consulting bill.", bm: "Kos operasi yang boleh diurus dan bukan bil perundingan yang tidak menentu." },
  opsFlowEyebrow: {
    en: "See how it works",
    bm: "Lihat bagaimana ia berfungsi",
  },
  opsFlowTitle: {
    en: "From WhatsApp enquiry to follow-up—without manual copying",
    bm: "Daripada pertanyaan WhatsApp ke susulan—tanpa penyalinan manual",
  },
  opsFlowNote: {
    en: "This is an example of a managed sales workflow Duta Integra can set up for your business.",
    bm: "Ini contoh aliran kerja jualan terurus yang Duta Integra boleh sediakan untuk perniagaan anda.",
  },
  opsFlowN1: { en: "Customer sends WhatsApp enquiry", bm: "Pelanggan menghantar pertanyaan WhatsApp" },
  opsFlowN2: { en: "AI identifies the enquiry type", bm: "AI mengenal pasti jenis pertanyaan" },
  opsFlowN3: { en: "AI drafts a reply or quotation", bm: "AI mendraf balasan atau sebut harga" },
  opsFlowN4: { en: "Staff reviews and approves", bm: "Staf menyemak dan meluluskan" },
  opsFlowN5: { en: "Approved message sent to customer", bm: "Mesej yang diluluskan dihantar kepada pelanggan" },
  opsFlowN6: { en: "Lead saved to CRM / Google Sheet", bm: "Prospek disimpan ke CRM / Google Sheet" },
  opsFlowN7: { en: "Automatic follow-up reminder", bm: "Peringatan susulan automatik" },
  opsFlowWhatHappensTitle: { en: "What happens at each step", bm: "Apa yang berlaku pada setiap langkah" },
  opsFlowColStep: { en: "Step", bm: "Langkah" },
  opsFlowColWhat: { en: "What happens", bm: "Apa yang berlaku" },
  opsFlowColWho: { en: "Who controls it", bm: "Siapa mengawalnya" },
  opsStep1T: { en: "Enquiry received", bm: "Pertanyaan diterima" },
  opsStep1What: { en: "A customer messages your WhatsApp number or submits a form.", bm: "Pelanggan menghantar mesej ke nombor WhatsApp anda atau menghantar borang." },
  opsStep1Who: { en: "Customer", bm: "Pelanggan" },
  opsStep2T: { en: "AI understands the request", bm: "AI memahami permintaan" },
  opsStep2What: { en: "The workflow identifies whether it is a sales enquiry, support request, booking, or invoice query.", bm: "Aliran kerja mengenal pasti sama ada ia pertanyaan jualan, permintaan sokongan, tempahan, atau soalan invois." },
  opsStep2Who: { en: "AI", bm: "AI" },
  opsStep3T: { en: "AI prepares the next action", bm: "AI menyediakan tindakan seterusnya" },
  opsStep3What: { en: "It drafts a response, quotation, follow-up, or task using your approved business information.", bm: "Ia mendraf respons, sebut harga, susulan, atau tugas menggunakan maklumat perniagaan anda yang diluluskan." },
  opsStep3Who: { en: "AI", bm: "AI" },
  opsStep4T: { en: "Your team approves", bm: "Pasukan anda meluluskan" },
  opsStep4What: { en: "For customer-facing or financial actions, staff review before anything is sent.", bm: "Untuk tindakan berhadapan pelanggan atau kewangan, staf menyemak sebelum apa-apa dihantar." },
  opsStep4Who: { en: "Your team", bm: "Pasukan anda" },
  opsStep5T: { en: "System updates your records", bm: "Sistem mengemas kini rekod anda" },
  opsStep5What: { en: "The lead, enquiry, or task is saved in your CRM, Google Sheet, or chosen system.", bm: "Prospek, pertanyaan, atau tugas disimpan dalam CRM, Google Sheet, atau sistem pilihan anda." },
  opsStep5Who: { en: "Automation", bm: "Automasi" },
  opsStep6T: { en: "Follow-up is scheduled", bm: "Susulan dijadualkan" },
  opsStep6What: { en: "If the customer does not reply, the workflow creates a reminder or sends an approved follow-up.", bm: "Jika pelanggan tidak membalas, aliran kerja mencipta peringatan atau menghantar susulan yang diluluskan." },
  opsStep6Who: { en: "Automation", bm: "Automasi" },
  opsFlowResult: {
    en: "No enquiry gets lost, no quotation starts from a blank page, and your team spends less time retyping information.",
    bm: "Tiada pertanyaan hilang, tiada sebut harga bermula dari halaman kosong, dan pasukan anda kurang masa menaip semula maklumat.",
  },
  opsExamplesTitle: { en: "Three workflows we can manage", bm: "Tiga aliran kerja yang boleh kami urus" },
  opsEx1Title: { en: "Sales follow-up", bm: "Susulan jualan" },
  opsEx1For: { en: "For businesses that lose leads because replies are slow or inconsistent.", bm: "Untuk perniagaan yang kehilangan prospek kerana balasan lambat atau tidak konsisten." },
  opsEx1N1: { en: "New WhatsApp lead", bm: "Prospek WhatsApp baharu" },
  opsEx1N2: { en: "AI qualifies the enquiry", bm: "AI melayakkan pertanyaan" },
  opsEx1N3: { en: "Lead saved to CRM", bm: "Prospek disimpan ke CRM" },
  opsEx1N4: { en: "Salesperson notified", bm: "Jurujual diberitahu" },
  opsEx1N5: { en: "Follow-up reminder if no reply", bm: "Peringatan susulan jika tiada balasan" },
  opsEx1Out: { en: "Faster response and fewer missed opportunities.", bm: "Respons lebih pantas dan kurang peluang terlepas." },
  opsEx2Title: { en: "Quotation assistant", bm: "Pembantu sebut harga" },
  opsEx2For: { en: "For teams that repeatedly prepare similar quotations.", bm: "Untuk pasukan yang menyediakan sebut harga serupa berulang kali." },
  opsEx2N1: { en: "Customer requests a quote", bm: "Pelanggan meminta sebut harga" },
  opsEx2N2: { en: "AI extracts requirements", bm: "AI mengekstrak keperluan" },
  opsEx2N3: { en: "System checks product/service list", bm: "Sistem menyemak senarai produk/perkhidmatan" },
  opsEx2N4: { en: "AI drafts quotation", bm: "AI mendraf sebut harga" },
  opsEx2N5: { en: "Staff approves", bm: "Staf meluluskan" },
  opsEx2N6: { en: "Quotation sent and logged", bm: "Sebut harga dihantar dan dicatat" },
  opsEx2Out: { en: "Faster quotations with consistent pricing and fewer errors.", bm: "Sebut harga lebih pantas dengan harga konsisten dan kurang ralat." },
  opsEx3Title: { en: "Invoice and payment follow-up", bm: "Susulan invois dan pembayaran" },
  opsEx3For: { en: "For finance teams chasing invoices manually.", bm: "Untuk pasukan kewangan yang menagih invois secara manual." },
  opsEx3N1: { en: "Invoice issued or overdue", bm: "Invois dikeluarkan atau lewat" },
  opsEx3N2: { en: "System identifies status", bm: "Sistem mengenal pasti status" },
  opsEx3N3: { en: "AI drafts a polite reminder", bm: "AI mendraf peringatan sopan" },
  opsEx3N4: { en: "Staff approves", bm: "Staf meluluskan" },
  opsEx3N5: { en: "Reminder sent", bm: "Peringatan dihantar" },
  opsEx3N6: { en: "Payment status updated", bm: "Status pembayaran dikemas kini" },
  opsEx3Out: { en: "Less manual chasing and better cash-flow visibility.", bm: "Kurang penagihan manual dan keterlihatan aliran tunai yang lebih baik." },
  opsAppTitle: { en: "Human approval stays in your hands", bm: "Kelulusan manusia kekal di tangan anda" },
  opsAppLead: { en: "AI can draft, classify, organise, and remind—but your team decides what gets sent.", bm: "AI boleh mendraf, mengelasan, menyusun, dan mengingatkan—tetapi pasukan anda menentukan apa yang dihantar." },
  opsAppDesc: { en: "For sensitive workflows, we add an approval gate. This is especially useful for quotations, customer replies, payment reminders, refunds, and any action involving customer data.", bm: "Untuk aliran kerja sensitif, kami menambah gerbang kelulusan. Ini amat berguna untuk sebut harga, balasan pelanggan, peringatan pembayaran, bayaran balik, dan sebarang tindakan yang melibatkan data pelanggan." },
  opsAppN1: { en: "AI prepares action", bm: "AI menyediakan tindakan" },
  opsAppN2: { en: "Approval request sent to staff", bm: "Permintaan kelulusan dihantar ke staf" },
  opsAppN3: { en: "Staff approves or edits", bm: "Staf meluluskan atau menyunting" },
  opsAppN4: { en: "Action is released", bm: "Tindakan dilepaskan" },
  opsHowTitle: { en: "How to get started", bm: "Cara untuk bermula" },
  opsHow1Title: { en: "Book your free AI audit", bm: "Tempah audit AI percuma anda" },
  opsHow1Desc: { en: "We review one repetitive process in a 30-minute call and identify what can be automated, what should stay manual, and the expected benefit.", bm: "Kami menyemak satu proses berulang dalam panggilan 30 minit dan mengenal pasti apa yang boleh diautomasi, apa yang patut kekal manual, dan manfaat yang dijangka." },
  opsHow1Time: { en: "Your time: 30 minutes.", bm: "Masa anda: 30 minit." },
  opsHow2Title: { en: "Choose your workflow and plan", bm: "Pilih aliran kerja dan pelan anda" },
  opsHow2Desc: { en: "We recommend the most practical starting point, with a fixed monthly price, clear usage limits, and a defined scope.", bm: "Kami mengesyorkan titik mula paling praktikal, dengan harga bulanan tetap, had penggunaan yang jelas, dan skop yang ditentukan." },
  opsHow2Time: { en: "Your time: choose a plan and approve the workflow scope.", bm: "Masa anda: pilih pelan dan luluskan skop aliran kerja." },
  opsHow3Title: { en: "We build and connect it", bm: "Kami bina dan sambungkannya" },
  opsHow3Desc: { en: "Duta Integra configures the workflow, connects your approved tools, tests it with sample data, and trains your team.", bm: "Duta Integra mengonfigurasi aliran kerja, menyambung alat yang anda luluskan, mengujinya dengan data sampel, dan melatih pasukan anda." },
  opsHow3Time: { en: "Your time: provide access, examples, and feedback during testing.", bm: "Masa anda: berikan akses, contoh, dan maklum balas semasa ujian." },
  opsHow4Title: { en: "We launch, monitor, and improve", bm: "Kami lancarkan, pantau, dan tingkatkan" },
  opsHow4Desc: { en: "After go-live, we monitor the workflow, fix issues, review exceptions, and report the results each month.", bm: "Selepas ia beroperasi, kami memantau aliran kerja, membaiki isu, menyemak pengecualian, dan melaporkan keputusan setiap bulan." },
  opsHow4Time: { en: "Your time: review the monthly report and request improvements as needed.", bm: "Masa anda: semak laporan bulanan dan minta penambahbaikan jika perlu." },
  opsHowCta: { en: "Book My Free AI Audit", bm: "Tempah Audit AI Percuma Saya" },
  opsRiskTitle: { en: "Start with a free AI workflow audit", bm: "Mulakan dengan audit aliran kerja AI percuma" },
  opsRiskLead: { en: "In 30 minutes, we will:", bm: "Dalam 30 minit, kami akan:" },
  opsRisk1: { en: "Review one repetitive process.", bm: "Menyemak satu proses berulang." },
  opsRisk2: { en: "Identify whether AI or simple automation is appropriate.", bm: "Mengenal pasti sama ada AI atau automasi ringkas sesuai." },
  opsRisk3: { en: "Estimate the time and cost of manual handling.", bm: "Menganggarkan masa dan kos pengendalian manual." },
  opsRisk4: { en: "Recommend a fixed-scope starting point.", bm: "Mengesyorkan titik mula skop tetap." },
  opsRisk5: { en: "Tell you honestly if automation is not worth it yet.", bm: "Memberitahu anda dengan jujur jika automasi belum berbaloi." },
  opsRiskClose: { en: "No obligation. No lock-in. No generic sales pitch.", bm: "Tiada ikatan. Tiada penguncian. Tiada gimik jualan umum." },
  opsRiskCta: { en: "Book My Free AI Audit", bm: "Tempah Audit AI Percuma Saya" },
  opsCompareTitle: { en: "Why not hire, freelance, or DIY?", bm: "Mengapa bukan ambil pekerja, bebas, atau buat sendiri?" },
  opsCompareLead: { en: "How managed AI operations compares to the usual options.", bm: "Bagaimana operasi AI terurus dibandingkan dengan pilihan biasa." },
  opsCompareBestFor: { en: "Best for", bm: "Sesuai untuk" },
  opsCompareLimitation: { en: "Watch out", bm: "Perhatikan" },
  opsCmp1Opt: { en: "DIY AI tools", bm: "Alat AI buat sendiri" },
  opsCmp1Best: { en: "Experimenting", bm: "Bereksperimen" },
  opsCmp1Limit: { en: "You must design, integrate, monitor, and fix workflows yourself.", bm: "Anda harus mereka bentuk, integrasi, memantau, dan membaiki aliran kerja sendiri." },
  opsCmp2Opt: { en: "Freelancer", bm: "Pekerja bebas" },
  opsCmp2Best: { en: "A one-off build", bm: "Binaan sekali" },
  opsCmp2Limit: { en: "Ongoing support and business-context knowledge may be limited.", bm: "Sokongan berterusan dan pengetahuan konteks perniagaan mungkin terhad." },
  opsCmp3Opt: { en: "In-house AI hire", bm: "Pekerja AI dalaman" },
  opsCmp3Best: { en: "Larger companies", bm: "Syarikat lebih besar" },
  opsCmp3Limit: { en: "High salary, management burden, and slower time-to-value.", bm: "Gaji tinggi, beban pengurusan, dan masa ke nilai yang lebih lambat." },
  opsCmp4Opt: { en: "Duta Integra", bm: "Duta Integra" },
  opsCmp4Best: { en: "SMEs wanting managed results", bm: "SME yang mahu hasil terurus" },
  opsCmp4Limit: { en: "Fixed monthly subscription, managed delivery, local support, and measurable workflows.", bm: "Langganan bulanan tetap, penghantaran terurus, sokongan tempatan, dan aliran kerja boleh diukur." },
  opsDontTitle: { en: "We will not sell you AI for the sake of AI", bm: "Kami tidak akan menjual AI demi AI" },
  opsDont1: { en: "We will not automate a process with no measurable benefit.", bm: "Kami tidak akan mengautomasi proses tanpa manfaat yang boleh diukur." },
  opsDont2: { en: "We will not send customer messages without an approved workflow.", bm: "Kami tidak akan menghantar mesej pelanggan tanpa aliran kerja yang diluluskan." },
  opsDont3: { en: "We will not bundle hidden AI or software costs into your subscription.", bm: "Kami tidak akan menyembunyi kos AI atau perisian dalam langganan anda." },
  opsDont4: { en: "We will not recommend a complex custom build when a simple workflow will solve the problem.", bm: "Kami tidak akan mengesyorkan binaan tersuai kompleks apabila aliran kerja ringkas boleh menyelesaikan masalah." },
  opsDont5: { en: "We will not provide legal advice; we provide PDPA-aware operational support.", bm: "Kami tidak memberi nasihat undang-undang; kami memberi sokongan operasi sedar PDPA." },
  opsDontNote: { en: "This keeps our recommendations honest — and helps you start only where automation genuinely pays off.", bm: "Ini mengekalkan kejujuran cadangan kami — dan membantu anda bermula hanya di tempat automasi benar-benar berbaloi." },
  priceAddonEyebrow: {
    en: "Intelligent Enterprise Solutions",
    bm: "Penyelesaian Enterprise Pintar",
  },
  priceAddonTitle: {
    en: "AI Project Pricing",
    bm: "Harga Projek AI",
  },
  priceAddonSub: {
    en: "AI projects are quoted per engagement. Below are our typical starting prices.",
    bm: "Projek AI diberi sebut harga setiap penglibatan. Di bawah adalah harga permulaan tipikal kami.",
  },
  priceAddon1Title: {
    en: "AI Chatbot",
    bm: "Chatbot AI",
  },
  priceAddon1Desc: {
    en: "Custom chatbot for your website, WhatsApp, or internal use. Trained on your data.",
    bm: "Chatbot tersuai untuk laman web, WhatsApp, atau kegunaan dalaman anda. Dilatih pada data anda.",
  },
  priceAddon2Title: {
    en: "Process Automation",
    bm: "Automasi Proses",
  },
  priceAddon2Desc: {
    en: "Automate repetitive business workflows — data entry, approvals, reporting, and more.",
    bm: "Automasi aliran kerja perniagaan berulang — kemasukan data, kelulusan, pelaporan, dan banyak lagi.",
  },
  priceAddon3Title: {
    en: "ML Model Development",
    bm: "Pembangunan Model ML",
  },
  priceAddon3Desc: {
    en: "Custom machine learning models for prediction, classification, or recommendation.",
    bm: "Model pembelajaran mesin tersuai untuk ramalan, pengelasan, atau cadangan.",
  },
  priceAddon4Title: {
    en: "AI Integration",
    bm: "Integrasi AI",
  },
  priceAddon4Desc: {
    en: "Integrate AI tools like ChatGPT, vision APIs, or custom models into your existing systems.",
    bm: "Integrasikan alat AI seperti ChatGPT, API visi, atau model tersuai ke dalam sistem sedia ada anda.",
  },
  priceAddon5Title: {
    en: "Cloud Modernization",
    bm: "Modenisasi Awan",
  },
  priceAddon5Desc: {
    en: "Full cloud migration project — planning, execution, and post-migration support included.",
    bm: "Projek pemindahan awan penuh — perancangan, pelaksanaan, dan sokongan selepas pemindahan termasuk.",
  },
  priceAddon6Title: {
    en: "PDPA Compliance Audit",
    bm: "Audit Pematuhan PDPA",
  },
  priceAddon6Desc: {
    en: "Full audit plus policy documentation and staff training to ensure compliance.",
    bm: "Audit penuh ditambah dokumentasi dasar dan latihan kakitangan untuk memastikan pematuhan.",
  },
  priceCtaTitle: {
    en: "Your next productive hire may not be a person.",
    bm: "Perkerja produktif seterusnya anda mungkin bukan manusia.",
  },
  priceCtaDesc: {
    en: "Let Duta Integra run the AI workflows that handle repetitive admin—so your team can focus on customers, sales, and growth.",
    bm: "Biar Duta Integra menjalankan aliran kerja AI yang mengendalikan admin berulang—supaya pasukan anda dapat menumpu pada pelanggan, jualan, dan pertumbuhan.",
  },
  priceCtaBtn1: {
    en: "Book My Free AI Audit",
    bm: "Tempah Audit AI Percuma Saya",
  },
  priceCtaBtn2: {
    en: "Talk to Us",
    bm: "Hubungi Kami",
  },
  contactHeroLabel: {
    en: "Contact Us",
    bm: "Hubungi Kami",
  },
  contactHeroDesc: {
    en: "Tell us what you're working on. We'll come back with a straight answer and a clear next step — usually within one business day.",
    bm: "Beritahu kami apa yang sedang anda usahakan. Kami akan balas dengan jawapan jujur dan langkah seterusnya yang jelas — biasanya dalam satu hari bekerja.",
  },
  contactHeroTitle: {
    en: "Let's Start a Conversation",
    bm: "Mari Mulakan Perbualan",
  },
  contactWhatsappTitle: {
    en: "WhatsApp",
    bm: "WhatsApp",
  },
  contactWhatsappDesc: {
    en: "Fastest way to reach us — message us directly for a quick reply.",
    bm: "Cara terpantas untuk menghubungi kami — hantar mesej terus untuk balasan pantas.",
  },
  contactEmailTitle: {
    en: "Email",
    bm: "Emel",
  },
  contactEmailDesc: {
    en: "Prefer email? Send us the details and we'll respond in full.",
    bm: "Lebih suka emel? Hantar butiran kepada kami dan kami akan membalas dengan lengkap.",
  },
  contactHoursTitle: {
    en: "Business Hours",
    bm: "Waktu Perniagaan",
  },
  contactHoursDesc: {
    en: "Monday – Friday, 9am – 6pm MYT",
    bm: "Isnin – Jumaat, 9pagi – 6petang MYT",
  },
  contactAddressTitle: {
    en: "Office Location",
    bm: "Lokasi Pejabat",
  },
  contactAddress: {
    en: "Tamarind Suites, Cyberjaya, Selangor, Malaysia",
    bm: "Tamarind Suites, Cyberjaya, Selangor, Malaysia",
  },
  contactFormSub: {
    en: "Fill in the form below and we'll get back to you within one business day.",
    bm: "Isi borang di bawah dan kami akan menghubungi anda dalam satu hari bekerja.",
  },
  contactFullName: {
    en: "Full Name",
    bm: "Nama Penuh",
  },
  contactServicePlaceholder: {
    en: "Select a service...",
    bm: "Pilih perkhidmatan...",
  },
  contactService: {
    en: "What are you interested in?",
    bm: "Apa yang anda minati?",
  },
  contactServiceAi: {
    en: "AI Software Development",
    bm: "Pembangunan Perisian AI",
  },
  contactServiceManaged: {
    en: "Managed Infrastructure Services",
    bm: "Perkhidmatan Infrastruktur Diurus",
  },
  contactServiceCloud: {
    en: "Cloud Modernization",
    bm: "Modenisasi Awan",
  },
  contactServiceSecurity: {
    en: "Cyber Resilience & Governance",
    bm: "Ketahanan Siber & Tadbir Urus",
  },
  contactServiceDutaGuard: {
    en: "DutaGuard — Security & Compliance",
    bm: "DutaGuard — Keselamatan & Pematuhan",
  },
  contactServiceDutaSight: {
    en: "DutaSight — Analytics & BI",
    bm: "DutaSight — Analitik & BI",
  },
  contactServiceCustom: {
    en: "Custom / Multiple Services",
    bm: "Tersuai / Pelbagai Perkhidmatan",
  },
  contactMessage: {
    en: "Tell us about your business & needs",
    bm: "Ceritakan tentang perniagaan & keperluan anda",
  },
  contactMessagePlaceholder: {
    en: "What are you trying to solve? Share as much or as little as you like.",
    bm: "Apa yang ingin anda selesaikan? Kongsi sebanyak atau sedikit yang anda mahu.",
  },
  contactSending: {
    en: "Sending...",
    bm: "Menghantar...",
  },
  contactPrivacyNote: {
    en: "We'll only use your details to respond to this enquiry. No spam, no lists.",
    bm: "Kami hanya akan menggunakan butiran anda untuk membalas pertanyaan ini. Tiada spam, tiada senarai.",
  },
  contactInfoTitle: {
    en: "Get in Touch",
    bm: "Hubungi Kami",
  },
  contactOffice: {
    en: "Office Location",
    bm: "Lokasi Pejabat",
  },
  contactEmail: {
    en: "Email",
    bm: "Emel",
  },
  contactPhone: {
    en: "Phone / WhatsApp",
    bm: "Telefon / WhatsApp",
  },
  contactHours: {
    en: "Business Hours",
    bm: "Waktu Perniagaan",
  },
  contactHoursVal: {
    en: "Monday – Friday, 9am – 6pm MYT",
    bm: "Isnin – Jumaat, 9pagi – 6petang MYT",
  },
  contactFormTitle: {
    en: "Send Us a Message",
    bm: "Hantar Mesej Kepada Kami",
  },
  contactName: {
    en: "Full Name *",
    bm: "Nama Penuh *",
  },
  contactCompany: {
    en: "Company Name",
    bm: "Nama Syarikat",
  },
  contactEmailLabel: {
    en: "Email Address *",
    bm: "Alamat Emel *",
  },
  contactPhoneLabel: {
    en: "Phone / WhatsApp",
    bm: "Telefon / WhatsApp",
  },
  contactServiceLabel: {
    en: "What are you interested in? *",
    bm: "Apa yang anda berminat? *",
  },
  contactOptAudit: {
    en: "Free IT Audit",
    bm: "Audit IT Percuma",
  },
  contactOptCustom: {
    en: "Custom / Multiple Services",
    bm: "Tersuai / Pelbagai Perkhidmatan",
  },
  contactMessageLabel: {
    en: "Tell us about your business & needs",
    bm: "Ceritakan tentang perniagaan dan keperluan anda",
  },
  contactSubmit: {
    en: "Send Message →",
    bm: "Hantar Mesej →",
  },
  faqHeroLabel: {
    en: "FAQ",
    bm: "Soalan Lazim",
  },
  faqHeroTitle: {
    en: "No Jargon. Just Answers.",
    bm: "Tiada Jargon. Hanya Jawapan.",
  },
  faqHeroDesc: {
    en: "SME owners ask us the same handful of questions. Here they are, with straight answers — no sales pitch, no corporate fluff.",
    bm: "Pemilik SME bertanya soalan yang sama kepada kami. Berikut adalah jawapan langsung — tiada pitch jualan, tiada pukulan korporat.",
  },
  opsHeroLabel: {
    en: "DutaOps",
    bm: "DutaOps",
  },
  opsHeroTitle: {
    en: "Your IT, Run by AI",
    bm: "IT Anda, Dijalankan oleh AI",
  },
  opsHeroDesc: {
    en: "AI monitors your infrastructure 24/7, predicts failures before they happen, and resolves issues automatically — with a human approving every critical action.",
    bm: "AI memantau infrastruktur anda 24/7, meramalkan kegagalan sebelum ia berlaku, dan menyelesaikan isu secara automatik — dengan manusia meluluskan setiap tindakan kritikal.",
  },
  opsSeePricing: {
    en: "See Pricing",
    bm: "Lihat Harga",
  },
  opsHowItWorks: {
    en: "How It Works →",
    bm: "Cara Ia Berfungsi →",
  },
  opsFeedEyebrow: {
    en: "Live Feed",
    bm: "Suapan Langsung",
  },
  opsFeedSub: {
    en: "A real-time aggregate view of AI actions across all managed environments.",
    bm: "Pandangan agregat masa nyata tindakan AI merentasi semua persekitaran terurus.",
  },
  casesHeroTitle: {
    en: "Case Studies",
    bm: "Kajian Kes",
  },
  casesHeroDesc: {
    en: "Real results from real businesses. See how our managed IT services transform operations for Malaysian SMEs.",
    bm: "Keputusan sebenar dari perniagaan sebenar. Lihat bagaimana perkhidmatan IT terurus kami mengubah operasi untuk SME Malaysia.",
  },
  casesCtaTitle: {
    en: "Ready to transform your IT?",
    bm: "Bersedia mengubah IT anda?",
  },
  casesFindTier: {
    en: "Find Your Tier",
    bm: "Cari Pelan Anda",
  },
  casesConsult: {
    en: "Book a Consultation",
    bm: "Buat Temujanji",
  },
  calcHeroLabel: {
    en: "Savings Calculator",
    bm: "Kalkulator Jimat",
  },
  calcHeroTitle: {
    en: "How Much Can You Save?",
    bm: "Berapa Banyak Anda Boleh Jimat?",
  },
  calcTeamSize: {
    en: "Team size",
    bm: "Saiz pasukan",
  },
  calcHoursWeek: {
    en: "Manual IT/admin hours per week (total across team)",
    bm: "Jam IT/admin manual seminggu (jumlah merentasi pasukan)",
  },
  calcPainTitle: {
    en: "Your biggest pain points (optional — amplifies savings)",
    bm: "Titik sakit terbesar anda (pilihan — memperbesar penjimatan)",
  },
  calcBtn: {
    en: "Calculate Savings",
    bm: "Kira Jimat",
  },
  statsHeroLabel: {
    en: "Built by DI",
    bm: "Dibina oleh DI",
  },
  statsHeroTitle: {
    en: "Real Results, Real Numbers",
    bm: "Keputusan Sebenar, Nombor Sebenar",
  },
  statsHeroSub: {
    en: "No inflated metrics. No vanity dashboards. These are the actual numbers behind the IT and AI work we do for Malaysian SMEs — updated regularly.",
    bm: "Tiada metrik dimbesarkan. Tiada papan pemuka hiasan. Ini adalah nombor sebenar di sebalik kerja IT dan AI yang kami lakukan untuk SME Malaysia — dikemas kini secara berkala.",
  },
  statsWhyTitle: {
    en: "Why we show this",
    bm: "Mengapa kami tunjukkan ini",
  },
  statsWhyDesc: {
    en: "Malaysian SMEs deserve vendors who prove their value with numbers, not just promises. Every metric above reflects real work done for real clients — no inflated benchmarks.",
    bm: "SME Malaysia berhak mendapat vendor yang membuktikan nilai mereka dengan nombor, bukan sekadar janji. Setiap metrik di atas mencerminkan kerja sebenar yang dilakukan untuk pelanggan sebenar — tiada benchmark yang dimbesarkan.",
  },
  insightsHeroLabel: {
    en: "Insights",
    bm: "Pandangan",
  },
  insightsHeroTitle: {
    en: "From the Trenches",
    bm: "Dari Medan Perang",
  },
  insightsHeroSub: {
    en: "Practical IT strategy, AI automation tips, and compliance guidance — learned from real work with Malaysian SMEs.",
    bm: "Strategi IT praktikal, tips automasi AI, dan panduan pematuhan — dipelajari dari kerja sebenar dengan SME Malaysia.",
  },
  ftPrivacy: {
    en: "Privacy Policy",
    bm: "Dasar Privasi",
  },
  ftTos: {
    en: "Terms of Service",
    bm: "Syarat Perkhidmatan",
  },
  ftSla: {
    en: "SLA",
    bm: "SLA",
  },
  ftPdpa: {
    en: "PDPA Check",
    bm: "Semakan PDPA",
  },
  ftCopyright: {
    en: "© 2026 Duta Integra Solutions Sdn Bhd. All rights reserved.",
    bm: "© 2026 Duta Integra Solutions Sdn Bhd. Semua hak cipta terpelihara.",
  },

  // ---- WIREFRAME SECTIONS (DI_completeWF) ----

  // Trust badges under hero
  idxTrustBadge1: {
    en: "Local expertise in Malaysia",
    bm: "Kecekaran tempatan di Malaysia",
  },
  idxTrustBadge2: {
    en: "SME-focused and practical",
    bm: "Fokus SME dan praktikal",
  },
  idxTrustBadge3: {
    en: "People, process and technology",
    bm: "Orang, proses dan teknologi",
  },

  // Problem navigator — "What do you need help with?"
  idxNavigatorTitle: {
    en: "What do you need help with?",
    bm: "Apa yang anda perlukan bantuan?",
  },
  idxNavigatorSub: {
    en: "Choose a topic to see how we can help.",
    bm: "Pilih topik untuk melihat bagaimana kami boleh bantu.",
  },
  idxNavigator1Title: {
    en: "IT Support & Reliability",
    bm: "Sokongan IT & Kepercayaan",
  },
  idxNavigator1Desc: {
    en: "Keep your systems running with local helpdesk, network security, and maintenance.",
    bm: "Jaga sistem anda berjalan dengan sokongan helpdesk tempatan, keselamatan rangkaian, dan penyelenggaraan.",
  },
  idxNavigator2Title: {
    en: "Cybersecurity & PDPA",
    bm: "Keselamatan Siber & PDPA",
  },
  idxNavigator2Desc: {
    en: "Protect your data, meet compliance requirements, and defend against cyber threats.",
    bm: "Lindungi data anda, patuhi keperluan pematuhan, dan bertahan dari ancaman siber.",
  },
  idxNavigator3Title: {
    en: "Cloud Costs & Migration",
    bm: "Kos Awan & Pemindahan",
  },
  idxNavigator3Desc: {
    en: "Move to the cloud smoothly and optimise what you spend.",
    bm: "Pindah ke awan dengan lancar dan optimize apa yang anda belanja.",
  },
  idxNavigator4Title: {
    en: "Automate Repetitive Work",
    bm: "Automasi Kerja Berulang",
  },
  idxNavigator4Desc: {
    en: "Streamline manual workflows with AI so your team focuses on higher-value work.",
    bm: "Permudah aliran kerja manual dengan AI supaya pasukan anda fokus pada kerja bernilai lebih tinggi.",
  },

  // Case studies — "Real businesses. Real results."
  caseStudy1: {
    en: "Improved system uptime and reliability",
    bm: "Tingkatkan ketersediaan dan kepercayaan sistem",
  },
  caseStudy1Client: {
    en: "Manufacturing SME, Selangor",
    bm: "SME Pembuatan, Selangor",
  },
  caseStudy1Result: {
    en: "Verified outcome",
    bm: "Keputusan disahkan",
  },
  caseStudy2: {
    en: "Stronger security and PDPA readiness",
    bm: "Keselamatan yang lebih kuat dan kesediaan PDPA",
  },
  caseStudy2Client: {
    en: "Professional Services, Kuala Lumpur",
    bm: "Perkhidmatan Profesional, Kuala Lumpur",
  },
  caseStudy2Result: {
    en: "Verified outcome",
    bm: "Keputusan disahkan",
  },
  caseStudy3: {
    en: "Reduced cloud costs and improved efficiency",
    bm: "Kurangkan kos awan dan tingkatkan kecekapan",
  },
  caseStudy3Client: {
    en: "Retail & Distribution, Penang",
    bm: "Runcitan & Pengedaran, Pulau Pinang",
  },
  caseStudy3Result: {
    en: "Verified outcome",
    bm: "Keputusan disahkan",
  },

  // FAQ accordion
  faq1Question: {
    en: "Do you offer long-term contracts?",
    bm: "Adakah anda menawarkan kontrak jangka panjang?",
  },
  faq1Answer: {
    en: "No. All engagements are month-to-month with no lock-in. You can scale up, adjust, or stop at any time.",
    bm: "Tiada. Semua perkhidmatan adalah bulan ke bulan tanpa pengikatan. Anda boleh meningkatkan, menyesuaikan, atau menghentikan pada bila-bila masa.",
  },
  faq2Question: {
    en: "How long does implementation take?",
    bm: "Berapa masa pengambilalihan?",
  },
  faq2Answer: {
    en: "Most implementations are live within 2–4 weeks after the proposal is signed, depending on scope.",
    bm: "Sebarang pelaksanaan biasanya siap dalam 2–4 minggu selepas cadangan ditandatangani, bergantung kepada skop.",
  },
  faq3Question: {
    en: "How does pricing work?",
    bm: "Bagaimana harga berfungsi?",
  },
  faq3Answer: {
    en: "Transparent monthly retainers and fixed-price project scopes. No hidden fees — you know the cost before we start.",
    bm: "Retainer bulanan yang telus dan skop projek harga tetap. Tiada yuran tersembunyi — anda tahu kos sebelum kami mula.",
  },
  faq4Question: {
    en: "What kind of support do you provide?",
    bm: "Jenis sokongan apa yang anda berikan?",
  },
  faq4Answer: {
    en: "24/7 managed IT support with weekly check-ins, incident response, and ongoing optimisation included in every plan.",
    bm: "Sokongan IT terurus 24/7 dengan semakan mingguan, respons insiden, dan pengoptimuman berterusan termasuk dalam setiap pelan.",
  },
  faq5Question: {
    en: "Are you familiar with Malaysian compliance (PDPA, SST)?",
    bm: "Adakah anda familiar dengan pematuhan Malaysia (PDPA, SST)?",
  },
  faq5Answer: {
    en: "Yes. PDPA compliance audits, cybersecurity monitoring, and data protection policies are core to our managed IT services.",
    bm: "Ya. Audit pematuhan PDPA, pemantauan keselamatan siber, dan dasar perlindungan data adalah inti perkhidmatan IT terurus kami.",
  },
  faq6Question: {
    en: "Do you offer a free initial audit?",
    bm: "Adakah anda menawarkan audit awal percuma?",
  },
  faq6Answer: {
    en: "Yes. Book a free IT audit or AI readiness assessment — no obligation, no sales pressure.",
    bm: "Ya. Tempah audit IT percuma atau penilaian kesediaan AI — tanpa kewajipan, tanpa tekanan jualan.",
  },

  // "What you'll get" checklist under assessment CTA
  idxAssessmentGetTitle: {
    en: "What you'll get",
    bm: "Apa yang anda akan dapatkan",
  },
  idxAssessmentGet1: {
    en: "Review of your current IT setup",
    bm: "Semakan persediaan IT semasa anda",
  },
  idxAssessmentGet2: {
    en: "Key risks and opportunities identified",
    bm: "Risiko utama dan peluang dikenal pasti",
  },
  idxAssessmentGet3: {
    en: "Practical recommendations tailored to your business",
    bm: "Cadangan praktikal yang disesuaikan dengan perniagaan anda",
  },
  idxAssessmentGet4: {
    en: "No obligation, no hard sell",
    bm: "Tiada kewajipan, tanpa tekanan jualan",
  },
  // ---- CONVERSION FEATURES ----
  convBadgeA: {
    en: "🇲🇾 Time-Loss Audit — 2 min quiz",
    bm: "🇲🇾 Audit Kerugian Masa — Kuiz 2 minit",
  },
  convBadgeB: {
    en: "🇲🇾 Competitors already automating",
    bm: "🇲🇾 Pesaing sudah mengautomasi",
  },
  convHeroATitle: {
    en: "Your Team Wastes Hours",
    bm: "Pasukan Anda Membazir Berjam-jam",
  },
  convHeroAHighlight: {
    en: "on Tasks AI Can Do in Minutes",
    bm: "dalam Tugas yang AI Boleh Selesaikan dalam Minit",
  },
  convHeroBTitle: {
    en: "Your Competitors Automate.",
    bm: "Pesaing Anda Mengautomasi.",
  },
  convHeroBHighlight: {
    en: "While You Chase IT Issues",
    bm: "Sementara Anda Mengejar Isu IT",
  },
  convHeroADesc: {
    en: "Malaysian SMEs lose 12+ hours per employee weekly to manual IT admin, data entry, and repetitive workflows. Our AI audit reveals exactly where you're losing time and money.",
    bm: "SME Malaysia kehilangan 12+ jam setiap pekerja mingguan kepada admin IT manual, kemasukan data, dan aliran kerja berulang. Audit AI kami mendedahkan di mana anda kehilangan masa dan wang tepatnya.",
  },
  convHeroBDesc: {
    en: "Companies in your industry are already using AI to automate customer service, invoicing, and operations. The cost of doing nothing grows every quarter.",
    bm: "Syarikat dalam industri anda sudah menggunakan AI untuk mengautomasi perkhidmatan pelanggan, invois, dan operasi. Kos melakukan apa-apa meningkat setiap suku tahun.",
  },
  convHeroACta: {
    en: "Take the 2-Minute Quiz",
    bm: "Ambil Kuiz 2 Minit",
  },
  convHeroBCta: {
    en: "Find Your Automation Tier",
    bm: "Cari Tahap Automasi Anda",
  },
  convStat1: {
    en: "Happy Clients",
    bm: "Pelanggan Berpuas Hati",
  },
  convStat2: {
    en: "Revenue Saved for Clients",
    bm: "Pendapatan Jimat untuk Pelanggan",
  },
  convStat3: {
    en: "IT Response Time",
    bm: "Masa Respons IT",
  },
  impactCalcNote: {
    en: "Savings are estimates based on an assumed labour cost of RM 25/hour for Malaysian SMEs — enter your own rate in the leakage calculator. Revenue influenced is not revenue directly generated.",
    bm: "Jimatan ialah anggaran berdasarkan kos buruh anggaran RM25/jam untuk SME Malaysia — masukkan kadar anda sendiri dalam kalkulator kebocoran. Pendapatinya dipengaruhi bukan pendapatan yang dihasilkan secara langsung.",
  },
  convTrust1: {
    en: "saved for clients through automation",
    bm: "dijimatkan untuk pelanggan melalui automasi",
  },
  convTrust2: {
    en: "proposal turnaround",
    bm: "putaran cadangan",
  },
  convTrust3: {
    en: "lock-in contracts",
    bm: "kontrak pengikatan",
  },
  convWaTitle: {
    en: "Get Your Free AI Readiness Report",
    bm: "Dapatkan Laporan Kesediaan AI Percuma Anda",
  },
  convWaDesc: {
    en: "Enter your number — we'll send a personalised AI readiness snapshot to your WhatsApp in 60 seconds.",
    bm: "Masukkan nombor anda — kami akan menghantar snapshot kesediaan AI yang diperibadikan ke WhatsApp anda dalam 60 saat.",
  },
  convWaName: {
    en: "Name",
    bm: "Nama",
  },
  convWaPhone: {
    en: "WhatsApp Number",
    bm: "Nombor WhatsApp",
  },
  convWaCta: {
    en: "Send Me My Report on WhatsApp",
    bm: "Hantar Laporan Saya di WhatsApp",
  },
  convWaThanks: {
    en: "Report sent! Check your WhatsApp.",
    bm: "Laporan dihantar! Semak WhatsApp anda.",
  },
  convWaLink: {
    en: "Open WhatsApp →",
    bm: "Buka WhatsApp →",
  },
  convStickyTitle: {
    en: "Ready to stop losing money to IT inefficiency?",
    bm: "Bersedia berhenti kehilangan wang kerana ketidakcekapan IT?",
  },
  convStickySub: {
    en: "Take the 2-minute quiz — find your perfect tier.",
    bm: "Ambil kuiz 2 minit — cari pelan sempurna anda.",
  },
  convStickyWa: {
    en: "WhatsApp Us",
    bm: "WhatsApp Kami",
  },
  convStickyCta: {
    en: "Take the Quiz",
    bm: "Ambil Kuiz",
  },
  quizTitle: {
    en: "Run Your Free IT Audit",
    bm: "Jalankan Audit IT Percuma Anda",
  },
  quizDesc: {
    en: "3 quick questions to uncover where your IT is leaking money — and exactly how much you could save.",
    bm: "3 soalan pantas untuk dedahkan di mana IT anda bocor wang — dan berapa banyak anda boleh jimat.",
  },
  quizStart: {
    en: "Run Audit →",
    bm: "Jalankan Audit →",
  },
  quizContactInstead: {
    en: "Talk to a human instead",
    bm: "Bercakap dengan manusia",
  },
  quizStep: {
    en: "Step",
    bm: "Langkah",
  },
  quizBack: {
    en: "Back",
    bm: "Kembali",
  },
  quizQ1: {
    en: "How many people are on your team?",
    bm: "Berapa orang dalam pasukan anda?",
  },
  quizQ1A1: { en: "1–5", bm: "1–5" },
  quizQ1A2: { en: "6–20", bm: "6–20" },
  quizQ1A3: { en: "21–50", bm: "21–50" },
  quizQ1A4: { en: "50+", bm: "50+" },
  quizQ2: {
    en: "How do you currently handle IT?",
    bm: "Bagaimana anda uruskan IT sekarang?",
  },
  quizQ2A1: { en: "No dedicated IT", bm: "Tiada IT khusus" },
  quizQ2A2: { en: "Part-time / founder handles it", bm: "Separuh masa / pengasas uruskan" },
  quizQ2A3: { en: "Outsourced to vendor", bm: "Diserahkan kepada vendor" },
  quizQ2A4: { en: "In-house IT team", bm: "Pasukan IT sendiri" },
  quizQ3: {
    en: "What's your biggest IT pain point right now?",
    bm: "Apakah masalah IT terbesar anda sekarang?",
  },
  quizQ3A1: { en: "Spending too much / no ROI", bm: "Belanja terlalu / tiada pulangan" },
  quizQ3A2: { en: "Losing time to manual work", bm: "Masa hilang kerja manual" },
  quizQ3A3: { en: "Security / compliance gaps", bm: "Jurang keselamatan / pematuhan" },
  quizQ3A4: { en: "Can't scale fast enough", bm: "Tidak boleh berkembang cukup cepat" },
  quizAuditComplete: {
    en: "Audit Complete",
    bm: "Audit Selesai",
  },
  quizResStarterTitle: {
    en: "Foundation Tier",
    bm: "Peringkat Asas",
  },
  quizResStarterDesc: {
    en: "You're leaving money on the table. Your IT setup is fragile, undocumented, and creating hidden drag on growth — but the fix is straightforward.",
    bm: "Anda tinggalkan wang di atas meja. Persediaan IT anda rapuh, tidak didokumentasi, dan menjejaskan pertumbuhan — tetapi pembaikannya mudah.",
  },
  quizResStarterF1: {
    en: "Audit reveals exact cost of current IT gaps",
    bm: "Audit mendedahkan kos sebenar jurang IT semasa",
  },
  quizResStarterF2: {
    en: "Basic cloud migration saves 20–30% on infrastructure",
    bm: "Migrasi awan asas jimat 20–30% pada infrastruktur",
  },
  quizResStarterF3: {
    en: "PDPA compliance checklist — avoid RM 250k fines",
    bm: "Senarai semak pematuhan PDPA — elak denda RM 250k",
  },
  quizResGrowthTitle: {
    en: "Growth Tier",
    bm: "Peringkat Pertumbuhan",
  },
  quizResGrowthDesc: {
    en: "You're scaling fast but your IT hasn't kept up. Security gaps, undocumented processes, and tool sprawl are your biggest risks right now.",
    bm: "Anda berkembang pesat tetapi IT tidak mengikut. Jurang keselamatan, proses tidak didokumentasi, dan penggunaan alat berlebihan adalah risiko terbesar anda.",
  },
  quizResGrowthF1: {
    en: "Managed security — 24/7 monitoring for RM 2–5k/mo",
    bm: "Keselamatan terurus — pemantauan 24/7 untuk RM 2–5k/bln",
  },
  quizResGrowthF2: {
    en: "Cloud migration eliminates server downtime risk",
    bm: "Migrasi awan hapuskan risiko server down",
  },
  quizResGrowthF3: {
    en: "Process automation saves 15–25 hrs/week across team",
    bm: "Automasi proses jimat 15–25 jam/minggu untuk pasukan",
  },
  quizResGrowthF4: {
    en: "Vendor consolidation cuts tool costs 20–40%",
    bm: "Pengukuhan vendor potong kos alat 20–40%",
  },
  quizResEntTitle: {
    en: "AI Partner Tier",
    bm: "Peringkat Rakan AI",
  },
  quizResEntDesc: {
    en: "You're ready for AI-first operations. Your team has the scale and the pain points that AI automation solves fastest — this is where the biggest ROI lives.",
    bm: "Anda bersedia untuk operasi AI-utama. Pasukan anda mempunyai skala dan masalah yang AI selesaikan paling cepat — di sinilah ROI terbesar.",
  },
  quizResEntF1: {
    en: "AI automation saves 40–60% on repetitive tasks",
    bm: "Automasi AI jimat 40–60% pada tugas berulang",
  },
  quizResEntF2: {
    en: "Dedicated AI engineering — ROI positive in 3 months",
    bm: "Kejuruteraan AI khusus — ROI positif dalam 3 bulan",
  },
  quizResEntF3: {
    en: "Unified PDPA-compliant automation stack",
    bm: "Stack automasi pematuhan PDPA bersatu",
  },
  quizResEntF4: {
    en: "Custom dashboards + real-time ops visibility",
    bm: "Papan pemuka tersuai + keterlihatan operasi masa nyata",
  },
  quizResEntF5: {
    en: "Priority support with 4-hour SLA",
    bm: "Sokongan keutamaan dengan SLA 4 jam",
  },
  quizLeadTitle: {
    en: "Get your full audit report",
    bm: "Dapatkan laporan audit penuh anda",
  },
  quizLeadDesc: {
    en: "We'll email you the detailed findings, savings estimate, and recommended next steps.",
    bm: "Kami akan hantar e-mel penemuan terperinci, anggaran jimat, dan langkah seterusnya.",
  },
  quizLeadName: {
    en: "Name",
    bm: "Nama",
  },
  quizLeadPhone: {
    en: "Phone",
    bm: "Telefon",
  },
  quizLeadCta: {
    en: "Send Audit Report",
    bm: "Hantar Laporan Audit",
  },
  quizSkip: {
    en: "Skip for now",
    bm: "Langkau sekarang",
  },
  quizLeadThanks: {
    en: "Your audit report is on its way! Check your WhatsApp.",
    bm: "Laporan audit anda sedang dalam perjalanan! Semak WhatsApp anda.",
  },
  quizLeadWa: {
    en: "Chat with us on WhatsApp →",
    bm: "Bual dengan kami di WhatsApp →",
  },
  quizRetake: {
    en: "Retake Audit",
    bm: "Ambil Semula Audit",
  },
  quizContactUs: {
    en: "Book Free Audit Call",
    bm: "Tempah Panggilan Audit Percuma",
  },
  // ---- DUTAOS (product positioning) ----
  dutaosHeroBadge: {
    en: "🚀 Introducing DutaOS — Built in Cyberjaya for Malaysian SMEs",
    bm: "🚀 Memperkenalkan DutaOS — Dibina di Cyberjaya untuk SME Malaysia",
  },
  dutaosHeroTitle: {
    en: "DutaOS: The AI Operating System",
    bm: "DutaOS: Sistem Pengendalian AI",
  },
  dutaosHeroHighlight: {
    en: "for Malaysian SMEs.",
    bm: "untuk SME Malaysia.",
  },
  dutaosHeroDesc: {
    en: "Automate your sales pipeline, streamline daily operations, and ensure PDPA compliance — all in one unified, secure platform. Stop managing disjointed tools. Start growing.",
    bm: "Automasi saluran jualan anda, permudahkan operasi harian, dan pastikan pematuhan PDPA — semuanya dalam satu platform yang bersatu dan selamat. Berhenti mengurus alat yang berselerak. Mula berkembang.",
  },
  dutaosHeroCta1: {
    en: "Get Your Free AI Readiness Assessment",
    bm: "Dapatkan Penilaian Kesediaan AI Percuma",
  },
  dutaosHeroCta2: {
    en: "View DutaOS Modules",
    bm: "Lihat Modul DutaOS",
  },
  dutaosHeroWaMsg: {
    en: "Hi Duta Integra, I'd like a free AI Readiness Assessment.",
    bm: "Hai Duta Integra, saya ingin penilaian kesediaan AI percuma.",
  },
  dutaosModulesEyebrow: {
    en: "DutaOS Modules",
    bm: "Modul DutaOS",
  },
  dutaosModulesTitle: {
    en: "One Platform. Modular Pricing.",
    bm: "Satu Platform. Harga Modular.",
  },
  dutaosModulesSub: {
    en: "Start with one module and scale as you grow. Month-to-month, no lock-in. All prices in MYR.",
    bm: "Mulakan dengan satu modul dan berkembang mengikut keperluan. Bulan ke bulan, tiada pengikatan. Semua harga dalam MYR.",
  },
  dutaosFrom: {
    en: "From",
    bm: "Bermula",
  },
  dutaosPerMonth: {
    en: "/month",
    bm: "/bulan",
  },
  dutaosSaveBadge: {
    en: "Best Value · Save 27%",
    bm: "Nilai Terbaik · Jimat 27%",
  },
  dutaosConnectName: {
    en: "DutaOS Connect",
    bm: "DutaOS Connect",
  },
  dutaosConnectTag: {
    en: "Sales automation — capture, score, and follow up every lead automatically.",
    bm: "Automasi jualan — rakam, nilai, dan susul setiap prospek secara automatik.",
  },
  dutaosConnectF1: {
    en: "AI lead scoring (intent, budget, urgency, fit)",
    bm: "Penilaian prospek AI (niat, bajet, urgensi, kesesuaian)",
  },
  dutaosConnectF2: {
    en: "Automated WhatsApp follow-ups with a three-attempt cap",
    bm: "Susulan WhatsApp automatik dengan had tiga percubaan",
  },
  dutaosConnectF3: {
    en: "Human approval queue for quotations above RM10k",
    bm: "Baris kelulusan manusia untuk sebut harga melebihi RM10k",
  },
  dutaosConnectF4: {
    en: "Tenant isolation, RBAC & full audit trail",
    bm: "Pengasingan penyewa, RBAC & jejak audit penuh",
  },
  dutaosOpsName: {
    en: "DutaOS Ops",
    bm: "DutaOS Ops",
  },
  dutaosOpsTag: {
    en: "Workflow tracking — every job, resource, and bottleneck in real time.",
    bm: "Penjejakan aliran kerja — setiap kerja, sumber, dan kesesakan secara masa nyata.",
  },
  dutaosOpsF1: {
    en: "Real-time workflow & task tracking",
    bm: "Penjejakan aliran kerja & tugas masa nyata",
  },
  dutaosOpsF2: {
    en: "Resource allocation with AI suggestions",
    bm: "Peruntukan sumber dengan cadangan AI",
  },
  dutaosOpsF3: {
    en: "Automated reporting & daily business brief",
    bm: "Pelaporan automatik & taklimat perniagaan harian",
  },
  dutaosOpsF4: {
    en: "SLA management & escalation alerts",
    bm: "Pengurusan SLA & amaran eskalasi",
  },
  dutaosGovernName: {
    en: "DutaOS Govern",
    bm: "DutaOS Govern",
  },
  dutaosGovernTag: {
    en: "AI governance — run AI agents under PDPA-safe, human-approved control.",
    bm: "Tadbir urus AI — jalankan ejen AI di bawah kawalan selamat PDPA dengan kelulusan manusia.",
  },
  dutaosGovernF1: {
    en: "AI agent management (pause, resume, approve)",
    bm: "Pengurusan ejen AI (jeda, sambung, lulus)",
  },
  dutaosGovernF2: {
    en: "Human-in-the-loop approvals for risky actions",
    bm: "Kelulusan manusia untuk tindakan berisiko",
  },
  dutaosGovernF3: {
    en: "PII-safe routing to local AI models",
    bm: "Penghalaan selamat PII ke model AI tempatan",
  },
  dutaosGovernF4: {
    en: "Full audit log & compliance exports",
    bm: "Log audit penuh & eksport pematuhan",
  },
  dutaosBundleName: {
    en: "DutaOS Bundle",
    bm: "DutaOS Bundle",
  },
  dutaosBundleTag: {
    en: "The complete AI operating system for your business.",
    bm: "Sistem pengendalian AI lengkap untuk perniagaan anda.",
  },
  dutaosBundleF1: {
    en: "Everything in Connect, Ops & Govern",
    bm: "Semua dalam Connect, Ops & Govern",
  },
  dutaosBundleF2: {
    en: "Unified dashboard across all modules",
    bm: "Papan pemuka bersatu merentasi semua modul",
  },
  dutaosBundleF3: {
    en: "Priority support with 4-hour SLA",
    bm: "Sokongan keutamaan dengan SLA 4 jam",
  },
  dutaosBundleF4: {
    en: "Free monthly AI strategy call",
    bm: "Panggilan strategi AI bulanan percuma",
  },
  dutaosPlanCta: {
    en: "Get Started via WhatsApp",
    bm: "Mula Melalui WhatsApp",
  },
  dutaosPlanWaMsg: {
    en: "Hi Duta Integra, I'm interested in the {plan} plan. Can you share more details?",
    bm: "Hai Duta Integra, saya berminat dengan pelan {plan}. Boleh kongsi maklumat lanjut?",
  },
  dutaosCustomQuote: {
    en: "Need a custom setup? Book a free consultation →",
    bm: "Perlukan persediaan tersuai? Tempah perundingan percuma →",
  },
  dutaosProofEyebrow: {
    en: "Built for Malaysian Businesses",
    bm: "Dibina untuk Perniagaan Malaysia",
  },
  dutaosProofTitle: {
    en: "Early Results from the Field",
    bm: "Keputusan Awal dari Medan",
  },
  dutaosProofQuote1: {
    en: "We used to chase leads for days. Now DutaOS Connect scores and follows up within minutes — my team just shows up to close.",
    bm: "Dulu kami mengejar prospek berhari-hari. Kini DutaOS Connect menilai dan menyusul dalam beberapa minit — pasukan saya hanya hadir untuk menutup jualan.",
  },
  dutaosProofQuote1Attr: {
    en: "Operations Director, KL property agency",
    bm: "Pengarah Operasi, agensi hartanah KL",
  },
  dutaosProofQuote2: {
    en: "Monthly reporting used to take our team a full week. DutaOS Ops prepares it automatically every morning.",
    bm: "Pelaporan bulanan dahulu mengambil masa seminggu penuh. DutaOS Ops menyediakannya secara automatik setiap pagi.",
  },
  dutaosProofQuote2Attr: {
    en: "Founder, Selangor services SME",
    bm: "Pengasas, SME perkhidmatan Selangor",
  },

  // DutaosPreview — the labelled illustrative workspace mock on the marketing pages
  dutaosPreviewBadge: {
    en: "Illustrative preview",
    bm: "Pratonton ilustratif",
  },
  dutaosPreviewModDashboard: {
    en: "Dashboard",
    bm: "Papan pemuka",
  },
  dutaosPreviewModCompliance: {
    en: "Compliance",
    bm: "Pematuhan",
  },
  dutaosPreviewModProposals: {
    en: "Proposals",
    bm: "Cadangan",
  },
  dutaosPreviewModDigests: {
    en: "Digests",
    bm: "Digest",
  },
  dutaosPreviewModAssistant: {
    en: "AI Assistant",
    bm: "Pembantu AI",
  },
  dutaosPreviewCompliance: {
    en: "Compliance areas DutaOS tracks",
    bm: "Kawasan pematuhan yang dipantau DutaOS",
  },
  dutaosPreviewActivity: {
    en: "Activity",
    bm: "Aktiviti",
  },
  dutaosPreviewCaption: {
    en: "Mock-up for illustration only — not a live account or real client data.",
    bm: "Reka bentuk untuk ilustrasi sahaja — bukan akaun aktif atau data pelanggan sebenar.",
  },

  // WorkflowPilot — the low-risk starting point on the home page
  pilotBadge: {
    en: "Low-risk start",
    bm: "Mulakan dengan risiko rendah",
  },
  pilotTitle: {
    en: "Start with one workflow. Prove it. Then scale.",
    bm: "Mulakan dengan satu aliran kerja. Buktikan. Kemudian kembangkan.",
  },
  pilotSub: {
    en: "You don't need a full platform overhaul to see results. Pick the single process that costs you the most time — sales follow-ups, compliance deadlines, or monthly reporting — and run it on DutaOS month-to-month. Keep it only if it works for you.",
    bm: "Anda tidak perlu mengubah suai platform sepenuhnya untuk melihat hasil. Pilih satu proses yang paling memakan masa anda — susulan jualan, tarikh akhir pematuhan, atau pelaporan bulanan — dan jalankannya pada DutaOS bulan ke bulan. Kekalkan hanya jika ia berkesan untuk anda.",
  },
  pilotStep1Title: {
    en: "20-minute process review",
    bm: "Semakan proses 20 minit",
  },
  pilotStep1Desc: {
    en: "We map the one workflow you want to fix and agree what success looks like before anything is built.",
    bm: "Kami memetakan satu aliran kerja yang anda ingin perbetulkan dan bersetuju dengan definisi kejayaan sebelum apa-apa dibina.",
  },
  pilotStep2Title: {
    en: "Run the pilot",
    bm: "Jalankan pilot",
  },
  pilotStep2Desc: {
    en: "We set up that module and connect it to the tools you already use — no rip-and-replace. Start with a small group or limited records.",
    bm: "Kami menyediakan modul itu dan menyambungkannya ke alat yang sudah anda guna — tanpa penggantian menyeluruh. Mulakan dengan kumpulan kecil atau rekod terhad.",
  },
  pilotStep3Title: {
    en: "Measure, then decide",
    bm: "Ukur, kemudian putuskan",
  },
  pilotStep3Desc: {
    en: "Compare before and after on the numbers you chose. Expand to more modules, adjust, or stop. Month-to-month, no lock-in.",
    bm: "Bandingkan sebelum dan selepas mengikut angka yang anda pilih. Kembangkan ke lebih banyak modul, laraskan, atau hentikan. Bulan ke bulan, tiada pengikatan.",
  },
  pilotWeHandle: {
    en: "What we handle",
    bm: "Apa yang kami urus",
  },
  pilotWeHandle1: {
    en: "Setup and configuration of the module",
    bm: "Pemasangan dan konfigurasi modul",
  },
  pilotWeHandle2: {
    en: "Connecting it to the tools you already use",
    bm: "Menyambungkannya ke alat yang sudah anda guna",
  },
  pilotWeHandle3: {
    en: "Running the workflow day to day",
    bm: "Menjalankan aliran kerja sehari-hari",
  },
  pilotWeHandle4: {
    en: "A simple before/after readout",
    bm: "Bacaan sebelum/selepas yang ringkas",
  },
  pilotYouProvide: {
    en: "What you provide",
    bm: "Apa yang anda sediakan",
  },
  pilotYouProvide1: {
    en: "Access to the workflow you're fixing",
    bm: "Akses kepada aliran kerja yang anda perbetulkan",
  },
  pilotYouProvide2: {
    en: "A small test group or sample records",
    bm: "Kumpulan ujian kecil atau rekod sampel",
  },
  pilotYouProvide3: {
    en: "The measure you want to improve",
    bm: "Ukuran yang anda ingin tingkatkan",
  },
  pilotJudgeTitle: {
    en: "How you'll judge whether it worked",
    bm: "Bagaimana anda menilai sama ada ia berkesan",
  },
  pilotMeasure1: {
    en: "Time spent on manual entry",
    bm: "Masa untuk kemasukan manual",
  },
  pilotMeasure2: {
    en: "Hours to first response on a new lead",
    bm: "Jam ke respons pertama pada prospek baharu",
  },
  pilotMeasure3: {
    en: "Compliance deadlines missed",
    bm: "Tarikh akhir pematuhan yang terlepas",
  },
  pilotMeasure4: {
    en: "Report turnaround time",
    bm: "Masa putaran laporan",
  },
  pilotHonesty: {
    en: "We don't quote savings we haven't measured for you. Estimate your own with the leakage calculator — it runs on your numbers, not ours.",
    bm: "Kami tidak menyebut penjimatan yang belum kami ukur untuk anda. Anggarkan milik anda dengan kalkulator kebocoran — ia menggunakan angka anda, bukan angka kami.",
  },
  pilotCta: {
    en: "Book a 20-minute process review",
    bm: "Tempah semakan proses 20 minit",
  },
  pilotCtaWaMsg: {
    en: "Hi Duta Integra, I'd like to book a 20-minute process review to start a small pilot.",
    bm: "Hai Duta Integra, saya ingin menempah semakan proses 20 minit untuk memulakan pilot kecil.",
  },
  pilotCta2: {
    en: "Get a fixed-price proposal",
    bm: "Dapatkan cadangan harga tetap",
  },

  /* ── 30-day pilot hero (outcome-focused) ──────────────────────── */

  pilotHeroBadge: {
    en: "WhatsApp-to-Lead System",
    bm: "Sistem WhatsApp-ke-Resapan",
  },
  pilotHeroTitle: {
    en: "Stop letting WhatsApp enquiries go untracked.",
    bm: "Jangan biarkan tanya balas WhatsApp tidak ditangani.",
  },
  pilotHeroDesc: {
    en: "Capture, prioritize, and follow up leads—with human approval for sensitive actions. Test one workflow for 30 days.",
    bm: "Tangkap, utamakan, dan ikuti resapan—dengan kelulusan manusia untuk tindakan sensitif. Uji satu aliran kerja selama 30 hari.",
  },
  pilotHeroCta: {
    en: "Book the RM999 pilot",
    bm: "Tempah pilot RM999",
  },
  pilotHeroCta2: {
    en: "Watch a 2-minute demo",
    bm: "Tonton demonstrasi 2 minit",
  },

  /* ── Pilot pricing clarification ─────────────────────────────── */

  pilotPriceTitle: {
    en: "What the pilot includes",
    bm: "Apa yang termasuk dalam pilot",
  },
  pilotPricePilot: {
    en: "RM999 — 30-day pilot: setup, one workflow, and human-approval controls. Credits toward your first month if you continue.",
    bm: "RM999 — Pilot 30 hari: pemasangan, satu aliran kerja, dan kawalan lulusan manusia. Kredit ke bulan pertama jika anda terus.",
  },
  pilotPriceOngoing: {
    en: "RM1,199/month after the pilot — an add-on to an active managed IT plan. The pilot itself needs no managed IT plan.",
    bm: "RM1,199/bulan selepas pilot — tambahan kepada pelan IT terurus yang aktif. Pilot itu sendiri tidak memerlukan pelan IT terurus.",
  },
  pilotPriceCondition: {
    en: "Nothing continues automatically. At day 30 we read the report together, and you only move to RM1,199/month if you choose to — that plan requires an active managed IT plan. No hidden setup fees.",
    bm: "Tiada apa yang berterusan secara automatik. Pada hari ke-30 kita baca laporan bersama, dan anda hanya beralih kepada RM1,199/bulan jika anda memilihnya — pelan itu memerlukan pelan IT terurus yang aktif. Tiada caj pemasangan tersembunyi.",
  },

  /* ── Shortened booking form ─────────────────────────────────── */

  pilotFormName: {
    en: "Name",
    bm: "Nama",
  },
  pilotFormEmail: {
    en: "Work email",
    bm: "Emel kerja",
  },
  pilotFormCompany: {
    en: "Company",
    bm: "Syarikat",
  },
  pilotFormVolume: {
    en: "Approx. monthly WhatsApp enquiries",
    bm: "Perkiraan tanya balas WhatsApp setiap bulan",
  },
  pilotFormTime: {
    en: "Preferred meeting time",
    bm: "Masa mesyuarat yang dipilih",
  },
  pilotFormCta: {
    en: "Book my pilot",
    bm: "Tempah pilot saya",
  },
  pilotFormSubmitting: {
    en: "Booking…",
    bm: "Menempah…",
  },
  pilotFormSuccess: {
    en: "Pilot booking received",
    bm: "Tempahan pilot diterima",
  },
  pilotFormError: {
    en: "We could not save your booking. Please try again, or WhatsApp us.",
    bm: "Tempahan anda gagal disimpan. Sila cuba lagi, atau hantar WhatsApp kepada kami.",
  },
  pilotFormNetworkError: {
    en: "We could not reach the server. Please try again, or WhatsApp us.",
    bm: "Kami tidak dapat menghubungi pelayan. Sila cuba lagi, atau hantar WhatsApp kepada kami.",
  },
  pilotFaqTitle: {
    en: "The questions people actually ask before booking",
    bm: "Soalan yang orang sebenarnya tanya sebelum menempah",
  },
  pilotFaq1Question: {
    en: "What happens after the 30-day pilot?",
    bm: "Apakah yang berlaku selepas pilot 30 hari?",
  },
  pilotFaq1Answer: {
    en: "We read the baseline-versus-pilot report together at day 30. Nothing renews on its own — you can stop with no lock-in, or continue on DutaConnect at RM1,199/month, which is an add-on to an active managed IT plan. Your triage rulebook and lead history stay yours either way.",
    bm: "Kita baca laporan garis dasar berbanding pilot bersama pada hari ke-30. Tiada apa yang disambung sendiri — anda boleh berhenti tanpa penguncian, atau teruskan DutaConnect pada RM1,199/bulan, iaitu tambahan kepada pelan IT terurus yang aktif. Buku aturan triage dan sejarah lead anda tetap milik anda.",
  },
  pilotFaq2Question: {
    en: "Do I need an existing managed IT plan?",
    bm: "Adakah saya perlu pelan IT terurus sedia ada?",
  },
  pilotFaq2Answer: {
    en: "For the pilot, no — RM999 books on its own. For the ongoing RM1,199/month plan, yes: it runs as an add-on to an active managed IT plan. If you do not want one, stop at day 30 with no lock-in.",
    bm: "Untuk pilot, tidak — RM999 menempah sendiri. Untuk pelan berterusan RM1,199/bulan, ya: ia berjalan sebagai tambahan kepada pelan IT terurus yang aktif. Jika anda tidak menginginkannya, berhenti pada hari ke-30 tanpa penguncian.",
  },
  rightForYouBadge: {
    en: "Is This Right for You?",
    bm: "Adakah Ini Tepat untuk Anda?",
  },
  rightForYouTitle: {
    en: "Is the 30-day pilot right for your business?",
    bm: "Adakah pilot 30 hari tepat untuk perniagaan anda?",
  },
  rightForYouDesc: {
    en: "Best fit: teams that receive regular WhatsApp enquiries and need consistent follow-up. A pilot needs WhatsApp access, a small test group, and one workflow to improve.",
    bm: "Cocok utama: pasukan yang menerima tanya balas WhatsApp secara biasa dan memerlukan ikutan selari. Pilot memerlukan akses WhatsApp, kumpulan ujian kecil, dan satu aliran kerja untuk diperbaiki.",
  },
  rightForYouFit1: {
    en: "Sales or ops teams receiving 10+ WhatsApp enquiries weekly",
    bm: "Pasukan jualan atau operasi menerima 10+ tanya balas WhatsApp mingguan",
  },
  rightForYouFit2: {
    en: "Follow-ups that fall through the cracks",
    bm: "Ikutan yang terlewat di antara retakan",
  },
  rightForYouFit3: {
    en: "One clear workflow you want to fix in 30 days",
    bm: "Satu aliran kerja jelas yang anda ingin perbaiki dalam 30 hari",
  },
  rightForYouRequires1: {
    en: "WhatsApp Business number you control",
    bm: "Nombor WhatsApp Perniagaan yang anda kontrol",
  },
  rightForYouRequires2: {
    en: "A small test group or sample records",
    bm: "Kumpulan ujian kecil atau rekod sampel",
  },
  rightForYouFitHeading: {
    en: "A good fit if",
    bm: "Sesuai jika",
  },
  rightForYouNeedsHeading: {
    en: "A pilot needs",
    bm: "Pilot memerlukan",
  },
  rightForYouRequires3: {
    en: "One workflow to measure before and after",
    bm: "Satu aliran kerja untuk diukur sebelum dan selepas",
  },

  /* ── Lead Leakage Check — free, result before any contact form ── */

  llcBadge: {
    en: "Free · no sign-up",
    bm: "Percuma · tanpa pendaftaran",
  },
  llcTitle: {
    en: "Lead Leakage Check",
    bm: "Semakan Kebocoran Lead",
  },
  llcDesc: {
    en: "Three numbers from your own month. See how many WhatsApp enquiries are likely going cold before anyone replies — and you get the answer before we ask for anything.",
    bm: "Tiga angka dari bulan anda sendiri. Lihat berapa banyak tanya balas WhatsApp yang mungkin menjadi sejuk sebelum seseorang membalas — anda dapat jawapannya sebelum kami meminta apa-apa.",
  },
  llcEnquiries: {
    en: "WhatsApp enquiries per month",
    bm: "Tanya balas WhatsApp setiap bulan",
  },
  llcResponseHours: {
    en: "Typical first reply, in hours",
    bm: "Balasan pertama yang biasa, dalam jam",
  },
  llcDealValue: {
    en: "Average deal value (RM)",
    bm: "Nilai urus niaga purata (RM)",
  },
  llcWinRate: {
    en: "Assumed win rate (%)",
    bm: "Kadar kemenangan diandaikan (%)",
  },
  llcColdLeads: {
    en: "enquiries likely going cold each month",
    bm: "tanya balas yang mungkin menjadi sejuk setiap bulan",
  },
  llcRevenueAtRisk: {
    en: "estimated revenue at risk per month",
    bm: "anggaran hasil terdedah risiko setiap bulan",
  },
  llcPerYear: {
    en: "over 12 months",
    bm: "sepanjang 12 bulan",
  },
  llcModelNote: {
    en: "How we work it out: a reply inside one hour counts as full attention, and past 24 hours we count the enquiry as cold. Between those, we assume interest falls in a straight line. Change the win rate if ours is wrong for your business.",
    bm: "Cara kami mengira: balasan dalam satu jam dikira perhatian penuh, dan selepas 24 jam kami kira tanya balas itu sejuk. Antara keduanya, kami andaikan minat menurun secara linear. Ubah kadar kemenangan jika angka kami tidak sesuai dengan perniagaan anda.",
  },
  llcDisclaimer: {
    en: "This is an estimate from your own numbers, not a measured result — nothing here comes from your account, because we do not have one.",
    bm: "Ini anggaran daripada angka anda sendiri, bukan keputusan yang diukur — tiada apa di sini datang daripada akaun anda, kerana kami tidak memilikinya.",
  },
  llcCta: {
    en: "Book the RM999 pilot",
    bm: "Tempah pilot RM999",
  },
  priceConnectFreeCheck: {
    en: "Not sure it applies to you? Run the free Lead Leakage Check first.",
    bm: "Tidak pasti ia sesuai untuk anda? Jalankan Semakan Kebocoran Lead percuma dahulu.",
  },
  llcCtaNote: {
    en: "Only worth it if the number above is worth fixing.",
    bm: "Berbaloi hanya jika angka di atas wajar diperbaiki.",
  },
  pilotFaq3Question: {
    en: "How long does setup take?",
    bm: "Berapa lama pemasangan mengambil masa?",
  },
  pilotFaq3Answer: {
    en: "About one week: a 20-minute process review, module setup, and tool connections before going live.",
    bm: "Kira-kira seminggu: semakan proses 20 minit, pemasangan modul, dan sambungan alat sebelum hidup.",
  },
  pilotFaq4Question: {
    en: "Do I need a WhatsApp Business account?",
    bm: "Adakah saya perlu akaun WhatsApp Perniagaan?",
  },
  pilotFaq4Answer: {
    en: "Yes. The pilot captures and follows up enquiries through your WhatsApp Business number.",
    bm: "Ya. Pilot menangkap dan menyusul tanya balas melalui nombor WhatsApp Perniagaan anda.",
  },
  pilotFaq5Question: {
    en: "Are there usage charges beyond the pilot fee?",
    bm: "Adakah caj penggunaan selain daripada caj pilot?",
  },
  pilotFaq5Answer: {
    en: "Duta Integra adds no usage markup during the 30-day pilot. Meta does charge per message: from 1 Oct 2026, replies to a lead on your WhatsApp Business number are billed as service conversations, with roughly 1,000 free each month per number. After the pilot, continuing costs RM1,199/month as an add-on to an active managed IT plan.",
    bm: "Duta Integra tidak menambah sebarang caj penggunaan semasa pilot 30 hari. Meta mengenakan caj per mesej: mulai 1 Okt 2026, balasan kepada lead pada nombor WhatsApp Perniagaan anda dicaj sebagai perkhidmatan perbualan, dengan kira-kira 1,000 percuma setiap bulan bagi setiap nombor. Selepas pilot, meneruskan ialah RM1,199/bulan sebagai tambahan kepada pelan IT terurus yang aktif.",
  },
  dutaosIllustrative: {
    en: "Illustrative mock — not a live product screenshot",
    bm: "Contoh ilustrasi — bukan skrin produk sebenar",
  },

  /* ── V2 Engineering Handoff Spec components ───────────────────── */

  // ProposalForm (§2) — 3-step fixed-price proposal funnel
  proposalSectionEyebrow: {
    en: "Fixed-Price Proposal",
    bm: "Cadangan Harga Tetap",
  },
  proposalSectionTitle: {
    en: "Your proposal starts here.",
    bm: "Cadangan anda bermula di sini.",
  },
  proposalSectionDesc: {
    en: "Three quick questions. A real, fixed-price proposal in your inbox within 3 working days — no obligation, no lock-in.",
    bm: "Tiga soalan ringkas. Cadangan harga tetap sebenar dalam peti mel anda dalam 3 hari bekerja — tanpa ikatan, tanpa kontrak penguncian.",
  },
  proposalStep1Title: {
    en: "What’s slowing your team down right now?",
    bm: "Apakah yang memperlahkan pasukan anda sekarang?",
  },
  proposalOptIt: {
    en: "IT & System Crashes",
    bm: "Kerosakan IT & Sistem",
  },
  proposalOptDataEntry: {
    en: "Manual Data Entry",
    bm: "Masuk Data Manual",
  },
  proposalOptShipping: {
    en: "E-commerce Shipping",
    bm: "Penghantaran E-dagang",
  },
  proposalOptSoftware: {
    en: "Custom Software",
    bm: "Perisian Tersuai",
  },
  proposalStep2Title: {
    en: "Roughly how many staff or users do you have?",
    bm: "Kira-kira berapa ramai kakitangan atau pengguna anda?",
  },
  proposalStep3Title: {
    en: "Where should we send your fixed-price proposal?",
    bm: "Ke mana kami patut hantar cadangan harga tetap anda?",
  },
  proposalFieldName: {
    en: "Full Name",
    bm: "Nama Penuh",
  },
  proposalFieldCompany: {
    en: "Company Name",
    bm: "Nama Syarikat",
  },
  proposalFieldEmail: {
    en: "Email Address",
    bm: "Alamat E-mel",
  },
  proposalSubmit: {
    en: "Submit & Get Proposal",
    bm: "Hantar & Dapatkan Cadangan",
  },
  proposalBack: {
    en: "Back",
    bm: "Kembali",
  },
  proposalSuccessTitle: {
    en: "Proposal in progress.",
    bm: "Cadangan sedang disediakan.",
  },
  proposalSuccessDesc: {
    en: "Thank you, {name}. We will WhatsApp you within 3 working days.",
    bm: "Terima kasih, {name}. Kami akan WhatsApp anda dalam 3 hari bekerja.",
  },
  proposalOpenWhatsapp: {
    en: "Open WhatsApp Now",
    bm: "Buka WhatsApp Sekarang",
  },

  // RoiCalculator (§4) — IT & automation leakage calculator
  roiTitle: {
    en: "IT & Automation Leakage Calculator",
    bm: "Kalkulator Kebocoran IT & Automasi",
  },
  roiSubtitle: {
    en: "Move the sliders. The number you see is what inefficiency costs you every year.",
    bm: "Gerakkan slider. Angka yang anda lihat ialah kos ketidakefisienan anda setiap tahun.",
  },
  roiStaffLabel: {
    en: "Number of Staff",
    bm: "Bilangan Kakitangan",
  },
  roiManualLabel: {
    en: "Hours lost to manual data entry",
    bm: "Jam hilang untuk masuk data manual",
  },
  roiDowntimeLabel: {
    en: "Hours lost to IT downtime",
    bm: "Jam hilang akibat masa mati IT",
  },
  roiHoursWeek: {
    en: "/ week",
    bm: "/ minggu",
  },
  roiHoursMonth: {
    en: "/ month",
    bm: "/ bulan",
  },
  roiLeaking: {
    en: "You are leaking approximately",
    bm: "Anda bocor lebih kurang",
  },
  roiEveryYear: {
    en: "...every single year.",
    bm: "...setiap tahun.",
  },
  roiCta: {
    en: "Stop the Leakage",
    bm: "Hentikan Kebocoran",
  },
  roiDisclaimer: {
    en: "Estimate based on RM 25/hour fully-loaded average staff cost for Malaysian SMEs. Your actual figures may vary.",
    bm: "Anggaran berdasarkan kos purata kakitangan RM25/jam sepenuhnya untuk SME Malaysia. Angka sebenar anda mungkin berbeza.",
  },

  // DutaConnectSlider (§3) — before/after comparison
  sliderTitle: {
    en: "From Shipping Chaos to One Unified Inbox",
    bm: "Dari Kekacauan Penghantaran ke Satu Inbox Terpadu",
  },
  sliderSubtitle: {
    en: "Drag the slider to see the Duta Connect difference.",
    bm: "Seret slider untuk melihat perbezaan Duta Connect.",
  },
  sliderAltBefore: {
    en: "Before: messy desktop with multiple shipping tabs and portals",
    bm: "Sebelum: desktop bersepah dengan pelbagai tab dan portal penghantaran",
  },
  sliderAltAfter: {
    en: "After: clean Duta Connect unified dashboard",
    bm: "Selepas: papan pemuka terpadu Duta Connect yang kemas",
  },

  // ---- COMPLIANCE PORTAL (DutaOS Govern) ----
  compliancePageTitle: {
    en: "Compliance Checklist",
    bm: "Senarai Semak Pematuhan",
  },
  compliancePageSub: {
    en: "Track SSM, PDPA, e-invoice and tax obligations for your company.",
    bm: "Jejak kewajiban SSM, PDPA, e-invois, dan cukai untuk syarikat anda.",
  },
  complianceMarkAll: {
    en: "Mark All Reviewed",
    bm: "Tandai Semua Telah Ditinjau",
  },
  complianceAddType: {
    en: "Compliance type",
    bm: "Jenis pematuhan",
  },
  complianceSelectType: {
    en: "Select a type",
    bm: "Pilih jenis",
  },
  complianceDueDate: {
    en: "Due date",
    bm: "Tarikh tamat",
  },
  complianceAdd: {
    en: "Add item",
    bm: "Tambah item",
  },
  complianceNoItems: {
    en: "No compliance items yet",
    bm: "Belum ada item pematuhan",
  },
  complianceNoItemsDesc: {
    en: "Add SSM, PDPA, MyInvois, and tax obligations to track them here.",
    bm: "Tambah kewajiban SSM, PDPA, MyInvois, dan cukai untuk jejak di sini.",
  },
  complianceDone: {
    en: "Done",
    bm: "Selesai",
  },
  compliancePending: {
    en: "Pending",
    bm: "Bertunggu",
  },
  complianceDue: {
    en: "Due",
    bm: "Tamat",
  },
  complianceReopen: {
    en: "Reopen",
    bm: "Buka semula",
  },
  complianceMarkDone: {
    en: "Mark done",
    bm: "Tandai selesai",
  },

  // ---- DUTAOS AUTH ----
  authSignIn: {
    en: "Sign in",
    bm: "Log masuk",
  },
  authSignUp: {
    en: "Create account",
    bm: "Cipta akaun",
  },
  authSignInDesc: {
    en: "Sign in to your DutaOS workspace.",
    bm: "Log masuk ke ruang kerja DutaOS anda.",
  },
  authSignUpDesc: {
    en: "Register your company and start tracking compliance.",
    bm: "Daftarkan syarikat anda dan mula menjejak pematuhan.",
  },
  authEmail: {
    en: "Email",
    bm: "Emel",
  },
  authPassword: {
    en: "Password",
    bm: "Kata laluan",
  },
  authPasswordHint: {
    en: "At least 8 characters.",
    bm: "Sekurang-kurangnya 8 aksara.",
  },
  authCompanyName: {
    en: "Company name",
    bm: "Nama syarikat",
  },
  authCompanyPlaceholder: {
    en: "Mokhtar Trading Sdn Bhd",
    bm: "Mokhtar Trading Sdn Bhd",
  },
  authIndustry: {
    en: "Industry (optional)",
    bm: "Industri (pilihan)",
  },
  authIndustryPlaceholder: {
    en: "e.g. retail, services, manufacturing",
    bm: "cth. runcit, perkhidmatan, pembuatan",
  },
  authSubmitting: {
    en: "Please wait…",
    bm: "Sila tunggu…",
  },
  authNoAccount: {
    en: "No account yet?",
    bm: "Belum ada akaun?",
  },
  authHaveAccount: {
    en: "Already have an account?",
    bm: "Sudah ada akaun?",
  },
  authCreateAccount: {
    en: "Create one",
    bm: "Cipta satu",
  },
  authSignInLink: {
    en: "Sign in",
    bm: "Log masuk",
  },
  authFailed: {
    en: "Sign in failed. Please try again.",
    bm: "Log masuk gagal. Sila cuba lagi.",
  },
  authSignupFailed: {
    en: "Registration failed. Please try again.",
    bm: "Pendaftaran gagal. Sila cuba lagi.",
  },
  authConnectionError: {
    en: "Could not reach the server. Check your connection and try again.",
    bm: "Tidak dapat menghubungi pelayan. Semak sambungan anda dan cuba lagi.",
  },

  // ---- CATALOG ENRICHMENT ----
  catalogPageTitle: {
    en: "Catalog Enrichment",
    bm: "Pengayaan Katalog",
  },
  catalogPageSub: {
    en: "Turn product images into structured catalog entries. Upload a photo, let the VLM extract the details, then save.",
    bm: "Tukar imej produk kepada entri katalog berstruktur. Muat naik foto, biar VLM mengekstrak butiran, kemudian simpan.",
  },
  catalogUploadTitle: {
    en: "1. Upload product image",
    bm: "1. Muat naik imej produk",
  },
  catalogChooseImage: {
    en: "Choose an image…",
    bm: "Pilih imej…",
  },
  catalogRemoveImage: {
    en: "Remove image",
    bm: "Buang imej",
  },
  catalogEnrichBtn: {
    en: "Enrich with VLM",
    bm: "Perkaya dengan VLM",
  },
  catalogExtracting: {
    en: "Extracting details…",
    bm: "Mengekstrak butiran…",
  },
  catalogVlmExtracts: {
    en: "What the VLM extracts:",
    bm: "Apa yang VLM ekstrak:",
  },
  catalogProductTitle: {
    en: "Product title",
    bm: "Tajuk produk",
  },
  catalogDescription: {
    en: "Description",
    bm: "Penerangan",
  },
  catalogCategory: {
    en: "Category",
    bm: "Kategori",
  },
  catalogSpecs: {
    en: "Specifications (key/value)",
    bm: "Spesifikasi (kunci/nilai)",
  },
  catalogTags: {
    en: "Tags",
    bm: "Tag",
  },
  catalogPoweredBy: {
    en: "Powered by a local VLM via Ollama. Review and edit extracted fields before saving.",
    bm: "Dikuasakan oleh VLM tempatan melalui Ollama. Semak dan edit medan yang diekstrak sebelum menyimpan.",
  },
  catalogReviewTitle: {
    en: "2. Review & edit",
    bm: "2. Semak & edit",
  },
  catalogTitleLabel: {
    en: "Title *",
    bm: "Tajuk *",
  },
  catalogTitlePlaceholder: {
    en: "Product name",
    bm: "Nama produk",
  },
  catalogCategoryPlaceholder: {
    en: "e.g. lighting, furniture",
    bm: "cth. pencahayaan, perabot",
  },
  catalogDescriptionPlaceholder: {
    en: "What is this product?",
    bm: "Apakah produk ini?",
  },
  catalogSpecsLabel: {
    en: "Specifications",
    bm: "Spesifikasi",
  },
  catalogAddSpec: {
    en: "+ Add spec",
    bm: "+ Tambah spesifikasi",
  },
  catalogKey: {
    en: "Key",
    bm: "Kunci",
  },
  catalogValue: {
    en: "Value",
    bm: "Nilai",
  },
  catalogTagsLabel: {
    en: "Tags (comma-separated)",
    bm: "Tag (dipisahkan koma)",
  },
  catalogTagsPlaceholder: {
    en: "e.g. led, energy-efficient, indoor",
    bm: "cth. led, cekap tenaga, dalaman",
  },
  catalogImageUrl: {
    en: "Image URL",
    bm: "URL imej",
  },
  catalogSaving: {
    en: "Saving…",
    bm: "Menyimpan…",
  },
  catalogUpdate: {
    en: "Update item",
    bm: "Kemas kini item",
  },
  catalogSave: {
    en: "Save to catalog",
    bm: "Simpan ke katalog",
  },
  catalogCancel: {
    en: "Cancel",
    bm: "Batal",
  },
  catalogSavedItems: {
    en: "Saved catalog items",
    bm: "Item katalog tersimpan",
  },
  catalogNewItem: {
    en: "New item",
    bm: "Item baharu",
  },
  catalogEmpty: {
    en: "No catalog items yet. Enrich your first image above.",
    bm: "Belum ada item katalog. Perkaya imej pertama anda di atas.",
  },
  catalogUntitled: {
    en: "Untitled",
    bm: "Tanpa tajuk",
  },
  catalogPublished: {
    en: "Published",
    bm: "Diterbitkan",
  },
  catalogEdit: {
    en: "Edit",
    bm: "Edit",
  },
  catalogDeleteConfirm: {
    en: "Delete this catalog item?",
    bm: "Padam item katalog ini?",
  },
  catalogErrLoad: {
    en: "Failed to load catalog items",
    bm: "Gagal memuatkan item katalog",
  },
  catalogErrSave: {
    en: "Failed to save catalog item",
    bm: "Gagal menyimpan item katalog",
  },
  catalogErrEnrich: {
    en: "Enrichment failed",
    bm: "Pengayaan gagal",
  },
  catalogErrDelete: {
    en: "Failed to delete catalog item",
    bm: "Gagal memadam item katalog",
  },

  // ---- DUTAOS DASHBOARD (Duta CEO) ----
  dashboardTitle: {
    en: "Your daily brief",
    bm: "Ringkasan harian anda",
  },
  dashboardSub: {
    en: "Compliance at a glance, with Duta CEO ready to answer.",
    bm: "Pematuhan sekilas pandang, dengan Duta CEO sedia menjawab.",
  },
  dashboardPending: {
    en: "Pending",
    bm: "Bertunggu",
  },
  dashboardCompleted: {
    en: "Completed",
    bm: "Selesai",
  },
  dashboardOverdue: {
    en: "Overdue",
    bm: "Lewat tempoh",
  },
  dashboardNextDue: {
    en: "Next deadline",
    bm: "Tarikh akhir seterusnya",
  },
  dashboardNoDue: {
    en: "Nothing scheduled — add an item to the checklist.",
    bm: "Tiada jadual — tambah item ke senarai semak.",
  },
  dashboardManage: {
    en: "Manage checklist",
    bm: "Urus senarai semak",
  },
  dashboardError: {
    en: "Could not load your brief.",
    bm: "Gagal memuatkan ringkasan anda.",
  },
  dashboardChatTitle: {
    en: "Ask Duta CEO",
    bm: "Tanya Duta CEO",
  },
  dashboardChatPlaceholder: {
    en: "Ask about your compliance, operations, or next steps…",
    bm: "Tanya tentang pematuhan, operasi, atau langkah seterusnya…",
  },
  dashboardChatSend: {
    en: "Send",
    bm: "Hantar",
  },
  dashboardChatWelcome: {
    en: "Hi! I can see your company's compliance checklist. Ask me what needs attention this month.",
    bm: "Hai! Saya boleh lihat senarai semak pematuhan syarikat anda. Tanya apa yang perlu diberi perhatian bulan ini.",
  },
  dashboardChatThinking: {
    en: "Thinking…",
    bm: "Sedang berfikir…",
  },
  dashboardChatError: {
    en: "Duta CEO is unavailable right now. Please try again.",
    bm: "Duta CEO tidak tersedia sekarang. Sila cuba lagi.",
  },
  dashboardChatDisclaimer: {
    en: "Duta CEO gives general guidance, not legal or financial advice.",
    bm: "Duta CEO memberi panduan umum, bukan nasihat undang-undang atau kewangan.",
  },
  dashboardQuick1: {
    en: "What do I need to do this month?",
    bm: "Apa yang perlu saya buat bulan ini?",
  },
  dashboardQuick2: {
    en: "Which items are overdue?",
    bm: "Item mana yang lewat tempoh?",
  },
  dashboardQuick3: {
    en: "How do I prepare for MyInvois?",
    bm: "Bagaimana saya bersedia untuk MyInvois?",
  },
  dashboardSignedInAs: {
    en: "Signed in as",
    bm: "Log masuk sebagai",
  },
  dashboardSignOut: {
    en: "Sign out",
    bm: "Log keluar",
  },
  dashboardSigningOut: {
    en: "Signing out…",
    bm: "Sedang log keluar…",
  },

  // ---- DUTAOS BILLING ----
  billingPageTitle: {
    en: "Subscription",
    bm: "Langganan",
  },
  billingPageSub: {
    en: "Manage your DutaOS plan and billing.",
    bm: "urus pelan dan pembayaran DutaOS anda.",
  },
  billingCurrentPlan: {
    en: "Current plan",
    bm: "Pelan terkini",
  },
  billingPlanStarter: {
    en: "Starter",
    bm: "Permulaan",
  },
  billingPlanGrowth: {
    en: "Growth",
    bm: "Pertumbuhan",
  },
  billingPlanStatus: {
    en: "Status",
    bm: "Status",
  },
  billingStatusActive: {
    en: "Active",
    bm: "Aktif",
  },
  billingStatusInactive: {
    en: "Inactive",
    bm: "Tidak aktif",
  },
  billingPricePerMonth: {
    en: "/ month",
    bm: "/ bulan",
  },
  billingSubscribe: {
    en: "Subscribe",
    bm: "Langgan",
  },
  billingUpgrade: {
    en: "Upgrade plan",
    bm: "Naik taraf pelan",
  },
  billingComingSoon: {
    en: "Online payment coming soon — contact us to activate your plan.",
    bm: "Pembayaran atas talian akan hadir segera — hubungi kami untuk mengaktifkan pelan anda.",
  },
  billingLoadFailed: {
    en: "We couldn't load your subscription.",
    bm: "Kami tidak dapat memuatkan langganan anda.",
  },
  billingContactUs: {
    en: "Talk to us",
    bm: "Hubungi kami",
  },
  billingCheckout: {
    en: "Set up payment",
    bm: "Siapkan pembayaran",
  },
  billingPayWith: {
    en: "Pay with",
    bm: "Bayar dengan",
  },
  billingProviderHitpay: {
    en: "HitPay",
    bm: "HitPay",
  },
  billingProviderBillplz: {
    en: "Billplz",
    bm: "Billplz",
  },
  billingPlan: {
    en: "Plan",
    bm: "Pelan",
  },
  billingAmount: {
    en: "Amount",
    bm: "Amaun",
  },
  billingCheckoutButton: {
    en: "Proceed to payment",
    bm: "Teruskan kepada pembayaran",
  },
  billingPaymentSuccess: {
    en: "Payment successful — your subscription is now active.",
    bm: "Pembayaran berjaya — pelan anda sekarang aktif.",
  },
  billingPaymentCancelled: {
    en: "Payment cancelled.",
    bm: "Pembayaran dibatalkan.",
  },
  billingPaymentHistory: {
    en: "Payment history",
    bm: "Sejarah pembayaran",
  },
  billingNoPayments: {
    en: "No payments yet.",
    bm: "Belum ada pembayaran.",
  },
  billingDate: {
    en: "Date",
    bm: "Tarikh",
  },
  billingStatus: {
    en: "Status",
    bm: "Status",
  },
  billingProvider: {
    en: "Provider",
    bm: "Penyedia",
  },
  billingNoProvider: {
    en: "No payment provider is available right now. Please contact us to arrange payment.",
    bm: "Tiada penyedia pembayaran tersedia buat masa ini. Sila hubungi kami untuk mengatur pembayaran.",
  },
  billingHerepayIntro: {
    en: "Online banking (FPX) needs the payer's details and their bank.",
    bm: "Perbankan dalam talian (FPX) memerlukan maklumat pembayar dan bank mereka.",
  },
  billingPayerName: {
    en: "Full name",
    bm: "Nama penuh",
  },
  billingPayerEmail: {
    en: "Email",
    bm: "E-mel",
  },
  billingPayerPhone: {
    en: "Phone number",
    bm: "Nombor telefon",
  },
  billingPayerBank: {
    en: "Bank",
    bm: "Bank",
  },
  billingPayerBankSelect: {
    en: "Select your bank",
    bm: "Pilih bank anda",
  },
  billingHerepayPayerRequired: {
    en: "Enter the payer's name, email and phone number.",
    bm: "Masukkan nama, e-mel dan nombor telefon pembayar.",
  },
  billingHerepayBankRequired: {
    en: "Select your bank.",
    bm: "Pilih bank anda.",
  },
  navAsk: {
    en: "Ask Duta",
    bm: "Tanya Duta",
  },
  askTitle: {
    en: "Ask Duta",
    bm: "Tanya Duta",
  },
  askPageTitle: {
    en: "Ask Duta — Duta Integra Solutions",
    bm: "Tanya Duta — Duta Integra Solutions",
  },
  askIntro: {
    en: "Ask us anything about Duta Integra — our services, what things cost, how we start, and how to reach a person. Answers come from what we publish, and we tell you when we do not have one.",
    bm: "Tanya apa sahaja tentang Duta Integra — perkhidmatan kami, harga, cara kami bermula, dan macam mana nak hubungi orang sebenar. Jawapannya berdasarkan apa yang kami siarkan, dan kami akan beritahu jika kami tiada jawapan.",
  },
  askWelcome: {
    en: "Hi — I'm Ask Duta. Ask me about our services, pricing, the free AI workflow audit, DutaOS, or how to reach us.",
    bm: "Hai — saya Ask Duta. Tanya saya tentang perkhidmatan kami, harga, audit AI workflow percuma, DutaOS, atau cara menghubungi kami.",
  },
  askPlaceholder: {
    en: "What would you like to know?",
    bm: "Apa yang anda ingin tahu?",
  },
  askSend: {
    en: "Ask",
    bm: "Tanya",
  },
  askThinking: {
    en: "Thinking…",
    bm: "Sedang berfikir…",
  },
  askError: {
    en: "Something went wrong reaching us. Try again, or WhatsApp +60 11-5403 4051.",
    bm: "Ada masalah menghubungi kami. Cuba lagi, atau WhatsApp +60 11-5403 4051.",
  },
  askTooMany: {
    en: "You have asked a few too many questions just now. Wait a minute and try again.",
    bm: "Anda baru saja terlalu banyak bertanya. Tunggu seminit dan cuba lagi.",
  },
  askDisclaimer: {
    en: "Ask Duta is read-only: it can quote what we publish, but it cannot book, file, or change anything for you.",
    bm: "Ask Duta hanya baca: ia boleh petik apa yang kami siarkan, tetapi tidak boleh menempah, memfail, atau mengubah apa-apa untuk anda.",
  },
  askQuickPrice: {
    en: "What does it cost?",
    bm: "Berapa harganya?",
  },
  askQuickAudit: {
    en: "Book a free AI audit",
    bm: "Tempah audit AI percuma",
  },
  askQuickDutaos: {
    en: "What is DutaOS?",
    bm: "Apa itu DutaOS?",
  },
  askQuickPdpa: {
    en: "Do you handle PDPA?",
    bm: "Anda urus PDPA?",
  },
  askLeadTitle: {
    en: "Let a person answer that",
    bm: "Biar manusia jawab soalan ini",
  },
  askLeadHint: {
    en: "We do not have that answer published. Leave your details and your question and we'll get back to you within 24 hours.",
    bm: "Kami tiada jawapan itu yang disiarkan. Tinggalkan butiran dan soalan anda, dan kami akan balas dalam masa 24 jam.",
  },
  askLeadName: {
    en: "Name",
    bm: "Nama",
  },
  askLeadEmail: {
    en: "Email",
    bm: "E-mel",
  },
  askLeadPhone: {
    en: "Phone / WhatsApp",
    bm: "Telefon / WhatsApp",
  },
  askLeadSubmit: {
    en: "Send my question",
    bm: "Hantar soalan saya",
  },
  askLeadSending: {
    en: "Sending…",
    bm: "Menghantar…",
  },
  askLeadDone: {
    en: "Sent. We'll get back to you within 24 hours.",
    bm: "Terhantar. Kami akan balas dalam masa 24 jam.",
  },
  askLeadError: {
    en: "That did not send. Please try again, or WhatsApp +60 11-5403 4051.",
    bm: "Ia tidak terhantar. Sila cuba lagi, atau WhatsApp +60 11-5403 4051.",
  },
} as const
