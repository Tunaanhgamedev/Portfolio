// Public project snapshot, ordered by last push.
const FALLBACK_REPOS = [
  {"name": "Internship_Dreams_Game", "language": "CSS", "pushed_at": "2026-12-18T03:04:09Z", "stargazers_count": 0},
  {"name": "AV_EngApp", "language": "TypeScript", "pushed_at": "2026-12-15T19:51:21Z", "stargazers_count": 1},
  {"name": "TunaMagaRecap", "language": "TypeScript", "pushed_at": "2026-12-04T03:21:33Z", "stargazers_count": 0},
  {"name": "Threads_Studio", "language": "TypeScript", "pushed_at": "2026-11-21T21:11:23Z", "stargazers_count": 0},
  {"name": "SocialFlow", "language": "TypeScript", "pushed_at": "2026-11-07T16:24:51Z", "stargazers_count": 0},
  {"name": "Multi_Launcher", "language": "JavaScript", "pushed_at": "2026-11-02T16:49:19Z", "stargazers_count": 0},
  {"name": "SnapAI", "language": "JavaScript", "pushed_at": "2026-10-27T14:43:51Z", "stargazers_count": 0},
  {"name": "Cinema", "language": "Java", "pushed_at": "2026-10-20T14:49:27Z", "stargazers_count": 0},
  {"name": "DSA_LeetCode", "language": "JavaScript", "pushed_at": "2026-10-19T15:44:38Z", "stargazers_count": 0},
  {"name": "BaiDoXe", "language": "HTML", "pushed_at": "2026-09-20T10:59:35Z", "stargazers_count": 0},
  {"name": "Hoc_js", "language": "JavaScript", "pushed_at": "2026-09-09T03:04:19Z", "stargazers_count": 0},
  {"name": "Drakefall", "language": "TypeScript", "pushed_at": "2026-08-17T03:48:07Z", "stargazers_count": 0},
  {"name": "Portfolio", "language": "JavaScript", "pushed_at": "2026-08-10T12:43:35Z", "stargazers_count": 0},
  {"name": "2D_TopDown", "language": "C#", "pushed_at": "2026-08-06T17:06:41Z", "stargazers_count": 0},
  {"name": "Veggie", "language": "HTML", "pushed_at": "2026-07-19T07:37:37Z", "stargazers_count": 0},
  {"name": "Learn_git_github", "language": null, "pushed_at": "2026-07-07T08:23:49Z", "stargazers_count": 0, "description": "Learning Git and Github"},
  {"name": "UI_SQL", "language": "C#", "pushed_at": "2026-07-01T18:36:11Z", "stargazers_count": 0},
  {"name": "Secure_Chat", "language": "Kotlin", "pushed_at": "2026-06-27T20:00:31Z", "stargazers_count": 0},
  {"name": "Learn_Android", "language": "Kotlin", "pushed_at": "2026-06-27T19:44:03Z", "stargazers_count": 0},
  {"name": "Learn_DSA", "language": "C++", "pushed_at": "2026-06-27T19:26:15Z", "stargazers_count": 0},
  {"name": "Learn_Spring_boot", "language": "Java", "pushed_at": "2026-06-27T19:22:52Z", "stargazers_count": 0},
  {"name": "my-project", "language": "HTML", "pushed_at": "2026-06-27T19:13:27Z", "stargazers_count": 0},
  {"name": "StickWarLegacy", "language": "JavaScript", "pushed_at": "2026-06-01T14:48:33Z", "stargazers_count": 0},
  {"name": "Block_Puzzle", "language": "TypeScript", "pushed_at": "2026-06-01T13:45:50Z", "stargazers_count": 0},
  {"name": "Shooter2D", "language": "C#", "pushed_at": "2026-05-16T10:26:44Z", "stargazers_count": 0},
  {"name": "TTS_offlineVoice", "language": "TypeScript", "pushed_at": "2026-05-13T19:44:26Z", "stargazers_count": 0},
  {"name": "Baomatthongtin", "language": "C++", "pushed_at": "2026-05-11T10:34:56Z", "stargazers_count": 0},
  {"name": "Quizz_App", "language": null, "pushed_at": "2026-05-06T14:01:47Z", "stargazers_count": 0},
  {"name": "Tool_Media", "language": "JavaScript", "pushed_at": "2026-05-02T10:58:44Z", "stargazers_count": 0},
  {"name": "order_smart", "language": "HTML", "pushed_at": "2026-05-01T18:43:30Z", "stargazers_count": 0},
  {"name": "Qly_Diemsinhvien", "language": "PHP", "pushed_at": "2026-05-01T16:20:47Z", "stargazers_count": 0},
  {"name": "Frieren", "language": "TypeScript", "pushed_at": "2026-04-30T18:14:07Z", "stargazers_count": 0},
  {"name": "node-js-basic", "language": "JavaScript", "pushed_at": "2026-01-18T16:43:50Z", "stargazers_count": 0, "description": "node-js-basic"},
  {"name": "Hoc_java", "language": "Java", "pushed_at": "2025-04-14T15:48:02Z", "stargazers_count": 0}
];

const repoNotes = {
  "Learn_git_github": { en: "Complete guide to Git version control, branching models, merge strategies, and GitHub collaborative workflows." },
  "my-project": { en: "Fullstack web application exploring UI responsiveness and modular component structures." },
  "Veggie": { en: "Modern organic agricultural and produce landing page showcasing responsive grid design and fluid layout animations." },
  "Baomatthongtin": { en: "Information security & cryptographic algorithms repository in C++ implementing RSA, AES, and hashing techniques." },
  "Learn_Spring_boot": { en: "Spring Boot enterprise backend development covering Spring MVC, JPA/Hibernate, Security, and REST APIs." },
  "Learn_DSA": { en: "Data Structures & Algorithms implementations in C++ including linked lists, trees, graphs, sorting, and dynamic programming." },
  "Learn_Android": { en: "Android application development with Kotlin, Jetpack components, ViewModel, and clean architecture." },
  "Hoc_js": { en: "Comprehensive modern JavaScript ES6+ learning repository covering closures, prototypes, async/await, and DOM manipulation." },
  "Hoc_java": { en: "Java OOP principles, design patterns, collections framework, and multi-threading foundations." },
  "node-js-basic": { en: "Node.js core concepts, RESTful API routing, asynchronous file operations, and backend middleware practices." },
  "BaiDoXe": { en: "Smart parking lot management web system for monitoring vehicle in/out logs, slot allocation, and fee calculation." },
  "Quizz_App": { en: "Interactive multiple choice quiz web application with score computation, timers, and answer explanations." },
  "Frieren": { en: "Themed anime web application built with TypeScript, modern CSS effects, and interactive character lore." },
  "Qly_Diemsinhvien": { en: "PHP & MySQL student grade management system for tracking GPA, courses, semesters, and grade transcripts." },
  "order_smart": { en: "Smart restaurant order management web app with real-time menu rendering and cart calculations." },
  "Tool_Media": { en: "Web utility tools for media processing, image optimization, and content conversion." },
  "DSA_LeetCode": { en: "Interactive web app and algorithmic solutions repository for Data Structures & LeetCode problems." },
  "Cinema": { en: "Java-based cinema booking system managing showtimes, seating maps, tickets, and user role authentication." },
  "Shooter2D": { en: "2D Shooter game built in Unity, focusing on shooting mechanics, pathfinding, particle effects, and wave controls." },
  Multi_Launcher: { en: "Launch multiple Windows apps and arrange their windows in a grid with Electron and React.", vi: "Mở nhiều ứng dụng Windows cùng lúc và xếp cửa sổ theo lưới bằng Electron và React." },
  SnapAI: { en: "A web app for downloading media and upscaling images by 2× or 4×.", vi: "Ứng dụng web tải nội dung đa phương tiện và tăng độ phân giải ảnh lên 2 hoặc 4 lần." },
  Portfolio: { en: "Source code for this bilingual portfolio and its GitHub integration.", vi: "Mã nguồn trang portfolio song ngữ này và tính năng đồng bộ GitHub." },
};

// --- INTERNATIONALIZATION (i18n) TRANSLATIONS DICTIONARY ---
let currentLang = localStorage.getItem("portfolio_lang") || "en";

