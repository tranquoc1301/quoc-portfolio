import type { Locale, Text } from "./i18n";

export const profile = {
  email: "tranquoc1301@gmail.com",
  github: "https://github.com/tranquoc1301",
  linkedin: "https://www.linkedin.com/in/quoctran13",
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
    image: "/projects/codelab-problems.png",
    icons: ["react.svg", "typescript.svg", "postgresql.svg"],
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
    title: { en: "Quoc Portfolio", vi: "Quoc Portfolio", ja: "Quoc Portfolio" },
    description: {
      en: "A multilingual portfolio on the Next.js 16 App Router, with a contact form that sends real email through Gmail SMTP.",
      vi: "Portfolio đa ngôn ngữ trên Next.js 16 App Router, có form liên hệ gửi mail thật qua Gmail SMTP.",
      ja: "Next.js 16 App Routerで作成した多言語対応のポートフォリオサイトです。お問い合わせフォームからGmail SMTPで実際にメールを送信できます。",
    },
    link: "https://github.com/tranquoc1301/quoc-portfolio",
    image: "/projects/quoc-portfolio-home.png",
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
    ["Bootstrap", "bootstrap.svg"],
  ],
  backend: [
    ["Python", "python.svg"],
    ["Node.js", "node.svg"],
    ["Express", "express.svg"],
    ["Flask", "flask.svg"],
    ["MySQL", "mysql.svg"],
    ["PostgreSQL", "postgresql.svg"],
  ],
  tools: [
    ["Git/GitHub", "github.svg"],
    ["GitLab", "gitlab.svg"],
    ["VS Code", "vscode.svg"],
    ["Figma", "figma.svg"],
    ["Jira", "jira.svg"],
  ],
  ai: [
    ["Claude Code", "claude-code.svg"],
    ["OpenCode", "opencode.svg"],
    ["Kilo Code", "kilo-code.svg"],
  ],
  os: [
    ["Windows", "windows.svg"],
    ["Linux", "linux.svg"],
  ],
};

export const spokenLanguages = [
  ["vietnamese", "vietnamese.svg"],
  ["english", "english.svg"],
  ["japanese", "japanese.svg"],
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
    role: "Technical Consultant (Fresher)",
    // Can be a date range such as "MM/YY–MM/YY".
    period: { en: "1 year", vi: "1 năm", ja: "1年" },
    intro: {
      en: "Designed solutions and developed custom features on Odoo 19, from requirement analysis to implementation.",
      vi: "Thiết kế giải pháp và phát triển tính năng tùy chỉnh trên Odoo 19, từ phân tích yêu cầu đến triển khai.",
      ja: "Odoo 19で、要件分析から実装まで、ソリューションの設計とカスタム機能の開発を担当しました。",
    },
    points: {
      en: [
        { label: "Manufacturing", text: "Proposed and developed solutions for production planning, bills of materials and manufacturing order tracking." },
        { label: "Quality", text: "Proposed and developed solutions for quality control points and inspections across production stages." },
        { label: "Maintenance", text: "Proposed and developed solutions for preventive maintenance schedules and maintenance requests." },
        { label: "Development", text: "Customized models, views and business logic using Python and XML." },
      ],
      vi: [
        { label: "Manufacturing", text: "Đề xuất và phát triển giải pháp cho kế hoạch sản xuất, định mức nguyên vật liệu (BoM) và theo dõi lệnh sản xuất." },
        { label: "Quality", text: "Đề xuất và phát triển giải pháp cho điểm kiểm soát chất lượng và kiểm tra ở các công đoạn sản xuất." },
        { label: "Maintenance", text: "Đề xuất và phát triển giải pháp cho lịch bảo trì phòng ngừa và yêu cầu bảo trì." },
        { label: "Development", text: "Tùy chỉnh model, view và logic nghiệp vụ bằng Python và XML." },
      ],
      ja: [
        { label: "製造", text: "生産計画、部品表（BoM）、製造オーダーの進捗管理に関するソリューションを提案・開発しました。" },
        { label: "品質管理", text: "生産工程ごとの品質管理ポイントと検査に関するソリューションを提案・開発しました。" },
        { label: "設備保全", text: "予防保全スケジュールと保全依頼に関するソリューションを提案・開発しました。" },
        { label: "開発", text: "PythonとXMLでモデル、ビュー、業務ロジックをカスタマイズしました。" },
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
