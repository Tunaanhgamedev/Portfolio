// Local content is the source for cards, project details and the résumé.
const github = 'https://github.com/Tunaanhgamedev';
const pages = 'https://tunaanhgamedev.github.io';
const week = 'Phaser3_Game_Development/Week1';
const projects = [
  {
    id: 'topdown', repo: '2D_TopDown', title: '2D TopDown', category: 'game',
    image: 'project_rpg.jpg', tags: ['Unity', 'C#', 'ScriptableObjects'],
    en: [
      'A top-down action game with interchangeable weapons, stamina and enemy AI.',
      'I gave the sword, bow and staff a common weapon interface so the inventory can switch between melee and ranged attacks.',
      'I used ScriptableObjects for weapon data and programmed how enemies pursue the player and attack.'
    ],
    vi: [
      'Game hành động góc nhìn từ trên xuống, có hệ thống đổi vũ khí, thể lực và AI kẻ địch.',
      'Tôi dùng chung interface IWeapon cho kiếm, cung và trượng để người chơi đổi giữa đánh gần và đánh xa ngay trong kho đồ.',
      'Tôi lưu dữ liệu vũ khí bằng ScriptableObject và lập trình hành vi truy đuổi, tấn công của kẻ địch.'
    ]
  },
  {
    id: 'astro', repo: 'Internship_Dreams_Game', folder: week + '/phaser-pro-starter',
    title: 'Astro Survivors', category: 'game', image: 'assets/astro.jpg',
    tags: ['Phaser 3', 'TypeScript', 'Arcade Physics'],
    en: [
      'I built this space shooter during my first internship week. Players upgrade their ship and dodge a boss that changes attack patterns.',
      'I reused bullets and enemies through object pools. Players choose between extra shots, fire rate, damage, health and speed.',
      'The boss signals before charging, then pauses. That pause gives players a chance to counterattack. Use a keyboard to play.'
    ],
    vi: [
      'Tôi làm game bắn tàu vũ trụ này trong tuần đầu thực tập. Người chơi nâng cấp tàu và né các đợt tấn công của boss.',
      'Tôi tái sử dụng đạn và kẻ địch bằng object pool. Người chơi nâng cấp số tia đạn, tốc độ bắn, sát thương, máu hoặc tốc độ bay.',
      'Boss báo hiệu trước khi lao tới rồi dừng lại, tạo cơ hội cho người chơi phản công. Dùng bàn phím để chơi.'
    ]
  },
  {
    id: 'stick', repo: 'StickWarLegacy', title: 'Stick Commander', category: 'game',
    image: 'project_stickwar.jpg', tags: ['React', 'JavaScript', 'Canvas 2D'],
    en: [
      'A real-time strategy game about mining gold, recruiting troops and defending a base.',
      'I built commands for attack, defence and rally points. The player switches between five unit types using hotkeys.',
      'A minimap lets the player move the camera between the gold mines and the front line.'
    ],
    vi: [
      'Game chiến thuật thời gian thực về khai thác vàng, tuyển quân và phòng thủ căn cứ.',
      'Tôi xây dựng lệnh tấn công, phòng thủ và đặt điểm tập kết. Người chơi dùng phím tắt để tuyển năm loại quân.',
      'Bản đồ nhỏ giúp người chơi chuyển góc nhìn giữa mỏ vàng và tiền tuyến.'
    ]
  },
  {
    id: 'shadow', repo: 'Internship_Dreams_Game', folder: week + '/platformer_phaser3',
    title: 'Shadow Metroidvania', category: 'game', image: 'assets/shadow.jpg',
    tags: ['Phaser 3', 'TypeScript', 'Tiled'],
    en: [
      'A four-room platformer with sword combat, a dash and touch controls.',
      'I added a short grace period after leaving a ledge and buffered early jumps so a small timing error does not cost the player a jump.',
      'I mapped movement, jumping, dashing and sword attacks to both the keyboard and a virtual joystick with touch buttons. The last room holds a boss fight.'
    ],
    vi: [
      'Game đi cảnh qua bốn phòng với cơ chế chém kiếm, lướt và điều khiển cảm ứng.',
      'Tôi cho phép nhảy ngay sau khi rời mép bệ và ghi nhận lệnh nhảy sớm trước khi tiếp đất. Nhờ vậy, người chơi vẫn nhảy được khi bấm hơi lệch nhịp.',
      'Tôi hỗ trợ di chuyển, nhảy, lướt và chém kiếm bằng cả bàn phím lẫn cần điều khiển và nút ảo. Người chơi đối đầu với boss ở phòng cuối.'
    ]
  },
  {
    id: 'neon', repo: 'Block_Puzzle', title: 'Neon Grid', category: 'game',
    image: 'project_blockpuzzle.jpg', tags: ['PixiJS', 'TypeScript', 'GSAP'],
    demo: pages + '/Block_Puzzle/',
    en: [
      'A drag-and-drop block puzzle with four modes, from a timed run to a board full of obstacles.',
      'I built grid collision checks, piece rotation and line clearing. The player can switch between rotating a piece and dragging it into a gap.',
      'I used PixiJS for rendering, GSAP for transitions and Howler for sound.'
    ],
    vi: [
      'Game xếp khối kéo thả với bốn chế độ, từ đua thời gian đến vượt chướng ngại vật.',
      'Tôi xử lý va chạm trên lưới, xoay khối và xóa hàng. Người chơi có thể chuyển từ xoay sang kéo khối vào chỗ trống.',
      'Tôi dùng PixiJS để hiển thị, GSAP cho hiệu ứng chuyển động và Howler cho âm thanh.'
    ]
  },
  {
    id: 'shooter', repo: 'Shooter2D', title: 'Shooter2D', category: 'game',
    image: 'assets/shooter.svg', tags: ['Unity', 'C#', 'Physics2D'],
    en: [
      'A survival shooter with enemy waves, automatic weapons and level-up choices.',
      'I built a weapon manager, projectile collisions and a spawning system that controls when waves enter the arena.',
      'Experience from defeated enemies unlocks upgrades. I stored character data in ScriptableObjects to keep it separate from movement and combat.'
    ],
    vi: [
      'Game bắn súng sinh tồn với nhiều đợt quái, vũ khí tự động và nâng cấp khi lên cấp.',
      'Tôi lập trình hệ thống quản lý vũ khí, va chạm của đạn và thời điểm xuất hiện từng đợt quái.',
      'Kinh nghiệm khi hạ quái giúp mở nâng cấp. Tôi lưu dữ liệu nhân vật trong ScriptableObject, tách khỏi logic di chuyển và chiến đấu.'
    ]
  },
  {
    id: 'drake', repo: 'Drakefall', title: 'Drakefall', category: 'game',
    image: 'assets/drake.svg', tags: ['PixiJS', 'TypeScript', 'Howler'],
    en: [
      'A 2D action project with boss encounters, particles and a custom scene manager.',
      'I separated boss movement from attack patterns and gave the player a dedicated controller.',
      'The project uses PixiJS for rendering, a particle emitter for effects and Howler for audio.'
    ],
    vi: [
      'Game hành động 2D với các trận đánh boss, hiệu ứng hạt và bộ quản lý màn chơi.',
      'Tôi tách logic di chuyển của boss khỏi các kiểu tấn công và xây dựng bộ điều khiển riêng cho nhân vật.',
      'Dự án dùng PixiJS để hiển thị, bộ phát hạt cho hiệu ứng và Howler cho âm thanh.'
    ]
  },
  {
    id: 'trend', repo: 'TrendScope', title: 'TrendScope', category: 'web',
    tags: ['Python', 'React Flow', 'YouTube API'],
    en: ['A YouTube research workspace for Vietnam, the US and Japan.', 'I combined Google Trends CSV imports with a topic map and views for comparing channels across markets.'],
    vi: ['Công cụ nghiên cứu YouTube tại Việt Nam, Mỹ và Nhật Bản.', 'Tôi kết hợp dữ liệu CSV từ Google Trends với bản đồ chủ đề và tính năng so sánh kênh giữa các thị trường.']
  },
  {
    id: 'english', repo: 'AV_EngApp', title: 'Nebula AI English', category: 'web',
    image: 'project_av_engapp.jpg', tags: ['Next.js', 'React', 'TypeScript'],
    demo: 'https://va-eng-tunamoi.vercel.app/',
    en: ['English practice with a conversational tutor and spaced-repetition flashcards.', 'I built speaking and writing practice, pronunciation exercises and mock TOEIC and IELTS tests.'],
    vi: ['Luyện tiếng Anh với gia sư hội thoại và thẻ ghi nhớ lặp lại ngắt quãng.', 'Tôi xây dựng phần luyện nói, viết, phát âm và các bài thi thử TOEIC, IELTS.']
  },
  {
    id: 'recap', repo: 'TunaMagaRecap', title: 'TunaMagaRecap', category: 'web',
    image: 'project_tunamagarecap.jpg', tags: ['React', 'TypeScript', 'OCR'],
    en: ['A comic recap editor with Vietnamese narration and CapCut export.', 'I linked panel and dialogue detection to script writing, spoken narration, captions and a multi-track timeline.'],
    vi: ['Trình biên tập video tóm tắt truyện tranh, hỗ trợ thuyết minh tiếng Việt và xuất dự án CapCut.', 'Tôi nối phần nhận dạng khung tranh và lời thoại với bước viết kịch bản, tạo giọng đọc, phụ đề và dựng nhiều lớp.']
  },
  {
    id: 'social', repo: 'SocialFlow', title: 'SocialFlow', category: 'web',
    tags: ['Node.js', 'TypeScript', 'FFmpeg'],
    en: ['A workspace for reviewing footage and preparing vertical videos.', 'I extracted metadata and thumbnails, tracked usage rights and formatted clips for Reels.'],
    vi: ['Công cụ duyệt tư liệu và chuẩn bị video dọc.', 'Tôi trích xuất thông tin tệp và ảnh bìa, theo dõi quyền sử dụng và chuyển video sang định dạng Reels.']
  },
  {
    id: 'threads', repo: 'Threads_Studio', title: 'Threads Content Studio', category: 'tool',
    tags: ['Electron', 'TypeScript', 'FFmpeg'],
    en: ['A Windows app that turns Threads conversations into short videos.', 'I combined video layers locally and added checks for speech and video dependencies before rendering.'],
    vi: ['Ứng dụng Windows chuyển thảo luận trên Threads thành video ngắn.', 'Tôi ghép các lớp video ngay trên máy và kiểm tra công cụ xử lý giọng đọc, hình ảnh trước khi dựng.']
  },
  {
    id: 'chat', repo: 'Secure_Chat', title: 'Secure Chat Messenger', category: 'tool',
    image: 'project_chat.jpg', tags: ['Android', 'Kotlin', 'Firebase'],
    en: ['An Android messaging app with real-time sync.', 'I integrated account sign-in, encrypted messaging and Firebase updates for conversations.'],
    vi: ['Ứng dụng nhắn tin Android đồng bộ theo thời gian thực.', 'Tôi tích hợp đăng nhập, mã hóa tin nhắn và cập nhật hội thoại qua Firebase.']
  },
  {
    id: 'sql', repo: 'UI_SQL', title: 'UI SQL', category: 'tool',
    tags: ['C#', '.NET', 'Windows Forms'],
    en: ['A desktop client for querying SQL databases.', 'I built a connection manager, a query editor and a table that adapts to query results.'],
    vi: ['Ứng dụng máy tính để truy vấn cơ sở dữ liệu SQL.', 'Tôi xây dựng phần quản lý kết nối, trình soạn truy vấn và bảng hiển thị theo kết quả trả về.']
  },
  {
    id: 'tts', repo: 'TTS_offlineVoice', title: 'Offline TTS', category: 'tool',
    tags: ['TypeScript', 'Speech synthesis'],
    en: ['A text-to-speech tool that works offline.', 'The app reads text using local voice packs so it can run without an internet connection.'],
    vi: ['Công cụ chuyển văn bản thành giọng nói ngoại tuyến.', 'Ứng dụng đọc văn bản bằng các gói giọng nói có sẵn trên máy, hoạt động cả khi không có mạng.']
  }
];