const TRANSLATIONS = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_resume: "Resume",
    nav_stats: "Stats",
    nav_contact: "Contact",

    hero_system: "SYSTEM INITIALIZED",
    hero_greeting: "Hello, I'm",
    hero_name: "Tuan Anh",
    hero_desc: "I study Computer Science and build games with Unity and Phaser 3. My web projects include an English learning platform and tools for editing short videos.",
    hero_btn_projects: "View Projects",
    hero_btn_resume: "View Resume",
    hero_btn_contact: "Contact Me",

    about_subtitle: "System Information",
    about_title: "About Me",
    about_p1: "I am currently a 3rd-year <strong>Computer Science & Software Engineering</strong> student with a deep enthusiasm for <strong>Game Development</strong> & <strong>Gameplay Programming</strong>. My goal is to combine robust software engineering principles—clean code, design patterns, and efficient algorithms—into building high-performance games and interactive applications.",
    about_p2: "Equipped with strong C# / Unity foundations, web technologies (React/TS/Node.js), and mobile development experience, I enjoy solving complex logical puzzles and turning creative gameplay concepts into fluid user experiences.",
    about_role: "Specialization",
    about_role_val: "Game Dev / Fullstack",
    about_exp: "Experience Level",
    about_exp_val: "Student",
    about_edu: "Education",
    about_edu_val: "Computer Science",
    about_lang: "Languages",
    about_lang_val: "Vietnamese, English",
    stat_repos: "Public Repositories",
    stat_focus: "Primary Engine / Stack",

    skills_subtitle: "Tech Stack Arsenal",
    skills_title: "Technical Skills",
    tab_gamedev: "Game Dev",
    tab_languages: "Languages",
    tab_frameworks: "Web & Frameworks",
    tab_tools: "Tools & Databases",

    projects_subtitle: "Real World Work",
    projects_title: "Featured Projects",
    filter_all: "All Projects",
    filter_game: "Game Unity / JS",
    filter_web: "Web App",
    filter_app: "Mobile App",
    filter_tool: "Utility / Tools",
    github_repos_subtitle: "Full Project Hub",
    github_repos_title: "Other Repositories on GitHub",
    btn_details: "Details",
    btn_live_demo: "Live Demo",
    btn_github: "GitHub",
    load_more: "Load More Repos",

    resume_subtitle: "Background & Timeline",
    resume_title: "Personal Resume",
    res_summary_title: "Professional Summary",
    res_summary_text: "Computer Science student passionate about <strong>Game Development & Gameplay Programming</strong>. Aspiring Game Programmer focused on gameplay loops, Unity C# scripting, performance optimization, and clean object-oriented architecture (OOP & Design Patterns).",
    res_edu_title: "Education & Training",
    res_edu_degree: "Bachelor of Computer Science",
    res_edu_school: "Software Engineering & Game Development Major",
    res_edu_date: "2023 - Present (Expected Graduation: 2027)",
    res_edu_l1: "Solid foundation in Object-Oriented Programming (OOP), Data Structures & Algorithms.",
    res_edu_l2: "Self-driven development of 2D/3D cross-platform games using Unity Engine & C#.",
    res_edu_l3: "Memory optimization, event-driven game loops, and responsive user interaction.",
    res_comp_title: "Technical Competencies",
    res_exp_title: "Project Experience",
    res_t1_title: "Nebula AI English",
    res_t1_role: "Fullstack Lead Developer",
    res_t1_l1: "Engineered AI-powered English learning platform with EngBot AI mentor, Speaking AI & Writing Journal.",
    res_t1_l2: "Implemented Spaced Repetition flashcards, TOEIC/IELTS Center, Pronunciation Lab & Music Hub.",
    res_t2_title: "Stick War Legacy Game Clone",
    res_t2_role: "Game Developer",
    res_t2_l1: "Recreated classic strategy game using Vanilla JS on HTML5 Canvas.",
    res_t2_l2: "Programmed AI army movement, pathfinding, target selection & resource mining loop.",
    res_t3_title: "2D TopDown RPG Engine",
    res_t3_role: "Gameplay Programmer",
    res_t3_l1: "Architected 8-way movement, Inventory system, Combat collision & FSM Enemy AI.",
    res_t3_l2: "Utilized ScriptableObjects for modular item data and character stats balancing.",
    res_t4_title: "Block Puzzle Web Game",
    res_t4_role: "Game Developer",
    res_t4_l1: "Developed classic block puzzle game using HTML5 Canvas & JavaScript with intuitive drag-and-drop mechanics.",
    res_t4_l2: "Implemented grid collision detection, line clearing animations, score combo system & online web deployment.",
    res_pdf_desc: "Want to save or print a PDF version of my CV?",
    res_pdf_btn: "Download PDF Resume",

    stats_subtitle: "Live Metrics",
    stats_title: "GitHub Stats",

    contact_subtitle: "Get In Touch",
    contact_title: "Contact Me",
    contact_card_title: "Contact Info",
    contact_desc: "Direct Email",
    contact_location: "Location",
    contact_location_val: "Da Nang City, Vietnam",
    contact_form_title: "Send a Message",
    form_name_label: "Your Name",
    form_name_ph: "Enter your name...",
    form_email_label: "Email Address",
    form_email_ph: "Enter your email...",
    form_subject_label: "Subject",
    form_subject_ph: "Subject of message...",
    form_msg_label: "Message Content",
    form_msg_ph: "Type your message here...",
    form_btn_send: "Send Message",

    footer_rights: "All rights reserved.",
    modal_features_title: "Key Features",
    modal_tech_title: "Tech Stack Used",
    modal_btn_live: "Live Web Experience",
    modal_btn_source: "View Source Code",
    modal_btn_close: "Close Window"
  },
  vi: {
    nav_home: "Trang Chủ",
    nav_about: "Giới Thiệu",
    nav_skills: "Kỹ Năng",
    nav_projects: "Dự Án",
    nav_resume: "Hồ Sơ (CV)",
    nav_stats: "Thống Kê",
    nav_contact: "Liên Hệ",

    hero_system: "HỆ THỐNG ĐÃ KHỞI TẠO",
    hero_greeting: "Xin chào, tôi là",
    hero_name: "Tuấn Anh",
    hero_desc: "Tôi là sinh viên Công nghệ Thông tin, phát triển game bằng Unity và Phaser 3. Tôi cũng xây dựng nền tảng học tiếng Anh và các công cụ biên tập video ngắn.",
    hero_btn_projects: "Xem Dự Án",
    hero_btn_resume: "Xem CV / Hồ Sơ",
    hero_btn_contact: "Liên Hệ",

    about_subtitle: "Thông tin hệ thống",
    about_title: "Giới Thiệu Bản Thân",
    about_p1: "Hiện tại tôi là sinh viên năm 3 chuyên ngành <strong>Công nghệ Thông tin</strong> đam mê mãnh liệt với <strong>Game Development & Gameplay Programming</strong>. Mục tiêu của tôi là kết hợp các nguyên lý kỹ thuật phần mềm vững chắc—code sạch, design patterns, giải thuật tối ưu—vào việc phát triển game và ứng dụng hiệu năng cao.",
    about_p2: "Sở hữu nền tảng C# / Unity vững vàng, công nghệ Web (React/TS/Node.js) và kinh nghiệm lập trình di động, tôi thích giải quyết các bài toán logic phức tạp và biến ý tưởng game thành trải nghiệm thực tế mượt mà.",
    about_role: "Chuyên môn",
    about_role_val: "Game Dev / Fullstack",
    about_exp: "Trình độ",
    about_exp_val: "Sinh viên",
    about_edu: "Học vấn",
    about_edu_val: "Công nghệ Thông tin",
    about_lang: "Ngôn ngữ",
    about_lang_val: "Tiếng Việt, Tiếng Anh",
    stat_repos: "Kho chứa công khai",
    stat_focus: "Engine / Stack chính",

    skills_subtitle: "Kho vũ khí công nghệ",
    skills_title: "Kỹ Năng Kỹ Thuật",
    tab_gamedev: "Lập Trình Game",
    tab_languages: "Ngôn Ngữ",
    tab_frameworks: "Công Nghệ & Web",
    tab_tools: "Công Cụ & CSDL",

    projects_subtitle: "Sản phẩm thực tế",
    projects_title: "Dự Án Nổi Bật",
    filter_all: "Tất Cả",
    filter_game: "Game Unity / JS",
    filter_web: "Web App",
    filter_app: "Mobile App",
    filter_tool: "Công Cụ",
    github_repos_subtitle: "Kho dự án đầy đủ",
    github_repos_title: "Dự Án Khác Trên GitHub",
    btn_details: "Chi Tiết",
    btn_live_demo: "Demo Web",
    btn_github: "GitHub",
    load_more: "Tải Thêm Dự Án",

    resume_subtitle: "Lý Lịch & Kinh Nghiệm",
    resume_title: "Hồ Sơ Cá Nhân",
    res_summary_title: "Tóm Tắt Chuyên Môn",
    res_summary_text: "Sinh viên chuyên ngành <strong>Công nghệ Thông tin</strong> đam mê mãnh liệt với <strong>Game Development & Gameplay Programming</strong>. Định hướng phát triển thành Game Programmer chuyên nghiệp, tập trung xây dựng cơ chế game (Gameplay loop), lập trình Unity C#, tối ưu hiệu năng và kiến trúc hướng đối tượng (OOP & Design Patterns).",
    res_edu_title: "Học Vấn & Đào Tạo",
    res_edu_degree: "Cử nhân Công nghệ Thông tin",
    res_edu_school: "Chuyên ngành Công nghệ Phần mềm & Game Dev",
    res_edu_date: "2023 - Hiện tại (Dự kiến 2027)",
    res_edu_l1: "Nền tảng Cấu trúc dữ liệu & Giải thuật, Lập trình hướng đối tượng (OOP).",
    res_edu_l2: "Tự học & phát triển dự án Game 2D/3D cross-platform với Unity Engine.",
    res_edu_l3: "Tối ưu hóa vòng lặp Game loop, quản lý bộ nhớ và trải nghiệm tương tác mượt mà.",
    res_comp_title: "Năng Lực Kỹ Thuật",
    res_exp_title: "Kinh Nghiệm & Dự Án Thực Tế",
    res_t1_title: "Nebula AI English",
    res_t1_role: "Trưởng nhóm Phát triển (Lead Dev)",
    res_t1_l1: "Xây dựng hệ sinh thái học tiếng Anh AI thông minh với EngBot AI Mentor, Speaking AI & Writing Journal.",
    res_t1_l2: "Tích hợp Flashcard Spaced Repetition, TOEIC/IELTS Center, Pronunciation Lab & Music Hub.",
    res_t2_title: "Stick War Legacy Game Clone",
    res_t2_role: "Lập trình viên Game (Game Dev)",
    res_t2_l1: "Tái hiện tựa game chiến thuật cổ điển bằng Vanilla JS trên HTML5 Canvas.",
    res_t2_l2: "Lập trình AI quân lính di chuyển, tìm đường, chọn mục tiêu & vòng lặp khai thác tài nguyên.",
    res_t3_title: "2D TopDown RPG Engine",
    res_t3_role: "Gameplay Programmer",
    res_t3_l1: "Thiết kế cơ chế di chuyển 8 hướng, hệ thống Inventory, Combat & FSM AI kẻ địch.",
    res_t3_l2: "Tối ưu quản lý dữ liệu vật phẩm và chỉ số nhân vật với ScriptableObjects.",
    res_t4_title: "Block Puzzle Web Game",
    res_t4_role: "Lập trình viên Game (Game Dev)",
    res_t4_l1: "Phát triển trò chơi xếp hình Block Puzzle bằng HTML5 Canvas & JavaScript với cơ chế kéo thả khối gạch mượt mà.",
    res_t4_l2: "Xử lý va chạm ma trận ô lưới, hiệu ứng ăn hàng nổ điểm, combo điểm số & phát hành chơi trực tuyến trên Web.",
    res_pdf_desc: "Bạn muốn lưu trữ bản CV PDF về máy?",
    res_pdf_btn: "Tải CV Bản PDF",

    stats_subtitle: "Chỉ số hoạt động",
    stats_title: "Thống Kê GitHub",

    contact_subtitle: "Kết nối với tôi",
    contact_title: "Liên Hệ",
    contact_card_title: "Thông Tin Kết Nối",
    contact_desc: "Email trực tiếp",
    contact_location: "Vị trí",
    contact_location_val: "TP. Đà Nẵng, Việt Nam",
    contact_form_title: "Gửi Tin Nhắn Direct",
    form_name_label: "Họ và Tên",
    form_name_ph: "Nhập họ và tên của bạn...",
    form_email_label: "Địa chỉ Email",
    form_email_ph: "Nhập email của bạn...",
    form_subject_label: "Chủ Đề",
    form_subject_ph: "Nhập chủ đề tin nhắn...",
    form_msg_label: "Nội Dung Tin Nhắn",
    form_msg_ph: "Nhập nội dung lời nhắn tại đây...",
    form_btn_send: "Truyền Tin Nhắn",

    footer_rights: "Tất cả các quyền được bảo lưu.",
    modal_features_title: "Tính Năng Nổi Bật",
    modal_tech_title: "Công Nghệ Sử Dụng",
    modal_btn_live: "Trải Nghiệm Web Trực Tuyến",
    modal_btn_source: "Xem Mã Nguồn GitHub",
    modal_btn_close: "Đóng Cửa Sổ"
  }
};

