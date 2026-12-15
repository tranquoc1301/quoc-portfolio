// All text and data shown on the site. Edit this file to update the portfolio.

export const locales = ["en", "vi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const profile = {
  email: "tranquoc1301@gmail.com",
  github: "https://github.com/tranquoc1301",
  cv: "https://canva.link/2kkftwa8sdqxc1p",
};

type Text = Record<Locale, string>;

export const projects: {
  title: Text;
  description: Text;
  link: string;
  tags: string[];
  image?: string;
  // Cover icons (public/icons) for projects without a screenshot.
  icons?: string[];
  highlights: Record<Locale, string[]>;
  demo?: string;
}[] = [
  {
    title: { en: "CodeLab", vi: "CodeLab" },
    description: {
      en: "A coding practice platform that gives AI hints on failed submissions and recommends what to solve next.",
      vi: "Nền tảng luyện lập trình, dùng AI gợi ý cách sửa bài nộp sai và đề xuất bài nên luyện tiếp.",
    },
    link: "https://github.com/tranquoc1301/CodeLab",
    icons: ["react.svg", "typescript.svg", "postgresql.png"],
    highlights: {
      en: [
        "Write code in the Monaco Editor and get it judged by Judge0, test case by test case.",
        "Step-by-step LLM hints that guide the fix without giving away the answer.",
        "Skill tracking with Deep Knowledge Tracing to recommend problems for weak topics.",
        "Admin pages to manage problems, topics, users and submissions.",
      ],
      vi: [
        "Viết code trên Monaco Editor, chấm bằng Judge0 theo từng test case.",
        "LLM gợi ý từng bước để tự sửa lỗi, không đưa thẳng đáp án.",
        "Theo dõi kỹ năng bằng Deep Knowledge Tracing để đề xuất bài cho phần còn yếu.",
        "Trang quản trị bài tập, chủ đề, người dùng và bài nộp.",
      ],
    },
    tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Redis", "Docker"],
  },
  {
    title: { en: "Portfolio v2", vi: "Portfolio v2" },
    description: {
      en: "A bilingual portfolio on the Next.js 16 App Router, with a contact form that sends real email through Gmail SMTP.",
      vi: "Portfolio song ngữ trên Next.js 16 App Router, có form liên hệ gửi mail thật qua Gmail SMTP.",
    },
    link: "https://github.com/tranquoc1301/quoc-portfolio",
    icons: ["nextjs.svg", "typescript.svg", "tailwind.svg"],
    highlights: {
      en: [
        "English and Vietnamese interface, with light and dark mode.",
        "Contact form with validation, a honeypot field and rate limiting.",
        "SEO basics: sitemap, social preview image and structured data.",
      ],
      vi: [
        "Giao diện tiếng Anh và tiếng Việt, có chế độ sáng và tối.",
        "Form liên hệ có kiểm tra dữ liệu, chống spam và giới hạn tần suất gửi.",
        "SEO cơ bản: sitemap, ảnh xem trước khi chia sẻ và dữ liệu có cấu trúc.",
      ],
    },
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "next-intl", "Nodemailer"],
  },
];

// [name, icon file in public/icons]
export const skills = {
  erp: [["Odoo 19", "odoo.svg"]],
  frontend: [
    ["HTML", "html.svg"],
    ["CSS", "css.svg"],
    ["JavaScript", "javascript.svg"],
    ["TypeScript", "typescript.svg"],
    ["React", "react.svg"],
    ["Next.js", "nextjs.svg"],
    ["Tailwind CSS", "tailwind.svg"],
    ["Bootstrap", "bootstrap.png"],
  ],
  backend: [
    ["Python", "python.svg"],
    ["Node.js", "node.png"],
    ["Express", "express.png"],
    ["Flask", "flask.png"],
    ["MySQL", "mysql.svg"],
    ["PostgreSQL", "postgresql.png"],
  ],
  tools: [
    ["Git/GitHub", "github.svg"],
    ["GitLab", "gitlab.svg"],
    ["VS Code", "vscode.png"],
    ["Figma", "figma.svg"],
    ["Jira", "jira.svg"],
  ],
  ai: [
    ["Claude Code", "claude-code.svg"],
    ["OpenCode", "opencode.svg"],
    ["Kilo Code", "kilo-code.svg"],
  ],
  os: [
    ["Windows", "windows.png"],
    ["Linux", "linux.png"],
  ],
};