// Separate demos may live in different folders of the same GitHub repository.
for (const project of projects) {
  project.source = github + '/' + project.repo;
  if (project.folder) {
    project.source += '/tree/main/' + project.folder;
    project.demo = pages + '/' + project.repo + '/' + project.folder + '/';
  }
}

// Public GitHub snapshot, 2026-12-19. Only public display fields are stored.
const snapshot = [
  {"name":"TrendScope","language":"Python","pushed_at":"2026-12-19T12:07:34Z","stargazers_count":0},
  {"name":"Internship_Dreams_Game","language":"TypeScript","pushed_at":"2026-12-19T04:12:16Z","stargazers_count":0},
  {"name":"Portfolio","language":"JavaScript","pushed_at":"2026-12-18T05:11:12Z","stargazers_count":1},
  {"name":"AV_EngApp","language":"TypeScript","pushed_at":"2026-12-15T19:51:21Z","stargazers_count":1},
  {"name":"TunaMagaRecap","language":"TypeScript","pushed_at":"2026-12-04T03:21:33Z","stargazers_count":0},
  {"name":"Threads_Studio","language":"TypeScript","pushed_at":"2026-11-21T21:11:23Z","stargazers_count":0},
  {"name":"SocialFlow","language":"TypeScript","pushed_at":"2026-11-07T16:24:51Z","stargazers_count":0},
  {"name":"Multi_Launcher","language":"JavaScript","pushed_at":"2026-11-02T16:49:19Z","stargazers_count":0},
  {"name":"SnapAI","language":"JavaScript","pushed_at":"2026-10-27T14:43:51Z","stargazers_count":0},
  {"name":"Cinema","language":"Java","pushed_at":"2026-10-20T14:49:27Z","stargazers_count":0},
  {"name":"DSA_LeetCode","language":"JavaScript","pushed_at":"2026-10-19T15:44:38Z","stargazers_count":0},
  {"name":"BaiDoXe","language":"HTML","pushed_at":"2026-09-20T10:59:35Z","stargazers_count":0},
  {"name":"Hoc_js","language":"JavaScript","pushed_at":"2026-09-09T03:04:19Z","stargazers_count":0},
  {"name":"Drakefall","language":"TypeScript","pushed_at":"2026-08-17T03:48:07Z","stargazers_count":0},
  {"name":"2D_TopDown","language":"C#","pushed_at":"2026-08-06T17:06:41Z","stargazers_count":0},
  {"name":"Veggie","language":"HTML","pushed_at":"2026-07-19T07:37:37Z","stargazers_count":0},
  {"name":"Learn_git_github","language":null,"pushed_at":"2026-07-07T08:23:49Z","stargazers_count":0},
  {"name":"Tunaanhgamedev","language":null,"pushed_at":"2026-07-01T19:03:19Z","stargazers_count":0},
  {"name":"UI_SQL","language":"C#","pushed_at":"2026-07-01T18:36:11Z","stargazers_count":0},
  {"name":"Secure_Chat","language":"Kotlin","pushed_at":"2026-06-27T20:00:31Z","stargazers_count":0},
  {"name":"Learn_Android","language":"Kotlin","pushed_at":"2026-06-27T19:44:03Z","stargazers_count":0},
  {"name":"Learn_DSA","language":"C++","pushed_at":"2026-06-27T19:26:15Z","stargazers_count":0},
  {"name":"Learn_Spring_boot","language":"Java","pushed_at":"2026-06-27T19:22:52Z","stargazers_count":0},
  {"name":"my-project","language":"HTML","pushed_at":"2026-06-27T19:13:27Z","stargazers_count":0},
  {"name":"StickWarLegacy","language":"JavaScript","pushed_at":"2026-06-01T14:48:33Z","stargazers_count":0},
  {"name":"Block_Puzzle","language":"TypeScript","pushed_at":"2026-06-01T13:45:50Z","stargazers_count":0},
  {"name":"Shooter2D","language":"C#","pushed_at":"2026-05-16T10:26:44Z","stargazers_count":0},
  {"name":"TTS_offlineVoice","language":"TypeScript","pushed_at":"2026-05-13T19:44:26Z","stargazers_count":0},
  {"name":"Baomatthongtin","language":"C++","pushed_at":"2026-05-11T10:34:56Z","stargazers_count":0},
  {"name":"Quizz_App","language":null,"pushed_at":"2026-05-06T14:01:47Z","stargazers_count":0},
  {"name":"Tool_Media","language":"JavaScript","pushed_at":"2026-05-02T10:58:44Z","stargazers_count":0},
  {"name":"order_smart","language":"HTML","pushed_at":"2026-05-01T18:43:30Z","stargazers_count":0},
  {"name":"Qly_Diemsinhvien","language":"PHP","pushed_at":"2026-05-01T16:20:47Z","stargazers_count":0},
  {"name":"Frieren","language":"TypeScript","pushed_at":"2026-04-30T18:14:07Z","stargazers_count":0},
  {"name":"node-js-basic","language":"JavaScript","pushed_at":"2026-01-18T16:43:50Z","stargazers_count":0},
  {"name":"Hoc_java","language":"Java","pushed_at":"2025-04-14T15:48:02Z","stargazers_count":0}
];