// --- FEATURED PROJECTS LIST (Curated details for visually stunning cards) ---
const FEATURED_PROJECTS = [
  {
    id: "phaser-shooter", repoName: "Internship_Dreams_Game", name: "Space Shooter · Phaser 3",
    githubUrl: "https://github.com/Tunaanhgamedev/Internship_Dreams_Game",
    category: "game", language: "TypeScript", icon: "fa-rocket",
    customTags: ["Phaser 3", "TypeScript", "Arcade Physics"],
    description: {
      vi: "Game bắn tàu vũ trụ trong tuần đầu thực tập. Người chơi nâng cấp tàu và né các đợt tấn công của boss.",
      en: "A space shooter from my first internship week. Players upgrade their ship and dodge a boss that changes attack patterns."
    },
    longDescription: {
      vi: "Boss chuyển từ tuần tra sang truy đuổi, báo hiệu trước khi lao tới rồi tạm nghỉ. Khoảng nghỉ cho người chơi cơ hội phản công.",
      en: "The boss patrols, chases the player and signals before charging. A brief recovery phase gives the player time to counterattack."
    },
    features: {
      vi: ["Tái sử dụng đối tượng đạn và kẻ địch bằng object pool.", "Thiết kế năm nâng cấp cho số tia đạn, tốc độ bắn, sát thương, máu và tốc độ bay."],
      en: ["Reused bullets and enemies through object pools.", "Designed five upgrades for shot count, fire rate, damage, health and movement speed."]
    }
  },
  {
    id: "threads-studio", repoName: "Threads_Studio", name: "Threads Content Studio",
    githubUrl: "https://github.com/Tunaanhgamedev/Threads_Studio",
    category: "tool", language: "TypeScript", icon: "fa-film",
    customTags: ["Electron", "TypeScript", "FFmpeg"],
    description: {
      vi: "Ứng dụng Windows chuyển các cuộc thảo luận trên Threads thành video ngắn cho TikTok, Shorts và Reels.",
      en: "A Windows app that turns Threads discussions into short videos for TikTok, Shorts and Reels."
    },
    longDescription: {
      vi: "Người dùng có thể quản lý nhiều kênh trên cùng một máy và thử các phiên bản nội dung khác nhau cho từng kênh.",
      en: "Creators can manage multiple channels on one computer and compare different versions of their content."
    },
    features: {
      vi: ["Ghép các lớp video trên máy bằng FFmpeg.", "Kiểm tra công cụ xử lý video và giọng đọc trước khi dựng phim."],
      en: ["Composited video layers locally with FFmpeg.", "Added diagnostics for video and speech tools before rendering."]
    }
  },
  {
    id: "socialflow", repoName: "SocialFlow", name: "SocialFlow",
    githubUrl: "https://github.com/Tunaanhgamedev/SocialFlow",
    category: "web", language: "TypeScript", icon: "fa-layer-group",
    customTags: ["Node.js", "TypeScript", "FFmpeg"],
    description: {
      vi: "Quản lý video từ lúc tiếp nhận, kiểm tra quyền sử dụng đến khi xuất bản Reels trên nhiều nền tảng.",
      en: "A workspace for reviewing incoming videos, tracking usage rights and publishing Reels across platforms."
    },
    longDescription: {
      vi: "Người duyệt có thể xem trước video, kiểm tra thông tin tệp và quyền sử dụng trước khi chuẩn bị bản dọc cho Reels.",
      en: "Reviewers can preview footage, inspect file metadata and check usage rights before preparing a vertical cut for Reels."
    },
    features: {
      vi: ["Trích xuất thông tin video và tạo ảnh bìa từ giây đầu tiên.", "Chuẩn hóa video về tỷ lệ dọc 9:16 bằng FFmpeg."],
      en: ["Extracted video metadata and generated thumbnails at the one-second mark.", "Formatted footage for vertical 9:16 playback with FFmpeg."]
    }
  },
  {
    id: "tuna-maga-recap",
    name: "TunaMagaRecap - Manga Studio AI Native OS",
    repoName: "TunaMagaRecap",
    image: "project_tunamagarecap.jpg",
    description: {
      en: "Automated Manga/Manhwa recap video generator from chapter URLs in 1-Click. Features OCR panel speech bubble detection, AI scripting, Vietnamese TTS voiceover, and CapCut project export.",
      vi: "Hệ thống AI tự động tạo video recap truyện tranh (Manga/Manhwa) từ link chapter với 1-Click. Cào ảnh chapter, nhận diện bóng thoại OCR, biên soạn kịch bản AI, lồng tiếng Voice TTS tiếng Việt và xuất CapCut."
    },
    longDescription: {
      en: "TunaMagaRecap is an advanced AI Native OS Studio for automated comic and manga recap video production. Built with React 19, TypeScript, and Node.js, it automates the full pipeline: scraping 65+ HD chapter pages via anti-CORS image proxy, detecting comic panels and speech bubbles via OCR, synthesizing multi-role AI scripts, generating natural Vietnamese voiceovers with Web Speech / TTS, and exporting ready-to-render CapCut draft projects (.json/XML) with 5-track NLE timelines and Ken Burns motion effects.",
      vi: "TunaMagaRecap là Manga Studio AI Native OS tự động hóa quy trình sản xuất video recap truyện tranh (Manga/Manhwa/Manhua) chỉ với 1-Click. Được xây dựng với React 19, TypeScript và Node.js, hệ thống tích hợp đầy đủ: Cào 65+ trang ảnh chapter độ phân giải cao vượt tường lửa CDN, nhận diện khung tranh (Panels) & bóng thoại OCR, biên soạn kịch bản AI đa phong cách, lồng tiếng Voice TTS tiếng Việt, sinh phụ đề tự động và xuất dự án CapCut (.json/XML) với timeline 5-track NLE và hiệu ứng chuyển động Ken Burns."
    },
    features: {
      en: [
        "1-Click Full Automation Pipeline: From chapter URL to complete recap video.",
        "Smart Anti-CORS CDN Image Proxy bypassing hotlink & 403 Forbidden protection.",
        "Speech Bubble OCR & Panel Split bounding box detection.",
        "AI Script Director with 8 custom narrative and analytical review styles.",
        "Vietnamese Natural Voice TTS Studio & customizable TikTok/Anime subtitle generator.",
        "5-Track NLE Video Timeline with Ken Burns motion & 1-Click CapCut Draft (.json) export."
      ],
      vi: [
        "Quy trình tự động hóa toàn diện 1-Click: Từ link chapter truyện đến video hoàn chỉnh.",
        "Proxy hình ảnh vượt tường lửa CDN chống hotlink và lỗi 403 Forbidden.",
        "Nhận diện bóng thoại OCR & Tách khung tranh Panels tự động với Bounding Box.",
        "AI Script Director biên soạn kịch bản recap phân tích chi tiết với 8 chế độ.",
        "Lồng tiếng Voice TTS tiếng Việt truyền cảm & Sinh phụ đề tự động chuẩn TikTok/Anime.",
        "Dựng sẵn 5-track NLE Video Timeline hiệu ứng Ken Burns & Xuất file dự án CapCut (.json) 1-Click."
      ]
    },
    language: "TypeScript",
    category: "web",
    stars: 0,
    githubUrl: "https://github.com/Tunaanhgamedev/TunaMagaRecap",
    customTags: ["React 19", "TypeScript", "TailwindCSS", "AI Studio", "OCR Panel", "CapCut Export", "Voice TTS", "Vite"]
  },
  {
    id: "av-engapp",
    name: "Nebula AI English",
    repoName: "AV_EngApp",
    image: "project_av_engapp.jpg",
    liveUrl: "https://va-eng-tunamoi.vercel.app/",
    description: {
      en: "AI-Powered English Learning platform (EngBot AI Mentor). Features Speaking AI, Writing Journal, Pronunciation Lab, 5 Tenses AI, TOEIC/IELTS Center & Spaced Repetition.",
      vi: "Nền tảng học tiếng Anh tích hợp Trí tuệ Nhân tạo (EngBot - AI English Mentor). Cung cấp Speaking AI, Writing Journal, Pronunciation Lab, 5 Tenses AI, TOEIC/IELTS Center và Spaced Repetition."
    },
    longDescription: {
      en: "Nebula AI English is a comprehensive AI-powered English learning ecosystem built with Next.js, React, and TypeScript. Integrated with state-of-the-art AI models to help learners master 4 core skills (Listening, Speaking, Reading, Writing), real-time grammar feedback, Spaced Repetition flashcards, TOEIC/IELTS exam centers, and an interactive Music Hub.",
      vi: "Nebula AI English là một hệ sinh thái học tiếng Anh thông minh toàn diện được xây dựng với Next.js, React và TypeScript. Tích hợp các mô hình AI tiên tiến trợ giúp người học rèn luyện 4 kỹ năng (Nghe, Nói, Đọc, Viết), phân tích ngữ pháp thời gian thực, học từ vựng Flashcard theo thuật toán Spaced Repetition, cùng các trung tâm luyện thi TOEIC / IELTS và Music Hub sinh động."
    },
    features: {
      en: [
        "EngBot - 24/7 Interactive AI English Mentor & Tutor.",
        "Speaking AI & Writing Journal with instant error correction feedback.",
        "Pronunciation Lab & Audio pitch/intonation analysis.",
        "AI Translator & 5 Tenses AI for contextual grammar explanations.",
        "Vocabulary Flashcards, Spaced Repetition Review System & My Notebook.",
        "Standardized TOEIC Center & IELTS Practice Modules.",
        "Interactive Quiz & Games, Global Leaderboard & Music Hub."
      ],
      vi: [
        "EngBot - Trợ lý AI Mentor tương tác và hướng dẫn học tiếng Anh 24/7.",
        "Luyện Speaking AI & Viết nhật ký Writing Journal với phản hồi sửa lỗi tức thì.",
        "Phòng lab luyện phát âm Pronunciation & Phân tích ngữ điệu âm thanh.",
        "AI Translator & 5 Tenses AI giải thích thời thì và ngữ pháp theo ngữ cảnh.",
        "Flashcards từ vựng, Spaced Repetition Review System & Sổ tay My Notebook.",
        "Trung tâm luyện thi TOEIC Center & IELTS Center chuẩn hóa.",
        "Quiz & Games tương tác, Bảng xếp hạng Leaderboard & Music Hub bài hát."
      ]
    },
    language: "TypeScript",
    category: "web",
    stars: 1,
    githubUrl: "https://github.com/Tunaanhgamedev/AV_EngApp",
    customTags: ["Next.js", "React", "TypeScript", "AI Mentor", "Spaced Repetition", "TailwindCSS"]
  },
  {
    id: "block-puzzle",
    name: "Block Puzzle Web Game",
    repoName: "Block_Puzzle",
    image: "project_blockpuzzle.jpg",
    liveUrl: "https://tunaanhgamedev.github.io/Block_Puzzle/",
    description: {
      en: "Classic block puzzle browser game built with JavaScript & HTML5 Canvas. Features intuitive drag-and-drop, grid collision, line clearing, and combo scoring.",
      vi: "Game xếp hình Block Puzzle cổ điển chạy trực tiếp trên trình duyệt bằng JavaScript & HTML5 Canvas. Tính năng kéo thả khối gạch, tính điểm combo nổ hàng và xử lý va chạm ma trận."
    },
    longDescription: {
      en: "Block Puzzle is an addictive 2D browser puzzle game created with Vanilla JavaScript on HTML5 Canvas. Players drag diverse polyomino block shapes onto an 8x8 grid matrix to complete full horizontal or vertical lines. The project features clean state management, smooth animation loops, collision detection, and combo score multipliers.",
      vi: "Block Puzzle là trò chơi xếp hình 2D hấp dẫn được phát triển bằng Vanilla JavaScript và đồ họa HTML5 Canvas. Người chơi kéo thả các khối gạch đa dạng hình thù vào ma trận ô lưới 8x8 để lấp đầy các hàng ngang hoặc cột dọc. Dự án chú trọng vào thuật toán xử lý ma trận va chạm, animation nổ điểm mượt mà và hệ thống nhân điểm combo."
    },
    features: {
      en: [
        "Smooth block drag-and-drop controls optimized for desktop & touch screens.",
        "8x8 Grid matrix logic with dynamic line-clearing & combo multiplier mechanics.",
        "Game over condition detection & high score persistence via LocalStorage.",
        "Lightweight Vanilla JS rendering running at 60 FPS directly on web browsers.",
        "Live web deployment available at GitHub Pages."
      ],
      vi: [
        "Cơ chế kéo thả khối gạch mượt mà tối ưu cho cả chuột máy tính & màn hình cảm ứng.",
        "Thuật toán ma trận ô lưới 8x8 xử lý ăn hàng ngang/dọc và tính điểm combo nhân bù.",
        "Tự động kiểm tra điều kiện thua (Game Over) & Lưu kỷ lục điểm cao vào LocalStorage.",
        "Đồ họa Vanilla JS siêu nhẹ chạy mượt 60 FPS trực tiếp trên mọi trình duyệt.",
        "Trải nghiệm chơi trực tuyến tức thì qua GitHub Pages."
      ]
    },
    language: "JavaScript",
    category: "game",
    stars: 0,
    githubUrl: "https://github.com/Tunaanhgamedev/Block_Puzzle",
    customTags: ["HTML5 Canvas", "Game Logic", "Grid Matrix", "Web Game", "Drag & Drop"]
  },
  {
    id: "stick-war",
    name: "Stick War Legacy Clone",
    repoName: "StickWarLegacy",
    image: "project_stickwar.jpg",
    description: {
      en: "Classic strategy game recreated with pure Vanilla JavaScript on HTML5 Canvas. Implements troop AI control, squad formation, and resource mining loops.",
      vi: "Trò chơi chiến thuật cổ điển dựng lại bằng JavaScript thuần trên HTML5 Canvas. Triển khai AI điều khiển quân lính, cơ chế dàn trận và khai thác tài nguyên."
    },
    longDescription: {
      en: "Recreation of the popular strategy game Stick War Legacy using pure JavaScript on browser canvas. The project focuses on AI state machines controlling army movement, targeting, and battle tactics in real-time.",
      vi: "Dự án tái hiện tựa game chiến thuật nổi tiếng Stick War Legacy bằng JavaScript thuần trên trình duyệt. Game tập trung vào thuật toán trí tuệ nhân tạo (AI) điều khiển hành vi dàn trận, di chuyển và tấn công của quân lính."
    },
    features: {
      en: [
        "Squad AI pathfinding and automatic enemy target selection.",
        "Gold resource mining & army stat upgrade mechanics.",
        "Direct rendering on HTML5 Canvas optimized for smooth 60 FPS.",
        "Drag-and-drop & keyboard shortcut controls for real-time strategy."
      ],
      vi: [
        "Hệ thống AI quân lính tự động tìm đường và chọn mục tiêu kẻ thù.",
        "Cơ chế khai thác tài nguyên Vàng & Nâng cấp chỉ số quân đội.",
        "Vẽ đồ họa trực tiếp trên HTML5 Canvas tối ưu 60 FPS mượt mà.",
        "Hệ thống điều khiển kéo thả & phím tắt cho trận chiến thời gian thực."
      ]
    },
    language: "JavaScript",
    category: "game",
    stars: 0,
    githubUrl: "https://github.com/Tunaanhgamedev/StickWarLegacy",
    customTags: ["AI Control", "Game Loop", "Raw JS Canvas", "60 FPS"]
  },
  {
    id: "rpg-topdown",
    name: "2D TopDown RPG Engine",
    repoName: "2D_TopDown",
    image: "project_rpg.jpg",
    description: {
      en: "Top-down RPG game engine built with Unity & C#. Features 8-directional movement, Inventory, Combat, and Enemy AI Behavior Trees.",
      vi: "Game nhập vai góc nhìn từ trên xuống trong Unity C#. Triển khai hệ thống di chuyển 8 hướng, Inventory, Combat và AI Behavior Tree cho quái vật."
    },
    longDescription: {
      en: "A complete 2D top-down RPG framework developed with Unity and C#. Emphasizes clean architecture using ScriptableObjects for item management and Finite State Machines (FSM) for character and monster behavior.",
      vi: "Một game engine 2D Top-Down phát triển trên Unity và C#. Dự án chú trọng vào kiến trúc mã nguồn sạch, tách biệt logic game bằng ScriptableObjects và quản lý trạng thái phức tạp với Finite State Machine (FSM)."
    },
    features: {
      en: [
        "Smooth 8-way directional controller with precise hitboxes.",
        "Modular Inventory & Item equipping powered by ScriptableObjects.",
        "Monster AI using Finite State Machines (FSM) & Behavior Trees.",
        "Combat particle effects, floating damage numbers & item drop systems."
      ],
      vi: [
        "Điều khiển di chuyển 8 hướng mượt mà với xử lý va chạm chính xác.",
        "Hệ thống Inventory & Trang bị vật phẩm động bằng ScriptableObjects.",
        "AI kẻ địch ứng dụng Finite State Machine (FSM) và Behavior Tree.",
        "Hiệu ứng chiến đấu, thanh máu, sát thương nhảy số và drop item."
      ]
    },
    language: "C#",
    category: "game",
    stars: 0,
    githubUrl: "https://github.com/Tunaanhgamedev/2D_TopDown",
    customTags: ["Unity 2D", "C# Gameplay", "AI Behavior Tree", "FSM"]
  },
  {
    id: "secure-chat",
    name: "Secure Chat Messenger",
    repoName: "Secure_Chat",
    image: "project_chat.jpg",
    description: {
      en: "Privacy-first mobile chat application built with Kotlin on Android. End-to-End Encryption (E2EE), secure auth, and real-time Firebase sync.",
      vi: "Ứng dụng nhắn tin bảo mật phát triển bằng Kotlin trên Android. Mã hóa đầu cuối (E2EE), xác thực an toàn và đồng bộ thời gian thực qua Firebase."
    },
    longDescription: {
      en: "Android native mobile messaging app engineered with privacy as top priority. Thanks to End-to-End Encryption (E2EE), only the sender and recipient can read sent chat contents.",
      vi: "Ứng dụng nhắn tin di động Android được thiết kế ưu tiên tính riêng tư và bảo mật. Nhờ cơ chế mã hóa E2EE, chỉ người gửi và người nhận mới có thể đọc được nội dung tin nhắn."
    },
    features: {
      en: [
        "End-to-End Encryption (E2EE) cryptographic algorithm.",
        "Real-time message & online status synchronization via Firebase.",
        "Secure user authentication with Firebase Auth.",
        "Android Native Material Design UI built with Kotlin."
      ],
      vi: [
        "Thuật toán mã hóa tin nhắn đầu cuối (E2EE) bảo mật tuyệt đối.",
        "Đồng bộ tin nhắn & trạng thái online/offline thời gian thực qua Firebase.",
        "Xác thực người dùng an toàn với Firebase Auth.",
        "Giao diện Android Native chuẩn Material Design với Kotlin."
      ]
    },
    language: "Kotlin",
    category: "app",
    stars: 0,
    githubUrl: "https://github.com/Tunaanhgamedev/Secure_Chat",
    customTags: ["Android SDK", "E2EE", "Firebase", "Realtime Sync"]
  },
  {
    id: "ui-sql",
    name: "UI SQL Database Manager",
    repoName: "UI_SQL",
    image: null,
    description: {
      en: "Desktop database management GUI written in C#. Features intuitive connection handling, custom SQL query execution, and dynamic data tables.",
      vi: "Công cụ quản lý cơ sở dữ liệu trên máy tính bằng C#. Giao diện trực quan kết nối, chạy câu lệnh SQL tự do và hiển thị kết quả dạng bảng."
    },
    longDescription: {
      en: "A handy desktop client allowing developers to query SQL databases quickly without launching bulky enterprise tools. Offers syntax highlighting and responsive query execution.",
      vi: "Công cụ desktop hữu ích hỗ trợ các nhà phát triển thao tác với cơ sở dữ liệu SQL nhanh chóng mà không cần mở các phần mềm cồng kềnh. Giao diện trực quan tối ưu hóa tốc độ thực thi truy vấn."
    },
    features: {
      en: [
        "Manage and save multiple database connection profiles.",
        "SQL Query editor with syntax highlighting.",
        "Interactive grid view displaying query result sets.",
        "Export results quickly to CSV / JSON files."
      ],
      vi: [
        "Quản lý & lưu trữ thông tin kết nối nhiều cơ sở dữ liệu.",
        "Trình soạn thảo SQL có tô màu cú pháp (Syntax Highlighting).",
        "Hiển thị kết quả truy vấn dạng bảng dữ liệu tương tác nhanh.",
        "Xuất dữ liệu kết quả ra file CSV / JSON dễ dàng."
      ]
    },
    language: "C#",
    category: "tool",
    stars: 0,
    githubUrl: "https://github.com/Tunaanhgamedev/UI_SQL",
    customTags: ["C# Desktop", ".NET Windows Form", "Database Client"]
  },
  {
    id: "tts-offline",
    name: "Offline TTS Engine",
    repoName: "TTS_offlineVoice",
    image: null,
    description: {
      en: "Offline Text-to-Speech audio engine written in TypeScript. Supports local language voice packs without requiring an active internet connection.",
      vi: "Công cụ chuyển đổi văn bản thành giọng nói ngoại tuyến bằng TypeScript. Hỗ trợ nhiều gói ngôn ngữ cục bộ mà không cần kết nối mạng."
    },
    longDescription: {
      en: "Offline Text-to-Speech synthesis tool that converts long text to natural voice directly on client devices without sending data to external cloud servers.",
      vi: "Ứng dụng tổng hợp giọng nói ngoại tuyến (Offline Text-to-Speech) giúp đọc văn bản tự động trực tiếp trên thiết bị mà không cần truyền dữ liệu lên máy chủ đám mây."
    },
    features: {
      en: [
        "Real-time offline speech synthesis with near-zero latency.",
        "Customizable reading speed, pitch, and voice volume.",
        "Long text processing & intelligent sentence boundary detection.",
        "Integrated Web Speech API & TypeScript audio engine."
      ],
      vi: [
        "Tổng hợp giọng nói trực tiếp offline với độ trễ cực thấp.",
        "Tùy chỉnh tốc độ đọc, cao độ (Pitch) và âm lượng voice.",
        "Hỗ trợ đọc văn bản dài và phân đoạn câu thông minh.",
        "Tích hợp Web Speech API và thư viện âm thanh TypeScript."
      ]
    },
    language: "TypeScript",
    category: "tool",
    stars: 0,
    githubUrl: "https://github.com/Tunaanhgamedev/TTS_offlineVoice",
    customTags: ["Speech Synthesis", "Offline API", "Web Voice Engine"]
  }
];

