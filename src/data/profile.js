// Edit this file with your own information.
// The website will update automatically.
// Fields with _zh suffix are Chinese translations.
// Fields without suffix are shared across languages or kept in English.

export const profile = {
  name: "CHOW Ying Chi Alessandro",
  email: "alesscyc@gmail.com",
  avatar: "/avatar.jpeg",
  openToWork: true,
  skills: ["C#", "ASP.NET", "JavaScript", "jQuery", "Node.js", "REST APIs", "SQL", "MS SQL Server", "React", "Python", "Java", "C++", "VB.NET", "VBA", "Firebase", "Android Development", "HRIS", "Public Key Cryptography", "Codex", "Claude Code", "Grok Build"],

  // ── English ──
  tagline: "Software Engineer & Problem Solver",
  location: "Hong Kong",
  bio: [
    "Software Engineer currently at Merit Entrepreneur Limited, building full-stack Human Resources Information Systems (HRIS) and optimizing database performance with C#, ASP.NET, JavaScript, jQuery, and SQL Server. Previously worked as a Student Programmer at St. Teresa's Hospital, building a VB.NET patient registration kiosk and a Node.js decryption REST API.",
    "I hold a BSc in Computer Science from City University of Hong Kong (2025) and an Associate of Science in Information Systems Development from UOW College Hong Kong (2023). My project work spans full-stack web applications, Android mobile development, and health tech — from a stock analysis platform with AI-powered trade signals to a Fitbit-integrated health management app.",
    "I'm based in Hong Kong and actively seeking opportunities where I can apply my skills in software development, problem-solving, and building products that make an impact.",
  ],

  // ── 中文 ──
  tagline_zh: "軟體工程師 & 問題解決者",
  location_zh: "香港",
  bio_zh: [
    "現任 Merit Entrepreneur Limited 軟體工程師，使用 C#、ASP.NET、JavaScript、jQuery 和 SQL Server 開發全端人力資源資訊系統 (HRIS) 並優化資料庫效能。此前於聖德肋撒醫院擔任學生程式員，開發 VB.NET 病患登記自助機及 Node.js 解密 REST API。",
    "持有香港城市大學計算機科學學士學位（2025年）及香港伍倫貢學院資訊系統開發副學士學位（2023年）。專案經驗涵蓋全端網頁應用程式、Android 手機開發和健康科技——從具備 AI 交易訊號的股票分析平台，到整合 Fitbit 的健康管理應用程式。",
    "現居香港，積極尋找能運用軟體開發、問題解決能力的機會，期望建立具影響力的產品。",
  ],

  experience: [
    {
      role: "Software Engineer",
      company: "Merit Entrepreneur Limited",
      period: "Feb 2026 – Present",
      type: "Full-time",
      type_zh: "全職",
      description: "Develop full-stack HRIS features using C#, ASP.NET, JavaScript, jQuery, and SQL Server. Built metadata-driven IRD reporting with configurable forms and template-based PDF, Word, and XML exports, improved data integrity across HRIS workflows, and optimized SQL queries to reduce slow page loads from ~60s to ~10s (~83%). Use AI agents for requirements, implementation, testing, code review, and workflow automation.",
      description_zh: "使用 C#、ASP.NET、JavaScript、jQuery 和 SQL Server 開發全端人力資源資訊系統 (HRIS) 功能。建構以中繼資料驅動的稅務局 (IRD) 報表功能，支援可配置表單及範本式 PDF、Word 與 XML 匯出；強化 HRIS 工作流程資料完整性；並優化 SQL 查詢，將緩慢頁面載入時間由約 60 秒縮短至約 10 秒（約 83%）。運用 AI 代理進行需求定義、功能實作、測試撰寫、程式碼審查與工作流程自動化。",
      skills: ["C#", "ASP.NET", "JavaScript", "jQuery", "Microsoft SQL Server", "HRIS"],
    },
    {
      role: "Student Programmer",
      company: "St. Teresa's Hospital",
      period: "Jul 2024 – Jul 2025",
      type: "Internship",
      type_zh: "實習",
      description: "Designed a RESTful API in Node.js for data decryption to secure patient information. Implemented UI changes, analyzed and fixed program issues, and optimized registration kiosk workflows in VB.NET, reducing usage time by 40%.",
      description_zh: "設計 Node.js RESTful API 用於資料解密以保護病患資訊。實作 UI 修改、分析並修復程式問題，並使用 VB.NET 優化登記自助機工作流程，將使用時間減少 40%。",
      skills: ["Microsoft SQL Server", "VB.NET", "Software Development", "Public Key Cryptography", "REST APIs", "Node.js"],
    },
    {
      role: "Purchasing Clerk",
      company: "Glory Top Building Materials Limited",
      period: "Jul 2022 – Aug 2023",
      type: "Part-time",
      type_zh: "兼職",
      description: "Using VBA to automate Excel document processing.",
      description_zh: "使用 VBA 自動化 Excel 文件處理。",
      skills: ["VBA Excel"],
    },
  ],

  education: [
    {
      degree: "BSc Computer Science",
      school: "City University of Hong Kong",
      period: "Sep 2023 – Jun 2025",
    },
    {
      degree: "Associate of Science in Information Systems Development",
      school: "UOW College Hong Kong",
      period: "Sep 2020 – Jun 2023",
    },
  ],

  projects: [
    {
      name: "Stock Analysis Platform",
      description: "A full-stack web application using React.js, Node.js, and Python with candlestick and volume charts, Random Forest trade signals, and technical indicators. Charting tools include a persistent Price Pattern toggle for Double Bottom and Double Top overlays, swing zones, and per-symbol saved trend lines, horizontal lines, rays, rectangles, and price ranges.",
      description_zh: "使用 React.js、Node.js 和 Python 的全端網頁應用程式，提供 K 線圖與成交量圖、隨機森林交易訊號及技術指標。圖表工具包括可持久保存的 Price Pattern 切換功能，顯示雙底與雙頂疊加圖層、擺動區域，以及按股票代號儲存的趨勢線、水平線、射線、矩形和價格範圍。",
      url: "https://github.com/alesscyc/stock-platform",
    },
    {
      name: "Orca",
      type: "Open-source contribution",
      type_zh: "開源貢獻",
      description: "TypeScript and React desktop app for managing AI coding agents, with merged pull requests improving chat UI, editor tabs, and source control.",
      description_zh: "使用 TypeScript 和 React 建構的桌面應用程式，用於管理 AI 編程代理，已合併多項改善聊天介面、編輯器分頁及原始碼控制的 Pull Requests。",
      url: "https://github.com/stablyai/orca",
      links: [
        {
          label: "Merged pull requests",
          label_zh: "已合併的 Pull Requests",
          url: "https://github.com/stablyai/orca/pulls?q=is%3Apr+author%3Aalesscyc+is%3Amerged",
        },
      ],
    },
    {
      name: "Health Management App",
      description: "An Android app connecting patients and healthcare providers with real-time health monitoring via Fitbit wearables, scheduled reminders, and Firestore data sync. Built with Java, Android Studio, and Firebase.",
      description_zh: "一款連接患者與醫療提供者的 Android 應用程式，透過 Fitbit 穿戴裝置進行即時健康監測、預約提醒和 Firestore 資料同步。使用 Java、Android Studio 和 Firebase 建構。",
      url: "https://github.com/alesscyc/HealthManagementApp",
    },
    {
      name: "Movie Store",
      description: "An Android movie browsing app with Firebase integration, user authentication, movie search, shopping cart, and purchase history. Built with Java and Android Studio.",
      description_zh: "一款具備 Firebase 整合、用戶認證、電影搜尋、購物車和購買記錄的 Android 電影瀏覽應用程式。使用 Java 和 Android Studio 建構。",
      url: "https://github.com/alesscyc/Mobile_dev_project",
    },
  ],

  languages: [
    { name: "Cantonese", level: "Native", level_zh: "母語" },
    { name: "English", level: "Fluent", level_zh: "流利" },
    { name: "Mandarin", level: "Conversational", level_zh: "會話" },
  ],

  certifications: [
    {
      name: "Introduction to Deep Learning & Neural Networks with Keras",
      issuer: "IBM",
      date: "Jun 2026",
      date_zh: "2026年6月",
      credentialId: "BWHBUSBAS3O4",
      url: "https://www.coursera.org/account/accomplishments/records/BWHBUSBAS3O4",
    },
    {
      name: "Machine Learning with Python",
      issuer: "IBM",
      date: "May 2026",
      date_zh: "2026年5月",
      credentialId: "MHK4C1W96TUD",
      url: "https://www.coursera.org/account/accomplishments/records/MHK4C1W96TUD",
    },
  ],

  socials: [
    { label: "GitHub", url: "https://github.com/alesscyc" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/alessandrochow/" },
    { label: "Email", url: "mailto:alesscyc@gmail.com" },
  ],
}