export const spokenLanguages = [
  ["vietnamese", "vietnamese.svg"],
  ["english", "english.svg"],
  ["japanese", "japanese.png"],
] as const;

type Point = { label?: string; text: string };

// Newest first.
export const experience: {
  company: string;
  logo?: string;
  role: string;
  period: Text;
  intro?: Text;
  points: Record<Locale, Point[]>;
}[] = [
  {
    company: "A1 Consulting",
    logo: "/icons/a1-consulting.svg",
    role: "Fresher Technical Consulting",
    // Can be a date range such as "MM/YY–MM/YY".
    period: { en: "1 year", vi: "1 năm" },
    intro: {
      en: "Technical consulting on Odoo 19, mainly on three modules.",
      vi: "Tư vấn kỹ thuật trên Odoo 19, chủ yếu ở ba phân hệ.",
    },
    // What each module covers, so readers who don't know Odoo can follow.
    points: {
      en: [
        { label: "Manufacturing", text: "Plans and tracks production." },
        { label: "Quality", text: "Checks that products meet the standard." },
        { label: "Maintenance", text: "Keeps machines and equipment running." },
      ],
      vi: [
        { label: "Manufacturing", text: "Lập kế hoạch và theo dõi sản xuất." },
        { label: "Quality", text: "Kiểm soát sản phẩm đạt tiêu chuẩn." },
        { label: "Maintenance", text: "Giữ máy móc, thiết bị hoạt động ổn định." },
      ],
    },
  },
  {
    company: "Sun Asterisk",
    logo: "/icons/sun-asterisk.svg",
    role: "Frontend Intern",
    period: { en: "11/25–01/26", vi: "11/25–01/26" },
    points: {
      en: [
        { text: "Collaborated on team projects, implementing Git Flow methodology and GitHub Pull Request workflows." },
        { text: "Developed responsive web features using React.js and TypeScript under senior developer guidance." },
      ],
      vi: [
        { text: "Phối hợp trong các dự án nhóm, áp dụng Git Flow và quy trình Pull Request trên GitHub." },
        { text: "Phát triển tính năng web responsive bằng React.js và TypeScript dưới sự hướng dẫn của lập trình viên senior." },
      ],
    },
  },
];

const en = {
  name: "Tran Quoc",
  role: "Fullstack Developer",
  metaDescription: "DUT Computer Science graduate with Odoo 19 consulting experience. Projects, skills and contact.",
  bio: "Computer Science graduate of Danang University of Science and Technology (DUT), with 1 year of technical consulting experience on Odoo 19 at A1 Consulting.",
  status: "Open to new opportunities",
  location: "Danang, Vietnam",
  nav: {
    label: "Main navigation",
    projects: "Projects",
    skills: "Skills",
    experience: "Experience",
    about: "About",
    contact: "Contact",
  },
  skip: "Skip to content",
  themeToggle: "Switch light or dark theme",
  switchLanguage: "Chuyển sang tiếng Việt",
  cv: "View CV",
  source: "Source code",
  workExperience: "Work experience",
  experienceText: "Work experience at A1 Consulting (Odoo 19) and Sun Asterisk (frontend).",
  greeting: "Hi, I'm",
  viewProjects: "View my projects",
  projectsText: "Personal projects, each one a chance to learn and grow.",
  skillsText: "Technologies and tools I work with.",
  all: "All",
  filterLabel: "Filter skills by category",
  copy: "Copy email",
  copied: "Copied",
  interests: [
    ["Web development", "Creating modern, responsive websites with smooth user experiences."],
    ["Hardware", "Exploring computer hardware and how technology drives innovation."],
    ["Music", "Drawing inspiration from Pop, Ballad and Rap."],
  ],
  details: "Details",
  demo: "Live demo",
  close: "Close",
  moreOnGithub: "More on GitHub",
  about:
    "I enjoy building responsive, user-friendly websites, exploring computer hardware, and finding creative inspiration in Pop, Ballad and Rap.",
  contactText: "I'm always open to new projects, ideas and opportunities.",
  channels: "Contact channels",
  leaveMessage: "Leave a message",
  locationLabel: "Location",
  statusLabel: "Status",
  contactForm: {
    name: "Full name",
    namePlaceholder: "Your name",
    email: "Email",
    message: "Message",
    messagePlaceholder: "Tell me what is on your mind…",
    send: "Send message",
    sending: "Sending…",
    sent: "Message sent. I will reply by email.",
    invalid: "Please check your name, email and message.",
    limited: "Too many messages. Please try again in a few minutes.",
    failed: "The message could not be sent. Please email me directly.",
  },
  skillGroups: {
    erp: "ERP",
    frontend: "Frontend",
    backend: "Backend",
    tools: "Tools",
    ai: "AI Tools",
    os: "Operating systems",
    languages: "Languages",
  },
  languageNames: {
    vietnamese: "Vietnamese (native)",
    english: "English (basic)",
    japanese: "Japanese (basic)",
  },
};