// --- TECH STACK DATA ---
const TECH_DATA = {
  gamedev: [
    { name: "Unity Engine", icon: "unity" },
    { name: "C# Scripting", icon: "cs" },
    { name: "Gameplay Math", icon: "custom-math" },
    { name: "2D/3D Physics", icon: "custom-physics" },
    { name: "AI Behavior Trees", icon: "custom-ai" }
  ],
  languages: [
    { name: "C++", icon: "cpp" },
    { name: "C#", icon: "cs" },
    { name: "Java", icon: "java" },
    { name: "Kotlin", icon: "kotlin" },
    { name: "TypeScript", icon: "ts" },
    { name: "JavaScript", icon: "js" },
    { name: "Python", icon: "python" },
    { name: "PHP", icon: "php" }
  ],
  frameworks: [
    { name: "Next.js", icon: "nextjs" },
    { name: "React", icon: "react" },
    { name: "Node.js", icon: "nodejs" },
    { name: "Express", icon: "express" },
    { name: "Spring Boot", icon: "spring" },
    { name: "Laravel", icon: "laravel" }
  ],
  tools: [
    { name: "Git", icon: "git" },
    { name: "GitHub", icon: "github" },
    { name: "Docker", icon: "docker" },
    { name: "PostgreSQL", icon: "postgres" },
    { name: "MySQL", icon: "mysql" },
    { name: "MongoDB", icon: "mongodb" },
    { name: "Supabase", icon: "supabase" },
    { name: "Firebase", icon: "firebase" },
    { name: "Redis", icon: "redis" },
    { name: "Postman", icon: "postman" },
    { name: "Linux", icon: "linux" },
    { name: "VS Code", icon: "vscode" }
  ]
};

