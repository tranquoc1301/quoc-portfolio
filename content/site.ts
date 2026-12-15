import type { Locale, Text } from "./i18n";

export const profile = {
  email: "tranquoc1301@gmail.com",
  github: "https://github.com/tranquoc1301",
  cv: "https://canva.link/2kkftwa8sdqxc1p",
};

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
    title: { en: "CodeLab", vi: "CodeLab", ja: "CodeLab" },
    description: {
      en: "A coding practice platform that gives AI hints on failed submissions and recommends what to solve next.",
      vi: "Nền tảng luyện lập trình, dùng AI gợi ý cách sửa bài nộp sai và đề xuất bài nên luyện tiếp.",
      ja: "不正解だった提出コードに対してAIがヒントを出し、次に解くべき問題を提案するプログラミング学習プラットフォームです。",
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
      ja: [
        "Monaco Editorでコードを書き、Judge0でテストケースごとに採点します。",
        "LLMが答えを直接示さず、修正に向けたヒントを段階的に提示します。",
        "Deep Knowledge Tracingで習熟度を追跡し、苦手な分野の問題を提案します。",
        "問題、トピック、ユーザー、提出コードを管理する管理画面があります。",
      ],
    },
    tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Redis", "Docker"],
  },
  {
    title: { en: "Portfolio v2", vi: "Portfolio v2", ja: "Portfolio v2" },
    description: {
      en: "A multilingual portfolio on the Next.js 16 App Router, with a contact form that sends real email through Gmail SMTP.",
      vi: "Portfolio đa ngôn ngữ trên Next.js 16 App Router, có form liên hệ gửi mail thật qua Gmail SMTP.",
      ja: "Next.js 16 App Routerで作成した多言語対応のポートフォリオサイトです。お問い合わせフォームからGmail SMTPで実際にメールを送信できます。",
    },
    link: "https://github.com/tranquoc1301/quoc-portfolio",
    icons: ["nextjs.svg", "typescript.svg", "tailwind.svg"],
    highlights: {
      en: [
        "English, Vietnamese and Japanese interface, with light and dark mode.",
        "Contact form with validation, a honeypot field and rate limiting.",
        "SEO basics: sitemap, social preview image and structured data.",
      ],
      vi: [
        "Giao diện tiếng Anh, tiếng Việt và tiếng Nhật, có chế độ sáng và tối.",
        "Form liên hệ có kiểm tra dữ liệu, chống spam và giới hạn tần suất gửi.",
        "SEO cơ bản: sitemap, ảnh xem trước khi chia sẻ và dữ liệu có cấu trúc.",
      ],
      ja: [
        "英語・ベトナム語・日本語に対応し、ライトモードとダークモードがあります。",
        "お問い合わせフォームには、入力チェック、ハニーポット、送信回数の制限があります。",
        "サイトマップ、SNS共有用の画像、構造化データなど、基本的なSEO対策を行っています。",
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
    period: { en: "1 year", vi: "1 năm", ja: "1年" },
    intro: {
      en: "Technical consulting on Odoo 19, mainly on three modules.",
      vi: "Tư vấn kỹ thuật trên Odoo 19, chủ yếu ở ba phân hệ.",
      ja: "Odoo 19の技術コンサルティングを担当し、主に3つのモジュールに携わりました。",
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
      ja: [
        { label: "製造", text: "生産を計画し、進捗を管理します。" },
        { label: "品質管理", text: "製品が基準を満たしているか確認します。" },
        { label: "設備保全", text: "機械や設備を安定して稼働させます。" },
      ],
    },
  },
  {
    company: "Sun Asterisk",
    logo: "/icons/sun-asterisk.svg",
    role: "Frontend Intern",
    period: { en: "11/25–01/26", vi: "11/25–01/26", ja: "11/25–01/26" },
    points: {
      en: [
        { text: "Collaborated on team projects, implementing Git Flow methodology and GitHub Pull Request workflows." },
        { text: "Developed responsive web features using React.js and TypeScript under senior developer guidance." },
      ],
      vi: [
        { text: "Phối hợp trong các dự án nhóm, áp dụng Git Flow và quy trình Pull Request trên GitHub." },
        { text: "Phát triển tính năng web responsive bằng React.js và TypeScript dưới sự hướng dẫn của lập trình viên senior." },
      ],
      ja: [
        { text: "チームプロジェクトに参加し、Git FlowとGitHubのPull Requestを使った開発を行いました。" },
        { text: "シニア開発者の指導のもと、React.jsとTypeScriptでレスポンシブなWeb機能を開発しました。" },
      ],
    },
  },
];