const vi: typeof en = {
  name: "Trần Quốc",
  role: "Fullstack Developer",
  metaDescription: "Tốt nghiệp Khoa học Máy tính tại DUT, có kinh nghiệm tư vấn Odoo 19. Dự án, kỹ năng và liên hệ.",
  bio: "Tốt nghiệp ngành Khoa học Máy tính tại Đại học Bách khoa Đà Nẵng (DUT), có 1 năm kinh nghiệm tư vấn kỹ thuật Odoo 19 tại A1 Consulting.",
  status: "Sẵn sàng cho cơ hội mới",
  location: "Đà Nẵng, Việt Nam",
  nav: {
    label: "Điều hướng chính",
    projects: "Dự án",
    skills: "Kỹ năng",
    experience: "Kinh nghiệm",
    about: "Giới thiệu",
    contact: "Liên hệ",
  },
  skip: "Chuyển đến nội dung",
  themeToggle: "Đổi giao diện sáng hoặc tối",
  switchLanguage: "Switch to English",
  cv: "Xem CV",
  source: "Mã nguồn",
  workExperience: "Kinh nghiệm làm việc",
  experienceText: "Kinh nghiệm làm việc tại A1 Consulting (Odoo 19) và Sun Asterisk (frontend).",
  greeting: "Xin chào, tôi là",
  viewProjects: "Xem dự án",
  projectsText: "Các dự án cá nhân, mỗi dự án là một cơ hội học hỏi.",
  skillsText: "Công nghệ và công cụ tôi sử dụng.",
  all: "Tất cả",
  filterLabel: "Lọc kỹ năng theo nhóm",
  copy: "Sao chép email",
  copied: "Đã sao chép",
  interests: [
    ["Phát triển web", "Xây dựng website hiện đại, responsive với trải nghiệm mượt mà."],
    ["Phần cứng", "Tìm hiểu phần cứng máy tính và cách công nghệ thúc đẩy đổi mới."],
    ["Âm nhạc", "Lấy cảm hứng từ Pop, Ballad và Rap."],
  ],
  details: "Chi tiết",
  demo: "Xem demo",
  close: "Đóng",
  moreOnGithub: "Xem thêm trên GitHub",
  about:
    "Tôi thích xây dựng website thân thiện, responsive, tìm hiểu phần cứng máy tính và lấy cảm hứng sáng tạo từ Pop, Ballad và Rap.",
  contactText: "Tôi luôn sẵn sàng cho dự án mới, ý tưởng và cơ hội hợp tác.",
  channels: "Kênh liên hệ",
  leaveMessage: "Để lại tin nhắn",
  locationLabel: "Địa điểm",
  statusLabel: "Trạng thái",
  contactForm: {
    name: "Họ và tên",
    namePlaceholder: "Tên của bạn",
    email: "Email",
    message: "Nội dung",
    messagePlaceholder: "Hãy cho tôi biết bạn đang nghĩ gì…",
    send: "Gửi tin nhắn",
    sending: "Đang gửi…",
    sent: "Đã gửi tin nhắn. Tôi sẽ trả lời qua email.",
    invalid: "Vui lòng kiểm tra lại họ tên, email và nội dung.",
    limited: "Bạn gửi hơi nhiều. Vui lòng thử lại sau vài phút.",
    failed: "Chưa gửi được tin nhắn. Vui lòng gửi email trực tiếp cho tôi.",
  },
  skillGroups: {
    erp: "ERP",
    frontend: "Frontend",
    backend: "Backend",
    tools: "Công cụ",
    ai: "Công cụ AI",
    os: "Hệ điều hành",
    languages: "Ngôn ngữ",
  },
  languageNames: {
    vietnamese: "Tiếng Việt (bản ngữ)",
    english: "Tiếng Anh (cơ bản)",
    japanese: "Tiếng Nhật (cơ bản)",
  },
};

export const dictionaries: Record<Locale, typeof en> = { en, vi };