// --- APP INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initNavbar();
  initLanguageToggle();
  initParticleCanvas();
  initTypingEffect();
  initScrollReveals();
  initTechTabs();
  renderFeaturedProjects();
  initProjectsFilter();
  initProjectModal();
  fetchAndRenderGithubRepos();
  initContactForm();
  initScrollTopBtn();
});

// --- LANGUAGE TOGGLE ENGINE (i18n) ---
function initLanguageToggle() {
  const toggleBtn = document.getElementById("lang-toggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "vi" : "en";
    localStorage.setItem("portfolio_lang", currentLang);
    applyLanguage(currentLang);
  });

  applyLanguage(currentLang);
}

function applyLanguage(lang) {
  const langCodeSpan = document.getElementById("lang-code");
  if (langCodeSpan) {
    langCodeSpan.innerText = lang.toUpperCase();
  }

  const dict = TRANSLATIONS[lang] || TRANSLATIONS["en"];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      if (dict[key].includes("<")) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  // Update input placeholders
  if (dict.form_name_ph) {
    const el = document.getElementById("name");
    if (el) el.placeholder = dict.form_name_ph;
  }
  if (dict.form_email_ph) {
    const el = document.getElementById("email");
    if (el) el.placeholder = dict.form_email_ph;
  }
  if (dict.form_subject_ph) {
    const el = document.getElementById("subject");
    if (el) el.placeholder = dict.form_subject_ph;
  }
  if (dict.form_msg_ph) {
    const el = document.getElementById("message");
    if (el) el.placeholder = dict.form_msg_ph;
  }

  // Re-render featured projects for current language
  const activeFilterBtn = document.querySelector(".projects-filter .filter-btn.active");
  const filter = activeFilterBtn ? activeFilterBtn.dataset.filter : "all";
  renderFeaturedProjects(filter);
  renderRepositories();
  renderProjectExperience();
}

function renderProjectExperience() {
  const timeline = document.querySelector(".timeline");
  timeline.querySelectorAll(".recent-project").forEach(item => item.remove());
  const selected = ["phaser-shooter", "threads-studio", "socialflow", "tuna-maga-recap"];
  const entries = selected.map(id => {
    const project = FEATURED_PROJECTS.find(item => item.id === id);
    const highlights = id === "tuna-maga-recap"
      ? (currentLang === "vi"
        ? ["Nhận diện khung tranh và lời thoại bằng OCR.", "Tạo lời đọc tiếng Việt và xuất bản dựng sang CapCut."]
        : ["Detected comic panels and dialogue with OCR.", "Generated Vietnamese narration and exported drafts to CapCut."])
      : project.features[currentLang];
    return `<div class="timeline-item recent-project">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-header">
          <h4 class="timeline-title">${id === "tuna-maga-recap" ? "TunaMagaRecap" : project.name}</h4>
          <span class="timeline-date">${project.customTags.slice(0, 2).join(" / ")}</span>
        </div>
        <a class="project-link" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer"><i class="fab fa-github"></i> GitHub</a>
        <ul class="timeline-desc">${highlights.map(text => `<li>${text}</li>`).join("")}</ul>
      </div>
    </div>`;
  });
  timeline.insertAdjacentHTML("afterbegin", entries.join(""));
}

// --- PRELOADER FADE OUT ---
function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  
  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.classList.add("loaded");
    }, 400);
  });

  // Fallback in case load event already fired
  setTimeout(() => {
    preloader.classList.add("loaded");
  }, 1500);
}

// --- SCROLL TO TOP BUTTON ---
function initScrollTopBtn() {
  const scrollTopBtn = document.getElementById("scroll-top");
  if (!scrollTopBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  });
}

// --- NAVBAR SCROLL & MOBILE MENU ---
function initNavbar() {
  const header = document.querySelector("header");
  const nav = document.querySelector("nav");
  const navToggle = document.querySelector(".mobile-nav-toggle");
  const navLinks = document.querySelectorAll("nav a");

  // Sticky header on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    
    // Highlight nav link based on scroll position
    let fromTop = window.scrollY + 120;
    navLinks.forEach(link => {
      let section = document.querySelector(link.hash);
      if (
        section.offsetTop <= fromTop &&
        section.offsetTop + section.offsetHeight > fromTop
      ) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  });

  // Mobile navigation toggle
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("mobile-active");
    const icon = navToggle.querySelector("i");
    if (nav.classList.contains("mobile-active")) {
      icon.className = "fas fa-times";
    } else {
      icon.className = "fas fa-bars";
    }
  });

  // Close mobile nav when clicking a link
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("mobile-active");
      navToggle.querySelector("i").className = "fas fa-bars";
    });
  });
}

// --- INTERACTIVE CANVAS PARTICLES ---
function initParticleCanvas() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = [];
  const properties = {
    particleColor: "rgba(0, 242, 254, 0.45)",
    lineColor: "rgba(155, 81, 224, 0.08)",
    particleRadius: 2.2,
    particleCount: Math.min(65, Math.floor(window.innerWidth / 20)),
    particleMaxVelocity: 0.6,
    lineLength: 140,
  };

  const mouse = {
    x: null,
    y: null,
    radius: 120
  };

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener("mouseout", () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.velocityX = (Math.random() * 2 - 1) * properties.particleMaxVelocity;
      this.velocityY = (Math.random() * 2 - 1) * properties.particleMaxVelocity;
    }

    position() {
      this.x += this.velocityX;
      this.y += this.velocityY;

      // Bounce off walls
      if (this.x < 0 || this.x > width) this.velocityX *= -1;
      if (this.y < 0 || this.y > height) this.velocityY *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, properties.particleRadius, 0, Math.PI * 2);
      ctx.fillStyle = properties.particleColor;
      ctx.fill();
    }
  }

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < properties.lineLength) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const alpha = 1 - distance / properties.lineLength;
          ctx.strokeStyle = `rgba(0, 242, 254, ${alpha * 0.15})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
      
      // Interact with mouse
      if (mouse.x !== null) {
        const dx = particles[i].x - mouse.x;
        const dy = particles[i].y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          const alpha = 1 - distance / mouse.radius;
          ctx.strokeStyle = `rgba(155, 81, 224, ${alpha * 0.25})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
          
          // Repel slightly
          const force = (mouse.radius - distance) / mouse.radius;
          particles[i].x += (dx / distance) * force * 1.5;
          particles[i].y += (dy / distance) * force * 1.5;
        }
      }
    }
  }

  function setup() {
    for (let i = 0; i < properties.particleCount; i++) {
      particles.push(new Particle());
    }
  }

  function loop() {
    ctx.clearRect(0, 0, width, height);
    
    // Subtle mesh background grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.003)";
    ctx.lineWidth = 1;
    const gridSize = 80;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    particles.forEach(p => {
      p.position();
      p.draw();
    });
    drawLines();
    requestAnimationFrame(loop);
  }

  setup();
  loop();
}

// --- LIGHTWEIGHT TYPING EFFECT ---
function initTypingEffect() {
  const target = document.querySelector(".hero-typed");
  if (!target) return;

  const words = [
    "Game Developer",
    "Gameplay Programmer",
    "IT Student",
    "Software Creator"
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];
    let displayText = "";

    if (isDeleting) {
      displayText = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      displayText = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 120;
    }

    target.innerHTML = `${displayText}<span class="typed-cursor">|</span>`;

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2200; // Wait at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 400; // Pause before typing next
    }

    setTimeout(type, typeSpeed);
  }

  setTimeout(type, 1000);
}

// --- SCROLL REVEALS (FADE-IN EFFECT) ---
function initScrollReveals() {
  const reveals = document.querySelectorAll(".reveal");
  
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target); // Reveal only once
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }
  );

  reveals.forEach(el => revealObserver.observe(el));
}

// --- TECH STACK INTERACTIVE TABS ---
function initTechTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  const techGrid = document.querySelector(".tech-grid");
  if (!tabs.length || !techGrid) return;

  function renderCategory(category) {
    techGrid.style.opacity = 0;
    techGrid.style.transform = "translateY(10px)";
    
    setTimeout(() => {
      techGrid.innerHTML = "";
      const skills = TECH_DATA[category];
      
      skills.forEach(skill => {
        const card = document.createElement("div");
        card.className = "tech-card glass-card reveal active";
        
        let iconHtml = "";
        // Render custom svgs or fallback to skillicons url
        if (skill.icon.startsWith("custom-")) {
          // Special graphic icons
          const symbol = skill.icon === "custom-math" ? "∑" : (skill.icon === "custom-physics" ? "⚙" : "🧠");
          iconHtml = `<div style="font-size: 2.2rem; color: var(--accent-cyan); font-weight: bold; font-family: var(--font-hud)">${symbol}</div>`;
        } else {
          iconHtml = `<img src="https://skillicons.dev/icons?i=${skill.icon}" alt="${skill.name}" style="width: 42px; height: 42px;" />`;
        }
        
        card.innerHTML = `
          <div class="tech-icon">${iconHtml}</div>
          <div class="tech-name">${skill.name}</div>
        `;
        techGrid.appendChild(card);
      });
      
      techGrid.style.opacity = 1;
      techGrid.style.transform = "translateY(0)";
    }, 200);
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderCategory(tab.dataset.tab);
    });
  });

  // Load first category initially
  renderCategory("gamedev");
}

// --- PROJECTS CATEGORY FILTERING ---
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll(".projects-filter .filter-btn");
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter || "all";
      renderFeaturedProjects(filter);
    });
  });
}

// --- RENDER FEATURED PROJECTS (GLOWING CARDS WITH THUMBNAILS & MODAL TRIGGER) ---
function renderFeaturedProjects(filterCategory = "all") {
  const container = document.getElementById("featured-projects-grid");
  if (!container) return;

  container.innerHTML = "";
  
  const filteredProjects = filterCategory === "all"
    ? FEATURED_PROJECTS
    : FEATURED_PROJECTS.filter(p => p.category === filterCategory);

  if (filteredProjects.length === 0) {
    const noProjMsg = currentLang === "vi" ? "Không có dự án nào thuộc danh mục này." : "No projects found in this category.";
    container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 3rem 0; font-family: var(--font-hud);">
      ${noProjMsg}
    </div>`;
    return;
  }

  const detailsText = currentLang === "vi" ? "Chi Tiết" : "Details";
  const demoText = currentLang === "vi" ? "Demo Web" : "Live Demo";

  filteredProjects.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card glass-card reveal active";
    
    let mediaContent = "";
    if (project.icon) {
      mediaContent = `<div class="project-cover cover-${project.id}" aria-hidden="true">
        <i class="fas ${project.icon}"></i><strong>${project.name}</strong>
      </div>`;
    } else if (project.image) {
      mediaContent = `<img src="${project.image}" alt="${project.name}" class="project-thumb-img" />`;
    } else {
      let codeGraphic = `using UnityEngine;\npublic class ${project.repoName} : MonoBehaviour {\n    void Update() { Move(); }\n}`;
      if (project.language === "TypeScript" || project.language === "JavaScript") {
        codeGraphic = `import { Game } from './engine';\nconst app = new Game({ stage: '#main' });\napp.start();`;
      }
      mediaContent = `<div class="project-code-art">${codeGraphic}</div>`;
    }

    const tagsHtml = project.customTags
      .map(tag => `<span class="tag">${tag}</span>`)
      .join("");

    const categoryLabel = project.category === "game" ? "Game Dev" : (project.category === "web" ? "Web App" : (project.category === "tool" ? "Utility" : "Mobile App"));
    const badgeClass = project.category === "game" ? "badge-purple" : "badge-cyan";

    let liveLinkHtml = "";
    if (project.liveUrl) {
      liveLinkHtml = `
        <a href="${project.liveUrl}" target="_blank" class="project-live-link">
          <span>${demoText}</span> <i class="fas fa-external-link-alt"></i>
        </a>
      `;
    }

    const desc = typeof project.description === "object"
      ? (project.description[currentLang] || project.description.en)
      : project.description;

    card.innerHTML = `
      <div class="project-media clickable-media" data-id="${project.id}">
        ${mediaContent}
        <div class="project-media-hover-overlay">
          <span class="btn-hover-view"><i class="fas fa-search-plus"></i> ${detailsText}</span>
        </div>
        <div class="project-badge-overlay">
          <span class="badge ${badgeClass}">${categoryLabel}</span>
        </div>
        <div class="project-icon-overlay">
          <i class="${getProjectCategoryIcon(project.category)} text-accent" style="font-size: 1.3rem; color: ${project.category === "game" ? "var(--accent-purple)" : "var(--accent-cyan)"}"></i>
        </div>
      </div>
      <div class="project-content">
        <h3 class="project-name clickable-title" data-id="${project.id}">${project.name}</h3>
        <p class="project-desc">${desc}</p>
        <div class="project-tags">
          ${tagsHtml}
        </div>
        <div class="project-footer">
          <button class="btn-detail-trigger" data-id="${project.id}">
            <span>${detailsText}</span> <i class="fas fa-arrow-right"></i>
          </button>
          <div style="display:flex; gap:0.75rem; align-items:center;">
            ${liveLinkHtml}
            <a href="${project.githubUrl}" target="_blank" class="project-link">
              <span>GitHub</span> <i class="fab fa-github"></i>
            </a>
          </div>
        </div>
      </div>
    `;
    
    container.appendChild(card);
  });

  // Attach modal trigger click handlers
  document.querySelectorAll(".clickable-media, .clickable-title, .btn-detail-trigger").forEach(el => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = el.dataset.id;
      if (id) openProjectModal(id);
    });
  });
}

// --- PROJECT DETAIL MODAL SYSTEM ---
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener("click", closeProjectModal);
  
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeProjectModal();
    }
  });
}

function openProjectModal(id) {
  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-body-content");
  if (!modal || !modalContent) return;

  const project = FEATURED_PROJECTS.find(p => p.id === id);
  if (!project) return;

  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS["en"];

  const categoryLabel = project.category === "game" ? "Game Dev" : (project.category === "web" ? "Web App" : (project.category === "tool" ? "Utility" : "Mobile App"));
  const badgeClass = project.category === "game" ? "badge-purple" : "badge-cyan";

  const tagsHtml = project.customTags
    .map(tag => `<span class="tag">${tag}</span>`)
    .join("");

  const rawFeatures = typeof project.features === "object" && !Array.isArray(project.features)
    ? (project.features[currentLang] || project.features.en)
    : (project.features || []);

  const featuresHtml = rawFeatures
    .map(feat => `<li><i class="fas fa-check-circle cyan-glow-text"></i> ${feat}</li>`)
    .join("");

  const longDesc = typeof project.longDescription === "object"
    ? (project.longDescription[currentLang] || project.longDescription.en)
    : (project.longDescription || project.description);

  let imageHeader = "";
  if (project.image) {
    imageHeader = `
      <div class="modal-img-container">
        <img src="${project.image}" alt="${project.name}" class="modal-banner-img" />
      </div>
    `;
  }

  let liveDemoButton = "";
  if (project.liveUrl) {
    liveDemoButton = `
      <a href="${project.liveUrl}" target="_blank" class="btn btn-primary" style="background: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%); color: #000; font-weight: 700;">
        <span>${dict.modal_btn_live || "Live Web Experience"}</span>
        <i class="fas fa-external-link-alt"></i>
      </a>
    `;
  }

  modalContent.innerHTML = `
    ${imageHeader}
    <div class="modal-project-header">
      <div style="display:flex; gap:0.5rem; align-items:center;">
        <span class="badge ${badgeClass}">${categoryLabel}</span>
        <span class="badge badge-cyan">${project.language}</span>
      </div>
      <h2 class="modal-project-title">${project.name}</h2>
    </div>

    <p class="modal-project-desc">${longDesc}</p>

    <div class="modal-section-title"><i class="fas fa-star icon-cyan"></i> ${dict.modal_features_title || "Key Features"}</div>
    <ul class="modal-features-list">
      ${featuresHtml}
    </ul>

    <div class="modal-section-title"><i class="fas fa-layer-group icon-purple"></i> ${dict.modal_tech_title || "Tech Stack Used"}</div>
    <div class="project-tags" style="margin-bottom: 1.5rem;">
      ${tagsHtml}
    </div>

    <div class="modal-actions">
      ${liveDemoButton}
      <a href="${project.githubUrl}" target="_blank" class="btn btn-secondary">
        <span>${dict.modal_btn_source || "View Source Code"}</span>
        <i class="fab fa-github"></i>
      </a>
      <button class="btn btn-secondary" onclick="closeProjectModal()">
        <span>${dict.modal_btn_close || "Close Window"}</span>
        <i class="fas fa-times"></i>
      </button>
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function getProjectCategoryIcon(cat) {
  switch (cat) {
    case "game": return "fas fa-gamepad";
    case "web": return "fas fa-globe";
    case "app": return "fas fa-mobile-alt";
    default: return "fas fa-tools";
  }
}

// --- DYNAMIC GITHUB API FETCH & RENDER ---
let projectRepos = FALLBACK_REPOS;
let showAllRepos = false;

async function fetchAndRenderGithubRepos() {
  try {
    const response = await fetch("https://api.github.com/users/Tunaanhgamedev/repos?per_page=100&sort=pushed");
    if (!response.ok) throw new Error(response.status);
    const repos = await response.json();
    document.getElementById("stat-repos-count").textContent = repos.length;
    projectRepos = repos.filter(repo => repo.name !== "Tunaanhgamedev" && !repo.fork);
    renderRepositories();
  } catch (error) {
    console.warn("Using the bundled GitHub snapshot", error);
  }
}

function renderRepositories() {
  const container = document.getElementById("all-repos-grid");
  const footer = document.querySelector(".repos-hub-footer");
  container.replaceChildren();
  footer.replaceChildren();
  const repos = projectRepos;
  const featuredNames = FEATURED_PROJECTS.map(fp => fp.repoName);
  const remainingRepos = repos.filter(r => !featuredNames.includes(r.name));

  if (remainingRepos.length === 0) {
    const emptyMsg = currentLang === "vi" ? "Không tìm thấy dự án phụ nào khác." : "No additional secondary repositories found.";
    container.innerHTML = `<div style="grid-column:1/-1; text-align:center; color:var(--text-muted)">${emptyMsg}</div>`;
    return;
  }

  renderRepoGrid(showAllRepos ? remainingRepos : remainingRepos.slice(0, 8), container);
  if (remainingRepos.length <= 8) return;

  const button = document.createElement("button");
  button.className = "btn btn-secondary";
  button.setAttribute("aria-expanded", String(showAllRepos));
  button.setAttribute("aria-controls", container.id);
  button.textContent = showAllRepos
    ? (currentLang === "vi" ? "Thu gọn" : "Show fewer")
    : (currentLang === "vi" ? `Xem tất cả (${remainingRepos.length})` : `View all (${remainingRepos.length})`);
  button.onclick = () => {
    showAllRepos = !showAllRepos;
    renderRepositories();
    footer.firstElementChild.focus();
  };
  footer.appendChild(button);
}

function renderRepoGrid(list, targetElement) {
  const dateLocale = currentLang === "vi" ? "vi-VN" : "en-US";
  const updatedPrefix = currentLang === "vi" ? "CN:" : "Upd:";
  const sourceText = currentLang === "vi" ? "Mã Nguồn" : "Source Code";

  list.forEach(repo => {
    const card = document.createElement("div");
    card.className = "project-card glass-card reveal active";
    card.style.height = "auto";
    card.style.minHeight = "230px";
    
    const formattedDate = new Date(repo.pushed_at).toLocaleDateString(dateLocale, {
      year: "numeric",
      month: "short"
    });



    card.innerHTML = `
      <div class="project-content" style="padding: 1.5rem; justify-content: space-between; gap: 0.75rem;">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <div style="display:flex; align-items:center; gap: 0.5rem;">
              <span class="badge badge-cyan" style="font-size: 0.6rem; padding: 0.15rem 0.4rem;">${repo.language || "—"}</span>
            </div>
            <span style="font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-hud)">${updatedPrefix} ${formattedDate}</span>
          </div>
          <h4 class="project-name" style="font-size: 1.1rem; margin-bottom: 0.5rem;">${repo.name}</h4>
          <p class="project-desc" style="font-size: 0.85rem; line-height: 1.4; color: var(--text-secondary); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
          </p>
        </div>
        <div class="project-footer" style="padding-top: 0.75rem; margin-top: 0.25rem;">
          <a href="https://github.com/Tunaanhgamedev/${encodeURIComponent(repo.name)}" target="_blank" class="project-link" style="font-size: 0.8rem">
            <span>${sourceText}</span> <i class="fab fa-github"></i>
          </a>
          <span class="project-stars ${repo.stargazers_count > 0 ? 'has-stars' : ''}" style="font-size: 0.8rem">
            <i class="fas fa-star"></i> <span>${repo.stargazers_count}</span>
          </span>
        </div>
      </div>
    `;
    const description = card.querySelector(".project-desc");
    description.textContent = repoNotes[repo.name]?.[currentLang] || repo.description || repoNotes[repo.name]?.en || "";
    if (!description.textContent) description.remove();
    targetElement.appendChild(card);
  });
}

function getLanguageColor(lang) {
  switch (lang) {
    case "C#": return "#178600";
    case "C++": return "#f34b7d";
    case "TypeScript": return "#3178c6";
    case "JavaScript": return "#f1e05a";
    case "Kotlin": return "#A97BFF";
    case "Java": return "#b07219";
    case "PHP": return "#4F5D95";
    case "HTML": return "#e34c26";
    case "CSS": return "#563d7c";
    default: return "var(--text-muted)";
  }
}

// --- INTERACTIVE CONTACT FORM ---
function initContactForm() {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type='submit']");
    const originalText = btn.innerHTML;
    
    // Simple mock submit feedback
    btn.disabled = true;
    btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> <span>Đang truyền gói tin...</span>`;
    
    setTimeout(() => {
      btn.innerHTML = `<i class="fas fa-check"></i> <span>Đã gửi thành công!</span>`;
      btn.style.background = "linear-gradient(135deg, #00FF87 0%, #60EFFF 100%)";
      form.reset();
      
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalText;
        btn.style.background = "";
      }, 3000);
    }, 1500);
  });
}
